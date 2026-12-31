import pg from "pg";
import bcrypt from "bcryptjs";

const { Pool } = pg;
const { ADMIN_DATABASE_URL, DATABASE_SSL, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = "DOFACLE Owner", ADMIN_ROLE = "owner" } = process.env;

if (!ADMIN_DATABASE_URL || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error("Set ADMIN_DATABASE_URL, ADMIN_EMAIL, and ADMIN_PASSWORD before running this script.");
}
if (ADMIN_PASSWORD.length < 16) throw new Error("ADMIN_PASSWORD must be at least 16 characters.");
if (!["owner", "editor", "lead_manager"].includes(ADMIN_ROLE)) throw new Error("ADMIN_ROLE must be owner, editor, or lead_manager.");

const pool = new Pool({ connectionString: ADMIN_DATABASE_URL, ssl: DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined });
try {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const result = await pool.query(
    "INSERT INTO admin_users (email,password_hash,display_name,role) VALUES ($1,$2,$3,$4) RETURNING id,email,role",
    [ADMIN_EMAIL.toLowerCase(), passwordHash, ADMIN_NAME, ADMIN_ROLE],
  );
  process.stdout.write("Created admin account: " + result.rows[0].email + " (" + result.rows[0].role + ")\n");
} finally {
  await pool.end();
}
