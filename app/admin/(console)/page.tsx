import Link from "next/link";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function AdminHome() {
  const { enquiries, pages } = readStore();
  const fresh = enquiries.filter((e) => e.status === "new").length;
  return (
    <div>
      <h1 className="display text-3xl font-semibold text-navy-900">Overview</h1>
      <p className="mt-2 text-sm text-muted">
        Enquiries from the public site and pages you have published.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="New enquiries" value={String(fresh)} href="/admin/enquiries" />
        <Stat
          label="All enquiries"
          value={String(enquiries.length)}
          href="/admin/enquiries"
        />
        <Stat label="CMS pages" value={String(pages.length)} href="/admin/pages" />
      </div>
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-navy-900">Latest enquiries</h2>
        <div className="mt-4 overflow-x-auto border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-paper text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.slice(0, 8).map((e) => (
                <tr key={e.id} className="border-t border-line">
                  <td className="px-4 py-3 text-muted">
                    {new Date(e.createdAt).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3">{e.name}</td>
                  <td className="px-4 py-3">{e.service || e.type}</td>
                  <td className="px-4 py-3 capitalize">{e.status}</td>
                </tr>
              ))}
              {enquiries.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-muted" colSpan={4}>
                    No enquiries yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex gap-3">
          <Link href="/admin/pages/new" className="text-sm font-semibold text-blue-600">
            Create a page
          </Link>
          <Link href="/admin/settings" className="text-sm font-semibold text-blue-600">
            Edit site settings
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link href={href} className="border border-line bg-white p-5">
      <p className="text-xs tracking-wide text-muted uppercase">{label}</p>
      <p className="display mt-2 text-3xl font-semibold text-navy-900">{value}</p>
    </Link>
  );
}
