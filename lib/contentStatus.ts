import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type ContentStatus =
  | "draft"
  | "published"
  | "scheduled"
  | "archived"
  | "inactive";

export const CONTENT_STATUS_LABELS_TR: Record<ContentStatus, string> = {
  draft: "Taslak",
  published: "Yayında",
  scheduled: "Planlandı",
  archived: "Arşivlendi",
  inactive: "Pasif",
};

// Whether a row with this status should be visible on the public site
// right now. "scheduled" rows flip to visible once their scheduled_at
// has passed, with no cron job involved — see publishDueScheduled below
// for the admin-side status field that eventually catches up to this.
export function isPublishedNow(
  status: ContentStatus,
  scheduledAt: string | null,
): boolean {
  if (status === "published") {
    return true;
  }
  if (status === "scheduled" && scheduledAt) {
    return new Date(scheduledAt).getTime() <= Date.now();
  }
  return false;
}

// Supabase `.or(...)` filter string matching isPublishedNow's logic, for
// use in public data-fetching queries: `.or(publishedOrDueFilter())`.
export function publishedOrDueFilter(
  nowIso: string = new Date().toISOString(),
): string {
  return `status.eq.published,and(status.eq.scheduled,scheduled_at.lte.${nowIso})`;
}

// Flips any row whose scheduled_at has passed from 'scheduled' to
// 'published', so admin list views show an accurate badge. Public reads
// are already correct without this (see isPublishedNow/publishedOrDueFilter)
// — this only keeps the *stored* status from looking stale when an admin
// is looking at it.
export async function publishDueScheduled(
  supabase: SupabaseClient,
  table: string,
): Promise<void> {
  const nowIso = new Date().toISOString();
  const { error } = await supabase
    .from(table)
    .update({ status: "published", published_at: nowIso })
    .eq("status", "scheduled")
    .lte("scheduled_at", nowIso);

  if (error) {
    console.error(
      `Failed to publish due scheduled rows in ${table}:`,
      error.message,
    );
  }
}
