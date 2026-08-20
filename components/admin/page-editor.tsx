"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { CmsPage } from "@/lib/store";

const input =
  "mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm outline-none focus:border-blue-600";

export function PageEditor({ page }: { page?: CmsPage }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const data = new FormData(e.currentTarget);
    const payload = {
      title: String(data.get("title") || ""),
      slug: String(data.get("slug") || ""),
      excerpt: String(data.get("excerpt") || ""),
      content: String(data.get("content") || ""),
      published: data.get("published") === "on",
      showInNav: data.get("showInNav") === "on",
    };
    const url = page ? `/api/admin/pages/${page.id}` : "/api/admin/pages";
    const res = await fetch(url, {
      method: page ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setPending(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(body.error || "Could not save");
      return;
    }
    router.push("/admin/pages");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-4">
      <label className="block text-xs font-semibold tracking-wide uppercase">
        Title
        <input name="title" required defaultValue={page?.title} className={input} />
      </label>
      <label className="block text-xs font-semibold tracking-wide uppercase">
        URL slug
        <input
          name="slug"
          placeholder="careers"
          defaultValue={page?.slug}
          className={input}
        />
      </label>
      <label className="block text-xs font-semibold tracking-wide uppercase">
        Short excerpt
        <input name="excerpt" defaultValue={page?.excerpt} className={input} />
      </label>
      <label className="block text-xs font-semibold tracking-wide uppercase">
        Content (Markdown)
        <textarea
          name="content"
          rows={16}
          defaultValue={page?.content}
          className="mt-1.5 w-full border border-line bg-white p-3 font-mono text-sm outline-none focus:border-blue-600"
          placeholder={"## Heading\n\nWrite the page here. Use **bold**, lists, and [links](/contact)."}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={page?.published ?? true}
        />
        Publish (visible at /p/slug)
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="showInNav" defaultChecked={page?.showInNav} />
        Show in header and footer
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button disabled={pending}>{pending ? "Saving…" : "Save page"}</Button>
    </form>
  );
}
