import test from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { hashRateLimitKey, isSameOrigin, requestAddressKey } from "../src/lib/security";

test("rate-limit identifiers are HMACed and stable for the same input", () => {
  const previous = process.env.RATE_LIMIT_SECRET;
  process.env.RATE_LIMIT_SECRET = "test-only-secret-with-at-least-32-characters";
  try {
    const first = hashRateLimitKey("203.0.113.10");
    assert.equal(first, hashRateLimitKey("203.0.113.10"));
    assert.notEqual(first, hashRateLimitKey("203.0.113.11"));
    assert.match(first, /^[a-f0-9]{64}$/);
  } finally {
    if (previous === undefined) delete process.env.RATE_LIMIT_SECRET;
    else process.env.RATE_LIMIT_SECRET = previous;
  }
});

test("rate limiting prefers Cloudflare's edge-provided client IP", () => {
  const request = new NextRequest("https://dofacle.com/api/leads", {
    headers: {
      "cf-connecting-ip": "198.51.100.11",
      "x-real-ip": "203.0.113.20",
      "x-forwarded-for": "198.51.100.10",
    },
  });
  assert.equal(requestAddressKey(request), "198.51.100.11");
});

test("rate limiting supports a configured trusted reverse proxy but ignores forwarded chains", () => {
  const trusted = new NextRequest("https://dofacle.com/api/leads", {
    headers: { "x-real-ip": "203.0.113.20", "x-forwarded-for": "198.51.100.10" },
  });
  assert.equal(requestAddressKey(trusted), "203.0.113.20");

  const untrusted = new NextRequest("https://dofacle.com/api/leads", {
    headers: { "x-forwarded-for": "198.51.100.10" },
  });
  assert.equal(requestAddressKey(untrusted), "unknown-client");
});

test("state-changing requests require the configured same origin", () => {
  const previous = process.env.SITE_URL;
  process.env.SITE_URL = "https://dofacle.com";
  try {
    assert.equal(isSameOrigin(new NextRequest("https://dofacle.com/api/leads", {
      method: "POST", headers: { origin: "https://dofacle.com" },
    })), true);
    assert.equal(isSameOrigin(new NextRequest("https://dofacle.com/api/leads", {
      method: "POST", headers: { origin: "https://attacker.example" },
    })), false);
    assert.equal(isSameOrigin(new NextRequest("https://dofacle.com/api/leads", { method: "POST" })), false);
  } finally {
    if (previous === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = previous;
  }
});
