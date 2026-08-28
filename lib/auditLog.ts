import "server-only";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

export type AuditAction =
  | "create"
  | "update"
  | "delete"
  | "status_change"
  | "login"
  | "logout";

export type AuditEntityType =
  | "products"
  | "page_sections"
  | "hero_slides"
  | "press_cards"
  | "testimonials"
  | "menu_items"
  | "site_settings"
  | "seo_settings"
  | "social_accounts"
  | "auth";

type LogActivityEntry = {
  action: AuditAction;
  entityType: AuditEntityType;
  entityId?: string | null;
  summary: string;
  metadata?: Record<string, unknown>;
};

// Fire-and-forget: a logging failure should never block the admin action
// that triggered it, so errors are logged to the server console and
// swallowed rather than thrown.
export async function logActivity(entry: LogActivityEntry): Promise<void> {
  if (!isSupabaseConfigured) {
    return;
  }

  const actor = process.env.ADMIN_USERNAME ?? "admin";
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("audit_logs").insert({
    actor,
    action: entry.action,
    entity_type: entry.entityType,
    entity_id: entry.entityId ?? null,
    summary: entry.summary,
    metadata: entry.metadata ?? null,
  });

  if (error) {
    console.error("Failed to write audit log:", error.message);
  }
}
