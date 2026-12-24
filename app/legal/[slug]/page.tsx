import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HelpWidget from "@/components/HelpWidget";
import { LEGAL_PAGES, LEGAL_UPDATED, LEGAL_UPDATED_BY_PAGE } from "@/components/legalPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_PAGES.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = LEGAL_PAGES.find((p) => p.slug === slug);
  return { title: page ? `${page.title} — Artery` : "Artery" };
}

function render(slug: string) {
  const md = fs.readFileSync(path.join(process.cwd(), "content/legal", `${slug}.md`), "utf8");
  // Cross-links in the masters are #anchors; point them at the real pages.
  const linked = md.replace(/\]\(#(terms|money-safety|compliance|privacy|e-communications)\)/g, "](/legal/$1)");
  // The master's H1 becomes the page title; the date goes right under it.
  const lines = linked.split("\n");
  const h1 = lines.findIndex((l) => l.startsWith("# "));
  const title = h1 >= 0 ? lines[h1].slice(2).trim() : "";
  const body = lines.filter((_, i) => i !== h1).join("\n");
  const html = (marked.parse(body, { gfm: true, async: false }) as string).replace(
    /<a href="(https?:\/\/[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"',
  );
  return { title, html };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!LEGAL_PAGES.some((p) => p.slug === slug)) notFound();
  const { title, html } = render(slug);
  return (
    <>
      <Nav />
      <main className="legal">
        <h1 className="legal-title">{title}</h1>
        <p className="legal-updated">Last updated: {LEGAL_UPDATED_BY_PAGE[slug] ?? LEGAL_UPDATED}</p>
        <article className="legal-body" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <Footer />
      <HelpWidget />
    </>
  );
}
