import { readStore } from "@/lib/store";
import { SettingsForm } from "@/components/admin/settings-form";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  const { settings } = readStore();
  return (
    <div>
      <h1 className="display text-3xl font-semibold text-navy-900">Settings</h1>
      <p className="mt-2 mb-8 text-sm text-muted">
        Contact details, homepage headline, and the admin password for this
        website CMS — not the customer hosting portal.
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}
