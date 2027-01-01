import { cookies } from "next/headers";
import { db, isDatabaseConfigured } from "@/lib/db";
import { hashToken } from "@/lib/security";

export type AdminIdentity = { id: string; email: string; displayName: string; role: "owner" | "editor" | "lead_manager" };

export async function getAdminSession(): Promise<AdminIdentity | null> {
  if (!(await isDatabaseConfigured())) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get("dofacle_admin_session")?.value;
  if (!token) return null;
  const result = await db.query<{
    id: string; email: string; display_name: string; role: AdminIdentity["role"];
  }>(
    `SELECT u.id, u.email, u.display_name, u.role
     FROM admin_sessions s JOIN admin_users u ON u.id = s.admin_user_id
     WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > now() AND u.is_active = true
     LIMIT 1`,
    [hashToken(token)],
  );
  const user = result.rows[0];
  return user ? { id: user.id, email: user.email, displayName: user.display_name, role: user.role } : null;
}

export function canManageContent(role: AdminIdentity["role"]) {
  return role === "owner" || role === "editor";
}

export function canManageLeads(role: AdminIdentity["role"]) {
  return role === "owner" || role === "lead_manager";
}
