import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp";
import { getNavPages, getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = getSettings();
  const extraPages = getNavPages();
  return (
    <>
      <SiteHeader extraPages={extraPages} phone={settings.phone} />
      <main>{children}</main>
      <SiteFooter settings={settings} extraPages={extraPages} />
      <WhatsAppButton number={settings.whatsapp} />
    </>
  );
}
