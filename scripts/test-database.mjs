import { readFile } from "node:fs/promises";
import pg from "pg";

const adminUrl = process.env.TEST_DB_ADMIN_URL;
const appPassword = process.env.TEST_APP_PASSWORD;
if (!adminUrl || !appPassword) throw new Error("TEST_DB_ADMIN_URL and TEST_APP_PASSWORD are required.");
const pool = new pg.Pool({ connectionString: adminUrl });
try {
  const schema = await readFile(new URL("../database/schema.sql", import.meta.url), "utf8");
  await pool.query(schema);

  const roleName = "dofacle_app";
  const roleExists = await pool.query("SELECT 1 FROM pg_roles WHERE rolname=$1", [roleName]);
  const roleStatement = await pool.query(
    roleExists.rowCount
      ? "SELECT format('ALTER ROLE %I LOGIN PASSWORD %L', $1::text, $2::text) AS sql"
      : "SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', $1::text, $2::text) AS sql",
    [roleName, appPassword],
  );
  await pool.query(roleStatement.rows[0].sql);

  const grants = [
    "GRANT CONNECT ON DATABASE dofacle_test TO dofacle_app",
    "GRANT USAGE ON SCHEMA public TO dofacle_app",
    "GRANT SELECT ON TABLE admin_users TO dofacle_app",
    "REVOKE UPDATE ON TABLE admin_users FROM dofacle_app",
    "GRANT UPDATE (last_login_at, updated_at) ON TABLE admin_users TO dofacle_app",
    "GRANT SELECT, INSERT, UPDATE ON TABLE admin_sessions TO dofacle_app",
    "GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE content_entries TO dofacle_app",
    "GRANT INSERT ON TABLE content_revisions TO dofacle_app",
    "GRANT INSERT ON TABLE audit_logs TO dofacle_app",
    "GRANT SELECT, INSERT, UPDATE ON TABLE leads TO dofacle_app",
    "GRANT SELECT, INSERT, UPDATE ON TABLE request_rate_limits TO dofacle_app",
  ];
  for (const statement of grants) await pool.query(statement);
  process.stdout.write("Test schema applied and least-privilege app role configured.\n");
} finally {
  await pool.end();
}
