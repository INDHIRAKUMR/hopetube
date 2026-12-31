import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString && process.env.NODE_ENV === "production") {
  console.warn("DATABASE_URL is not configured; database-backed routes will be unavailable.");
}

declare global {
  // eslint-disable-next-line no-var
  var dofacledb: Pool | undefined;
}

export const db = globalThis.dofacledb ?? new Pool({
  connectionString,
  max: 8,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
});

if (process.env.NODE_ENV !== "production") globalThis.dofacledb = db;
