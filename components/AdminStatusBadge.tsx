import { CONTENT_STATUS_LABELS_TR, type ContentStatus } from "@/lib/contentStatus";

const STATUS_CLASSES: Record<ContentStatus, string> = {
  draft: "bg-amber-100 text-amber-800",
  published: "bg-green-100 text-green-800",
  scheduled: "bg-blue-100 text-blue-800",
  archived: "bg-gray-200 text-gray-700",
  inactive: "bg-red-100 text-red-700",
};

export default function AdminStatusBadge({ status }: { status: ContentStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_CLASSES[status]}`}
    >
      {CONTENT_STATUS_LABELS_TR[status]}
    </span>
  );
}
