-- Apply as the database owner / migration administrator.
-- The runtime application account must not be able to change admin roles,
-- activation state, email addresses, or password hashes.
BEGIN;
REVOKE UPDATE ON TABLE admin_users FROM dofacle_app;
GRANT UPDATE (last_login_at, updated_at) ON TABLE admin_users TO dofacle_app;
COMMIT;
