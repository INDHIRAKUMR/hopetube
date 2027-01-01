import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Pool } from "pg";

type HyperdriveEnvironment = {
  HYPERDRIVE?: { connectionString?: string };
};

declare global {
  // eslint-disable-next-line no-var
  var dofacledb: Pool | undefined;
}

let pool: Pool | undefined;
let poolConnectionString: string | undefined;

async function resolveConnectionString(): Promise<string | undefined> {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  try {
    const context = await getCloudflareContext({ async: true });
    return (context.env as unknown as HyperdriveEnvironment).HYPERDRIVE?.connectionString;
  } catch {
    // Regular Node.js development uses DATABASE_URL. Workers use the Hyperdrive binding.
    return undefined;
  }
}

export async function isDatabaseConfigured(): Promise<boolean> {
  return Boolean(await resolveConnectionString());
}

async function getPool(): Promise<Pool> {
  const connectionString = await resolveConnectionString();
  if (!connectionString) {
    throw new Error("Database is not configured. Set DATABASE_URL locally or bind HYPERDRIVE in Cloudflare.");
  }

  if (pool && poolConnectionString === connectionString) return pool;

  if (globalThis.dofacledb && poolConnectionString === connectionString) {
    pool = globalThis.dofacledb;
    return pool;
  }

  pool = new Pool({
    connectionString,
    // Hyperdrive handles connection pooling; keep the Worker-side pool small.
    max: 1,
    maxUses: 1,
    idleTimeoutMillis: 5_000,
    connectionTimeoutMillis: 5_000,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  });
  poolConnectionString = connectionString;
  globalThis.dofacledb = pool;
  return pool;
}

// Keep the existing Pool-shaped API so routes and transactions can keep using
// db.query() and db.connect() while the actual connection is resolved per request.
export const db = new Proxy({} as Pool, {
  get(_target, property) {
    if (property === "query") {
      return (...args: Parameters<Pool["query"]>) => getPool().then((instance) => instance.query(...args));
    }
    if (property === "connect") {
      return (...args: Parameters<Pool["connect"]>) => getPool().then((instance) => instance.connect(...args));
    }
    if (property === "end") {
      return async () => {
        if (pool) await pool.end();
        pool = undefined;
        poolConnectionString = undefined;
        globalThis.dofacledb = undefined;
      };
    }
    return undefined;
  },
});
