-- Apply as the schema owner after database/schema.sql.
-- Replace dofacle_app with the exact runtime application role.
-- The runtime role must not own the schema or have permission to create admin users.
GRANT CONNECT ON DATABASE dofacle TO dofacle_app;
GRANT USAGE ON SCHEMA public TO dofacle_app;

GRANT SELECT, UPDATE ON TABLE admin_users TO dofacle_app;
GRANT SELECT, INSERT, UPDATE ON TABLE admin_sessions TO dofacle_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE content_entries TO dofacle_app;
GRANT INSERT ON TABLE content_revisions TO dofacle_app;
GRANT INSERT ON TABLE audit_logs TO dofacle_app;
GRANT SELECT, INSERT, UPDATE ON TABLE leads TO dofacle_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE request_rate_limits TO dofacle_app;

-- No runtime grants are issued for media_assets, navigation_items, or site_settings:
-- those management interfaces are not implemented yet.
