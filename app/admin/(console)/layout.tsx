import Link from "next/link";
import { AdminLogout } from "@/components/admin/logout";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/pages/new", label: "New page" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <div className="flex min-h-screen">
        <aside className="hidden w-60 shrink-0 bg-navy-950 text-white md:flex md:flex-col">
          <div className="border-b border-white/10 px-5 py-6">
            <p className="text-xs tracking-[0.18em] text-white/45 uppercase">
              Thunder Edge
            </p>
            <p className="mt-1 font-semibold">Website admin</p>
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm text-white/75 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-white/10 p-4">
            <Link href="/" className="text-xs text-white/50 hover:text-white">
              View website
            </Link>
            <AdminLogout />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-4 md:hidden">
            <p className="font-semibold text-navy-900">Admin</p>
            <div className="flex gap-3 text-sm">
              {nav.slice(0, 3).map((item) => (
                <Link key={item.href} href={item.href} className="text-blue-600">
                  {item.label}
                </Link>
              ))}
            </div>
          </header>
          <div className="flex-1 p-5 sm:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
