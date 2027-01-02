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

test("x-real-ip is accepted only outside production and forwarded chains are ignored", () => {
  const previous = process.env.NODE_ENV;
  try {
    process.env.NODE_ENV = "development";
    const trustedLocalProxy = new NextRequest("https://dofacle.com/api/leads", {
      headers: { "x-real-ip": "203.0.113.20", "x-forwarded-for": "198.51.100.10" },
    });
    assert.equal(requestAddressKey(trustedLocalProxy), "203.0.113.20");

    process.env.NODE_ENV = "production";
    const spoofedProxyHeader = new NextRequest("https://dofacle.com/api/leads", {
      headers: { "x-real-ip": "203.0.113.20", "x-forwarded-for": "198.51.100.10" },
    });
    assert.equal(requestAddressKey(spoofedProxyHeader), "unknown-client");

    const cloudflareEdgeHeader = new NextRequest("https://dofacle.com/api/leads", {
      headers: { "cf-connecting-ip": "198.51.100.11", "x-real-ip": "203.0.113.20" },
    });
    assert.equal(requestAddressKey(cloudflareEdgeHeader), "198.51.100.11");
  } finally {
    if (previous === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous;
  }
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
