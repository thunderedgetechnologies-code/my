"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/store";

const input =
  "mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm outline-none focus:border-blue-600";

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setMessage("");
    const data = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    data.forEach((value, key) => {
      if (typeof value === "string") payload[key] = value;
    });
    if (!payload.adminPassword) delete payload.adminPassword;
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setPending(false);
    setMessage(res.ok ? "Saved." : "Could not save settings.");
    if (res.ok) router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-4">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-sm font-semibold text-navy-900">
          Homepage
        </legend>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Eyebrow
          <input name="heroEyebrow" defaultValue={settings.heroEyebrow} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Headline
          <input name="heroTitle" defaultValue={settings.heroTitle} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Subhead
          <textarea
            name="heroSubtitle"
            defaultValue={settings.heroSubtitle}
            rows={3}
            className="mt-1.5 w-full border border-line p-3 text-sm outline-none focus:border-blue-600"
          />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Tagline
          <input name="tagline" defaultValue={settings.tagline} className={input} />
        </label>
      </fieldset>
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-sm font-semibold text-navy-900">
          Contact
        </legend>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Email
          <input name="email" defaultValue={settings.email} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Phone
          <input name="phone" defaultValue={settings.phone} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          WhatsApp (digits)
          <input
            name="whatsapp"
            defaultValue={settings.whatsapp}
            className={input}
            placeholder="9198XXXXXXXX"
          />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Client portal URL
          <input name="portalUrl" defaultValue={settings.portalUrl} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Address line 1
          <input name="addressLine1" defaultValue={settings.addressLine1} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Address line 2
          <input name="addressLine2" defaultValue={settings.addressLine2} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          City
          <input name="city" defaultValue={settings.city} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Region
          <input name="region" defaultValue={settings.region} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Postal code
          <input name="postalCode" defaultValue={settings.postalCode} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Country
          <input name="country" defaultValue={settings.country} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Hours
          <input name="hours" defaultValue={settings.hours} className={input} />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase sm:col-span-2">
          Hours note
          <input name="hoursNote" defaultValue={settings.hoursNote} className={input} />
        </label>
      </fieldset>
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-sm font-semibold text-navy-900">
          Admin login
        </legend>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          Username
          <input
            name="adminUsername"
            defaultValue={settings.adminUsername}
            className={input}
          />
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          New password (leave blank to keep)
          <input
            name="adminPassword"
            type="password"
            minLength={8}
            className={input}
          />
        </label>
      </fieldset>
      {message ? <p className="text-sm text-blue-600">{message}</p> : null}
      <Button disabled={pending}>{pending ? "Saving…" : "Save settings"}</Button>
    </form>
  );
}
