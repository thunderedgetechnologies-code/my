import { NextResponse } from "next/server";
import { updateSettings } from "@/lib/store";

export async function PUT(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  if (!body) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  const patch: Record<string, string> = {};
  for (const key of [
    "name",
    "tagline",
    "description",
    "email",
    "phone",
    "whatsapp",
    "portalUrl",
    "addressLine1",
    "addressLine2",
    "city",
    "region",
    "postalCode",
    "country",
    "hours",
    "hoursNote",
    "heroEyebrow",
    "heroTitle",
    "heroSubtitle",
    "adminUsername",
    "adminPassword",
  ]) {
    if (typeof body[key] === "string") patch[key] = body[key];
  }
  const settings = updateSettings(
    patch as Parameters<typeof updateSettings>[0],
  );
  return NextResponse.json({
    ok: true,
    settings: { ...settings, adminPasswordHash: undefined },
  });
}
