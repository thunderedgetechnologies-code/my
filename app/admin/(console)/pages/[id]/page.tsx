import { notFound } from "next/navigation";
import { readStore } from "@/lib/store";
import { PageEditor } from "@/components/admin/page-editor";

export const dynamic = "force-dynamic";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const page = readStore().pages.find((p) => p.id === id);
  if (!page) notFound();
  return (
    <div>
      <h1 className="display text-3xl font-semibold text-navy-900">Edit page</h1>
      <p className="mt-2 mb-8 text-sm text-muted">
        Live URL: /p/{page.slug}
      </p>
      <PageEditor page={page} />
    </div>
  );
}
