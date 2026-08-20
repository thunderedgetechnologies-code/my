"use client";

import { useRouter } from "next/navigation";
import type { Enquiry, EnquiryStatus } from "@/lib/store";

const statuses: EnquiryStatus[] = ["new", "contacted", "qualified", "closed"];

export function EnquiryTable({ enquiries }: { enquiries: Enquiry[] }) {
  const router = useRouter();

  async function setStatus(id: string, status: EnquiryStatus) {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  if (enquiries.length === 0) {
    return (
      <p className="border border-line bg-white p-6 text-sm text-muted">
        No enquiries yet. They appear here when someone submits a form on the
        website.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {enquiries.map((e) => (
        <article key={e.id} className="border border-line bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-navy-900">{e.name}</p>
              <p className="text-sm text-muted">
                {e.email}
                {e.phone ? ` · ${e.phone}` : ""}
                {e.company ? ` · ${e.company}` : ""}
              </p>
            </div>
            <select
              value={e.status}
              onChange={(ev) =>
                setStatus(e.id, ev.target.value as EnquiryStatus)
              }
              className="h-9 border border-line bg-paper px-2 text-sm"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-3 text-xs text-muted">
            {new Date(e.createdAt).toLocaleString("en-IN")} · {e.service || e.type}
            {e.budget ? ` · ${e.budget}` : ""}
          </p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink">
            {e.message}
          </p>
        </article>
      ))}
    </div>
  );
}
