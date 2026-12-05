import { jsonLdScript } from "@/lib/seo";

/** Structured data for search engines and AI assistants. A plain script tag, per the Next.js JSON-LD guide. */
export default function JsonLd({ nodes }: { nodes: Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(nodes) }} />;
}
