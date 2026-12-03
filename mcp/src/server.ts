// The MCP server: tools and resources over the corpus. Transport-free, so the tests can drive it
// through an in-memory transport and the Worker through HTTP.

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { type Corpus, Index, findChapter, sectionUrl, sectionWithChildren } from "./corpus.js";

const READ_ONLY = { readOnlyHint: true, openWorldHint: false, idempotentHint: true } as const;

function text(t: string) {
  return { content: [{ type: "text" as const, text: t }] };
}

function fail(t: string) {
  return { content: [{ type: "text" as const, text: t }], isError: true };
}

export function makeServer(corpus: Corpus, index: Index, version: string): McpServer {
  const server = new McpServer(
    { name: "keri-bible", title: "KERI Bible", version },
    { instructions: corpus.instructions },
  );
  const chapterList = corpus.chapters.map((c) => `${c.id} ${c.slug}`).join(", ");

  server.registerTool(
    "search",
    {
      title: "Search the KERI Bible",
      description:
        "Find sections of the KERI Bible (KERI, CESR, ACDC doctrine) that match the query. Returns each section's chapter, anchor, URL, provenance markers and a snippet. Snippets lose context: read a section with get_section before relying on it. Try KERI's vocabulary as well as the user's (\"key state\", \"duplicity\", \"issuee\", \"OOBI\").",
      inputSchema: {
        query: z.string().min(1).describe("Words to search for."),
        limit: z.number().int().min(1).max(25).optional().describe("Most results to return; default 8."),
        chapter: z.string().optional().describe(`Restrict to one chapter, by number or slug: ${chapterList}.`),
      },
      annotations: READ_ONLY,
    },
    async ({ query, limit, chapter }) => {
      const ch = chapter ? findChapter(corpus, chapter) : undefined;
      if (chapter && !ch) return fail(`No chapter "${chapter}". Chapters: ${chapterList}.`);
      const hits = index.search(query, limit ?? 8, ch);
      if (!hits.length) return text(`No section matches "${query}". The bible may not cover it; say so rather than filling the gap.`);
      const out = hits.map((h, i) => {
        const m = h.section.markers.length ? " " + h.section.markers.map((x) => `[${x}]`).join(" ") : "";
        return `${i + 1}. Chapter ${h.chapter.id}, "${h.section.title}" (chapter ${h.chapter.slug}, anchor ${h.section.anchor})${m}\n   ${sectionUrl(h.chapter, h.section)}\n   ${h.snippet}`;
      });
      return text(`${out.join("\n\n")}\n\n${corpus.stamp}`);
    },
  );

  server.registerTool(
    "get_section",
    {
      title: "Read a KERI Bible section",
      description:
        "Return the full text of one section of a KERI Bible chapter, with its subsections, its published URL and the provenance markers it uses. Quote primary sources and locators from it exactly. Use anchor \"sources\" for the chapter's source list, which pins every source to a commit.",
      inputSchema: {
        chapter: z.string().describe(`Chapter number or slug: ${chapterList}.`),
        anchor: z.string().optional().describe("Section anchor, as search or list_sections gives it. Omit for the whole chapter."),
        subsections: z.boolean().optional().describe("Include subsections; default true."),
      },
      annotations: READ_ONLY,
    },
    async ({ chapter, anchor, subsections }) => {
      const ch = findChapter(corpus, chapter);
      if (!ch) return fail(`No chapter "${chapter}". Chapters: ${chapterList}.`);
      const secs = anchor ? sectionWithChildren(ch, anchor) : ch.sections;
      if (!secs) return fail(`Chapter ${ch.id} has no section "${anchor}". Use list_sections with chapter "${ch.id}" to see its anchors.`);
      const parts = subsections === false ? secs.slice(0, 1) : secs;
      const markers = [...new Set(parts.flatMap((s) => s.markers))].sort();
      const head = [
        `URL: ${sectionUrl(ch, parts[0])}`,
        `Chapter: ${ch.title}`,
        `Markers used here: ${markers.length ? markers.map((m) => `[${m}]`).join(" ") : "none (unmarked spec citations are [spec]; unmarked, uncited text is synthesis)"}`,
        corpus.stamp,
      ].join("\n");
      return text(`${head}\n\n${parts.map((s) => s.text).join("\n\n")}`);
    },
  );

  server.registerTool(
    "list_sections",
    {
      title: "KERI Bible table of contents",
      description:
        "List the KERI Bible's chapters, or one chapter's sections, with each section's anchor and the provenance markers in its own text.",
      inputSchema: {
        chapter: z.string().optional().describe(`Chapter number or slug: ${chapterList}. Omit for every chapter.`),
      },
      annotations: READ_ONLY,
    },
    async ({ chapter }) => {
      if (!chapter) return text(corpus.index);
      const ch = findChapter(corpus, chapter);
      if (!ch) return fail(`No chapter "${chapter}". Chapters: ${chapterList}.`);
      const lines = ch.sections.slice(1).map((s) => {
        const m = s.markers.length ? " " + s.markers.map((x) => `[${x}]`).join(" ") : "";
        return `${"  ".repeat(Math.max(s.level - 2, 0))}- ${s.title} \`${s.anchor}\`${m}`;
      });
      return text(`# ${ch.title}\n\n${ch.url}\n\n${lines.join("\n")}`);
    },
  );

  server.registerTool(
    "get_doctrine",
    {
      title: "KERI doctrine",
      description:
        "Return the KERI doctrine: about thirty rules that make a reader reason in KERI's own terms. A lens, not a source: cite the section each rule links to, never the doctrine itself. Read it before designing or reviewing anything built on KERI, CESR or ACDC.",
      annotations: READ_ONLY,
    },
    async () => text(`${corpus.doctrine}\n\n${corpus.stamp}`),
  );

  server.registerTool(
    "get_markers",
    {
      title: "Provenance marker legend",
      description:
        "Return the legend for the KERI Bible's provenance markers ([spec], [spec-next], [code], [proposal], [practice], [architect]), which say what kind of evidence each claim has. Read once per session before citing.",
      annotations: READ_ONLY,
    },
    async () => text(corpus.markers),
  );

  const resource = (name: string, uri: string, title: string, description: string, body: () => string) =>
    server.registerResource(name, uri, { title, description, mimeType: "text/markdown" }, async (u) => ({
      contents: [{ uri: u.href, mimeType: "text/markdown", text: body() }],
    }));
  resource("doctrine", "keri-bible://doctrine", "KERI doctrine", "About thirty rules for reasoning in KERI's terms.", () => corpus.doctrine);
  resource("markers", "keri-bible://markers", "Provenance marker legend", "What each evidence marker means.", () => corpus.markers);
  resource("index", "keri-bible://index", "Section index", "Every chapter and section with anchors and markers.", () => corpus.index);
  for (const ch of corpus.chapters) {
    resource(`chapter-${ch.id}`, `keri-bible://chapter/${ch.slug}`, ch.title, `Chapter ${ch.id} in full. ${ch.url}`, () =>
      ch.sections.map((s) => s.text).join("\n\n"),
    );
  }

  return server;
}
