import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  if (name.length < 2 || !email.includes("@") || message.length < 8) {
    return NextResponse.json(
      { error: "Please include your name, a valid email, and a short message." },
      { status: 400 },
    );
  }
  const enquiry = addEnquiry({
    type: String(body.type || "general").slice(0, 40),
    name: name.slice(0, 120),
    email: email.slice(0, 160),
    phone: String(body.phone || "").slice(0, 40),
    company: String(body.company || "").slice(0, 120),
    service: String(body.service || "").slice(0, 80),
    budget: String(body.budget || "").slice(0, 40),
    message: message.slice(0, 1000),
  });
  return NextResponse.json({ ok: true, id: enquiry.id });
}
