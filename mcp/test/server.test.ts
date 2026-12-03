// Drives the server with the MCP SDK's own client over an in-memory transport, and the Worker's
// fetch handler with real HTTP requests, against the corpus build_corpus.py wrote.

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { beforeAll, describe, expect, it } from "vitest";
import data from "../src/corpus.json";
import { type Corpus, Index, findChapter, sectionWithChildren } from "../src/corpus.js";
import worker from "../src/index.js";
import { makeServer } from "../src/server.js";

const corpus = data as Corpus;
const index = new Index(corpus);
let client: Client;

function body(r: unknown): string {
  return (r as { content: { text: string }[] }).content[0].text;
}

beforeAll(async () => {
  const [a, b] = InMemoryTransport.createLinkedPair();
  await makeServer(corpus, index, "test").connect(a);
  client = new Client({ name: "test", version: "0" });
  await client.connect(b);
});

describe("corpus", () => {
  it("has every chapter and resolves references to them", () => {
    expect(corpus.chapters.length).toBeGreaterThanOrEqual(14);
    expect(findChapter(corpus, "4")?.slug).toBe("04-cesr-and-the-wire");
    expect(findChapter(corpus, "04-cesr-and-the-wire.md")?.id).toBe("04");
    expect(findChapter(corpus, "99")).toBeUndefined();
  });

  it("returns a section with its subsections and stops at the next sibling", () => {
    const ch = findChapter(corpus, "04")!;
    const secs = sectionWithChildren(ch, "#code-tables")!;
    const anchors = secs.map((s) => s.anchor);
    expect(anchors[0]).toBe("code-tables");
    expect(anchors).toContain("goldilocks-agility");
    expect(anchors).toContain("pq-in-practice");
    expect(anchors).not.toContain("sizing-taxonomy");
  });
});

describe("tools", () => {
  it("lists the five tools and carries the instructions", async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(["get_doctrine", "get_markers", "get_section", "list_sections", "search"]);
    expect(client.getInstructions()).toContain("Corpus stamp");
  });

  it("search finds the v2 version-string section and returns its URL and marker", async () => {
    const t = body(await client.callTool({ name: "search", arguments: { query: "version string v2", limit: 3 } }));
    expect(t).toContain("#version-strings");
    expect(t).toMatch(/\[(spec|code)\]/);
    expect(t).toContain("Corpus stamp");
  });

  it("search says so when nothing matches", async () => {
    const t = body(await client.callTool({ name: "search", arguments: { query: "zzqxv" } }));
    expect(t).toContain("No section matches");
  });

  it("get_section returns full text, URL and markers, and refuses unknown anchors", async () => {
    const ok = body(await client.callTool({ name: "get_section", arguments: { chapter: "04", anchor: "receipts-retired" } }));
    expect(ok).toContain("URL: https://dhh1128.github.io/keri-bible/bible/04-cesr-and-the-wire/#receipts-retired");
    expect(ok).toContain("TransReceiptIdxSigGroups");
    const bad = await client.callTool({ name: "get_section", arguments: { chapter: "04", anchor: "nope" } });
    expect(bad.isError).toBe(true);
  });

  it("serves the doctrine with published links only", async () => {
    const t = body(await client.callTool({ name: "get_doctrine", arguments: {} }));
    expect(t).toContain("https://dhh1128.github.io/keri-bible/bible/");
    expect(t).not.toMatch(/\]\((?!https?:)[^)]*\)/);
  });
});

describe("worker", () => {
  const post = (payload: unknown) =>
    worker.fetch(
      new Request("https://x.test/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
        body: JSON.stringify(payload),
      }),
    );

  it("answers initialize and tools/call over HTTP", async () => {
    const init = await post({
      jsonrpc: "2.0", id: 1, method: "initialize",
      params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "0" } },
    });
    expect(init.status).toBe(200);
    expect(((await init.json()) as { result: { serverInfo: { name: string } } }).result.serverInfo.name).toBe("keri-bible");
    const call = await post({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_markers", arguments: {} } });
    expect(JSON.stringify(await call.json())).toContain("[spec-next]");
  });

  it("refuses GET on the endpoint rather than holding a stream open", async () => {
    const r = await worker.fetch(new Request("https://x.test/mcp", { headers: { Accept: "text/event-stream" } }));
    expect(r.status).toBe(405);
  });

  it("serves a landing page at the root", async () => {
    const r = await worker.fetch(new Request("https://x.test/"));
    expect(await r.text()).toContain("https://x.test/mcp");
  });
});
