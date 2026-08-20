import Link from "next/link";
import { readStore } from "@/lib/store";
import { DeletePageButton } from "@/components/admin/delete-page";

export const dynamic = "force-dynamic";

export default function PagesAdmin() {
  const { pages } = readStore();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="display text-3xl font-semibold text-navy-900">Pages</h1>
          <p className="mt-2 text-sm text-muted">
            Create pages that go live at /p/your-slug. Optionally show them in
            the header and footer.
          </p>
        </div>
        <Link
          href="/admin/pages/new"
          className="inline-flex h-11 items-center bg-blue-600 px-4 text-sm font-semibold text-white"
        >
          New page
        </Link>
      </div>
      <div className="mt-8 border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-paper text-xs tracking-wide text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 text-muted">/p/{p.slug}</td>
                <td className="px-4 py-3">
                  {p.published ? "Published" : "Draft"}
                  {p.showInNav ? " · Nav" : ""}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/pages/${p.id}`} className="text-blue-600">
                    Edit
                  </Link>
                  <DeletePageButton id={p.id} />
                </td>
              </tr>
            ))}
            {pages.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-muted">
                  No custom pages yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
