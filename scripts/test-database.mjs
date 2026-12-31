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
      ? "SELECT format('ALTER ROLE %I LOGIN PASSWORD %L', $1, $2) AS sql"
      : "SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', $1, $2) AS sql",
    [roleName, appPassword],
  );
  await pool.query(roleStatement.rows[0].sql);

  const grants = [
    "GRANT CONNECT ON DATABASE dofacle_test TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT USAGE ON SCHEMA public TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT SELECT, UPDATE ON TABLE admin_users TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT SELECT, INSERT, UPDATE ON TABLE admin_sessions TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE content_entries TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT INSERT ON TABLE content_revisions TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT INSERT ON TABLE audit_logs TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT SELECT, INSERT, UPDATE ON TABLE leads TO dofac le_app".replace("dofac le_app", roleName),
    "GRANT SELECT, INSERT, UPDATE ON TABLE request_rate_limits TO dofac le_app".replace("dofac le_app", roleName),
  ];
  for (const statement of grants) await pool.query(statement);
  process.stdout.write("Test schema applied and least-privilege app role configured.\n");
} finally {
  await pool.end();
}
