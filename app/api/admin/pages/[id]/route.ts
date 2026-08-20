import { NextResponse } from "next/server";
import { deletePage, readStore, upsertPage } from "@/lib/store";
import { slugify } from "@/lib/utils";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { id } = await params;
  const page = readStore().pages.find((p) => p.id === id);
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ page });
}

export async function PUT(request: Request, { params }: Ctx) {
  const { id } = await params;
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  if (!body) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  const title = String(body.title || "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const slug = slugify(String(body.slug || title)) || `page-${Date.now()}`;
  const clash = readStore().pages.find((p) => p.slug === slug && p.id !== id);
  if (clash) {
    return NextResponse.json(
      { error: "That slug is already used." },
      { status: 409 },
    );
  }
  const page = upsertPage({
    id,
    slug,
    title,
    excerpt: String(body.excerpt || ""),
    content: String(body.content || ""),
    published: Boolean(body.published),
    showInNav: Boolean(body.showInNav),
  });
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ page });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { id } = await params;
  const ok = deletePage(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
