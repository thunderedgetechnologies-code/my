"use client";

import { useState } from "react";
import { serviceInterests } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full border border-line bg-white px-3 text-sm text-ink outline-none focus:border-blue-600";

export function EnquiryForm({
  compact = false,
  defaultService = "",
  defaultType = "general",
}: {
  compact?: boolean;
  defaultService?: string;
  defaultType?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company_website") || "")) return;
    setStatus("sending");
    setError("");
    const payload = {
      type: String(data.get("type") || defaultType),
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      company: String(data.get("company") || ""),
      service: String(data.get("service") || ""),
      budget: String(data.get("budget") || ""),
      message: String(data.get("message") || ""),
    };
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Could not send enquiry");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "ok") {
    return (
      <div className="border border-blue-600/20 bg-white p-8">
        <p className="eyebrow text-blue-600">Received</p>
        <h3 className="display mt-3 text-2xl font-semibold text-navy-900">
          Thank you. We have the brief.
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          A Thunder Edge specialist will reply within one business day with
          availability and a recommended next step.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="type" value={defaultType} />
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
          Full name *
          <input required name="name" className={cn(field, "mt-1.5")} />
        </label>
        <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
          Email *
          <input
            required
            type="email"
            name="email"
            className={cn(field, "mt-1.5")}
          />
        </label>
        <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
          Phone
          <input name="phone" className={cn(field, "mt-1.5")} />
        </label>
        <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
          Company
          <input name="company" className={cn(field, "mt-1.5")} />
        </label>
      </div>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
          Service interest
          <select
            name="service"
            defaultValue={defaultService}
            className={cn(field, "mt-1.5")}
          >
            <option value="">Select a service</option>
            {serviceInterests.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        {!compact ? (
          <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
            Budget (optional)
            <select name="budget" className={cn(field, "mt-1.5")}>
              <option value="">Not sure yet</option>
              <option value="Under ₹50,000">Under ₹50,000</option>
              <option value="₹50,000 – ₹2 lakh">₹50,000 – ₹2 lakh</option>
              <option value="₹2 lakh – ₹10 lakh">₹2 lakh – ₹10 lakh</option>
              <option value="₹10 lakh+">₹10 lakh+</option>
            </select>
          </label>
        ) : null}
      </div>
      <label className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
        How can we help? *
        <textarea
          required
          name="message"
          rows={compact ? 4 : 6}
          maxLength={1000}
          className="mt-1.5 w-full border border-line bg-white p-3 text-sm text-ink outline-none focus:border-blue-600"
        />
      </label>
      {status === "error" ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : null}
      <Button disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
