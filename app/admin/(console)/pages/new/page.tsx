import { PageEditor } from "@/components/admin/page-editor";

export default function NewPage() {
  return (
    <div>
      <h1 className="display text-3xl font-semibold text-navy-900">New page</h1>
      <p className="mt-2 mb-8 text-sm text-muted">
        Published pages appear on the public site immediately.
      </p>
      <PageEditor />
    </div>
  );
}
