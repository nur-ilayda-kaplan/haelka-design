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
