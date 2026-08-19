"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandLockup } from "@/components/layout/brand-mark"
import { megaMenu, nav } from "@/content/site"
import { useScrolled } from "@/hooks/use-scrolled"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const scrolled = useScrolled()
  const [servicesOpen, setServicesOpen] = useState(false)
  const invert = !scrolled

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-neutral-200/80 bg-white/95 shadow-[0_1px_0_rgba(11,18,32,0.06)] backdrop-blur-md"
          : "border-b border-white/10 bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-[72px] lg:px-8">
        <BrandLockup invert={invert} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={cn(
                "text-sm font-medium transition-colors",
                invert ? "text-white/80 hover:text-white" : "text-charcoal-700 hover:text-charcoal-900",
                servicesOpen && (invert ? "text-white" : "text-charcoal-900"),
              )}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services
              <span
                className={cn(
                  "mx-auto mt-2 block h-px w-4 transition-colors",
                  servicesOpen ? "bg-signal" : "bg-transparent",
                )}
              />
            </button>
            {servicesOpen ? (
              <div className="absolute top-full left-1/2 z-60 w-[640px] -translate-x-1/2 pt-4">
                <div className="grid grid-cols-3 gap-8 rounded-lg border border-neutral-200 bg-white p-8 shadow-[0_16px_40px_rgba(11,18,32,0.10)]">
                  {megaMenu.map((column) => (
                    <div key={column.title}>
                      <p className="font-mono text-[11px] tracking-[0.12em] text-charcoal-500 uppercase">
                        {column.title}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {column.items.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              className="text-sm text-charcoal-700 transition-colors hover:text-charcoal-900"
                              onClick={() => setServicesOpen(false)}
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <a
                    href="#contact"
                    className="col-span-3 border-t border-neutral-100 pt-4 text-sm font-semibold text-navy-900"
                    onClick={() => setServicesOpen(false)}
                  >
                    Talk to an engineer →
                  </a>
                </div>
              </div>
            ) : null}
          </div>
          {nav.links
            .filter((link) => link.label !== "Services")
            .map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  invert
                    ? "text-white/80 hover:text-white"
                    : "text-charcoal-700 hover:text-charcoal-900",
                )}
              >
                {link.label}
              </a>
            ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant={invert ? "inverse" : "default"}
            className="hidden sm:inline-flex"
          >
            <a href={nav.cta.href}>{nav.cta.label}</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant={invert ? "inverse-secondary" : "outline"}
                size="icon-sm"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-none border-none bg-navy-950 p-0 text-white sm:max-w-none"
            >
              <SheetHeader className="border-b border-white/10 px-6 py-5">
                <SheetTitle className="text-white">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-1 flex-col gap-1 px-6 py-8">
                {nav.links.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a href={link.href} className="py-3 text-2xl font-semibold">
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <p className="mt-8 font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
                  Services
                </p>
                {megaMenu.flatMap((column) =>
                  column.items.map((item) => (
                    <SheetClose asChild key={item.label}>
                      <a href={item.href} className="py-2 text-white/70">
                        {item.label}
                      </a>
                    </SheetClose>
                  )),
                )}
              </nav>
              <div className="p-6">
                <SheetClose asChild>
                  <Button asChild variant="inverse" size="lg" className="w-full">
                    <a href={nav.cta.href}>{nav.cta.label}</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
