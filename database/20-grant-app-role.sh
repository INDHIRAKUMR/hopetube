#!/usr/bin/env bash
set -euo pipefail

: "${POSTGRES_APP_USER:?POSTGRES_APP_USER is required}"

psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set=app_user="$POSTGRES_APP_USER" <<'SQL'
SELECT format('GRANT CONNECT ON DATABASE %I TO %I', current_database(), :'app_user') \gexec
SELECT format('GRANT USAGE ON SCHEMA public TO %I', :'app_user') \gexec
SELECT format('GRANT SELECT ON TABLE admin_users TO %I', :'app_user') \gexec
SELECT format('REVOKE UPDATE ON TABLE admin_users FROM %I', :'app_user') \gexec
SELECT format('GRANT UPDATE (last_login_at, updated_at) ON TABLE admin_users TO %I', :'app_user') \gexec
SELECT format('GRANT SELECT, INSERT, UPDATE ON TABLE admin_sessions TO %I', :'app_user') \gexec
SELECT format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE content_entries TO %I', :'app_user') \gexec
SELECT format('GRANT INSERT ON TABLE content_revisions TO %I', :'app_user') \gexec
SELECT format('GRANT INSERT ON TABLE audit_logs TO %I', :'app_user') \gexec
SELECT format('GRANT SELECT, INSERT, UPDATE ON TABLE leads TO %I', :'app_user') \gexec
SELECT format('GRANT SELECT, INSERT, UPDATE ON TABLE request_rate_limits TO %I', :'app_user') \gexec
SQL
