"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { telHref } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { CmsPage } from "@/lib/store";

const links = [
  { href: "/about", label: "Who we are" },
  { href: "/services", label: "Services" },
  { href: "/brands/elvixaa", label: "ELVIXAA" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  extraPages,
  phone,
}: {
  extraPages: CmsPage[];
  phone?: string;
}) {
  const [open, setOpen] = useState(false);
  const all = [
    ...links,
    ...extraPages.map((p) => ({ href: `/p/${p.slug}`, label: p.title })),
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="hidden border-b border-white/10 bg-navy-950/70 text-[12px] text-white/70 lg:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-8">
          <p>Bengaluru · WeWork Embassy TechVillage</p>
          <div className="flex items-center gap-5">
            {phone ? (
              <a href={telHref(phone)} className="hover:text-white">
                {phone}
              </a>
            ) : null}
            <Link href="https://cloud.thunderedgetechnologies.com/" className="hover:text-white">
              Client portal
            </Link>
            <Link href="/admin/login" className="hover:text-white">
              Staff login
            </Link>
          </div>
        </div>
      </div>
      <div className="border-b border-white/10 bg-navy-950/55 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <Logo invert />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {all.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/80 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ButtonLink href="/enquiry" className="hidden sm:inline-flex h-11">
              Request a consultation
            </ButtonLink>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center text-white lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      <div
        className={cn(
          "border-b border-white/10 bg-navy-950 lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-5">
          {all.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-lg text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {phone ? (
            <a href={telHref(phone)} className="py-2 text-white/80">
              Call {phone}
            </a>
          ) : null}
          <Link
            href="/enquiry"
            className="mt-3 py-2 text-cyan-300"
            onClick={() => setOpen(false)}
          >
            Request a consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
