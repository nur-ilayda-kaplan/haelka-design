import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

// Flips any row whose scheduled_at has passed from 'scheduled' to
// 'published', so admin list views show an accurate badge. Public reads
// are already correct without this (see isPublishedNow/publishedOrDueFilter
// in lib/contentStatus.ts) — this only keeps the *stored* status from
// looking stale when an admin is looking at it.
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
