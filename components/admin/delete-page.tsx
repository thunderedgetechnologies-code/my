"use client";

import { useRouter } from "next/navigation";

export function DeletePageButton({ id }: { id: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="ml-4 text-red-600"
      onClick={async () => {
        if (!confirm("Delete this page?")) return;
        await fetch(`/api/admin/pages/${id}`, { method: "DELETE" });
        router.refresh();
      }}
    >
      Delete
    </button>
  );
}
