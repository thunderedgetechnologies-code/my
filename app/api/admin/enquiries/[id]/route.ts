import { NextResponse } from "next/server";
import { updateEnquiryStatus, type EnquiryStatus } from "@/lib/store";

const allowed: EnquiryStatus[] = ["new", "contacted", "qualified", "closed"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json().catch(() => null)) as {
    status?: string;
  } | null;
  const status = body?.status as EnquiryStatus | undefined;
  if (!status || !allowed.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const item = updateEnquiryStatus(id, status);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ enquiry: item });
}
