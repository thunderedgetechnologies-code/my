import { NextResponse } from "next/server";
import { readStore, upsertPage } from "@/lib/store";
import { slugify } from "@/lib/utils";

export async function GET() {
  return NextResponse.json({ pages: readStore().pages });
}

export async function POST(request: Request) {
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
  const store = readStore();
  if (store.pages.some((p) => p.slug === slug)) {
    return NextResponse.json(
      { error: "That slug is already used." },
      { status: 409 },
    );
  }
  const page = upsertPage({
    slug,
    title,
    excerpt: String(body.excerpt || ""),
    content: String(body.content || ""),
    published: Boolean(body.published),
    showInNav: Boolean(body.showInNav),
  });
  return NextResponse.json({ page });
}
