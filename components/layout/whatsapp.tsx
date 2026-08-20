import { whatsappHref } from "@/lib/content";

export function WhatsAppButton({ number }: { number: string }) {
  if (!number) return null;
  const href = whatsappHref(number);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2 bg-[#25d366] px-4 text-sm font-semibold text-white shadow-lg"
    >
      WhatsApp
    </a>
  );
}
