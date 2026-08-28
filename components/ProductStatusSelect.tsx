"use client";

import { useTransition } from "react";
import { updateProductStatusAction } from "@/app/admin/actions";
import type { ContentStatus } from "@/lib/contentStatus";

type QuickStatus = Exclude<ContentStatus, "scheduled">;

const OPTIONS: { value: QuickStatus; label: string }[] = [
  { value: "draft", label: "Taslak" },
  { value: "published", label: "Yayında" },
  { value: "archived", label: "Arşivlendi" },
  { value: "inactive", label: "Pasif" },
];

export default function ProductStatusSelect({
  productId,
  status,
}: {
  productId: string;
  status: ContentStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      defaultValue={status === "scheduled" ? "" : status}
      disabled={isPending}
      onChange={(event) => {
        const formData = new FormData();
        formData.set("status", event.target.value);
        startTransition(() => {
          updateProductStatusAction(productId, formData);
        });
      }}
      className="rounded-lg border border-[rgba(92,76,66,0.2)] bg-(--haelka-white-beige) px-2 py-1 text-xs text-(--haelka-ink)"
      aria-label="Durumu değiştir"
      title={
        status === "scheduled"
          ? "Planlanan tarihi değiştirmek için Düzenle'ye gidin"
          : undefined
      }
    >
      {status === "scheduled" ? (
        <option value="" disabled>
          Planlandı (tarih için Düzenle)
        </option>
      ) : null}
      {OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
