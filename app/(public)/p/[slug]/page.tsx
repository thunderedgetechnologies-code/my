import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/store";
import { renderMarkdown } from "@/lib/markdown";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/container";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return { title: "Page" };
  return { title: page.title, description: page.excerpt };
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();
  return (
    <>
      <PageHero eyebrow="Thunder Edge" title={page.title} copy={page.excerpt} />
      <Section>
        <Container className="max-w-3xl">
          <article
            className="prose-cms"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(page.content) }}
          />
        </Container>
      </Section>
    </>
  );
}
