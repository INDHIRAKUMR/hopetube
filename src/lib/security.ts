import { createHmac, createHash, randomBytes } from "node:crypto";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db";

export function hashToken(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function hashRateLimitKey(value: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must contain at least 32 characters.");
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function requestAddressKey(request: NextRequest) {
  // Configure the deployment proxy to overwrite x-real-ip; do not trust arbitrary
  // client-supplied forwarding headers on an untrusted direct-to-origin deployment.
  return request.headers.get("x-real-ip") ?? request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown-client";
}

export function isSameOrigin(request: NextRequest) {
  const configured = process.env.SITE_URL;
  if (!configured) return false;
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(configured).origin;
  } catch {
    return false;
  }
}

export async function consumeRateLimit(bucket: string, key: string, limit: number, windowSeconds: number) {
  const keyHash = hashRateLimitKey(key);
  const result = await db.query<{ request_count: number }>(
    `INSERT INTO request_rate_limits (bucket, key_hash, window_started_at, request_count)
     VALUES ($1, $2, now(), 1)
     ON CONFLICT (bucket, key_hash) DO UPDATE SET
       request_count = CASE
         WHEN request_rate_limits.window_started_at <= now() - ($3 * interval '1 second') THEN 1
         ELSE request_rate_limits.request_count + 1
       END,
       window_started_at = CASE
         WHEN request_rate_limits.window_started_at <= now() - ($3 * interval '1 second') THEN now()
         ELSE request_rate_limits.window_started_at
       END
     RETURNING request_count`,
    [bucket, keyHash, windowSeconds],
  );
  return result.rows[0].request_count <= limit;
}

export function newSessionToken() {
  return randomBytes(32).toString("base64url");
}
