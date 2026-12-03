// Cloudflare Worker entry point: a stateless Streamable HTTP MCP endpoint at /mcp.
//
// Stateless means a fresh server and transport per request and no session id, which is all a
// read-only server over a fixed corpus needs: no Durable Objects, no storage, no auth. The corpus is
// bundled into the Worker at build time (src/corpus.json, written by build_corpus.py), so a deploy
// is a snapshot and the stamp in every answer says which commit it came from.

import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import data from "./corpus.json";
import { type Corpus, Index } from "./corpus.js";
import { makeServer } from "./server.js";

const corpus = data as Corpus;
const index = new Index(corpus);
const VERSION = corpus.stamp.match(/`([0-9a-f]{9})`/)?.[1] ?? "unknown";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

function withCors(res: Response): Response {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(CORS)) out.headers.set(k, v);
  return out;
}

function landing(origin: string): Response {
  const body = `KERI Bible MCP server

An MCP server over the KERI Bible (${corpus.site}), a cited doctrine reference for KERI, CESR and ACDC.

Endpoint: ${origin}/mcp  (Streamable HTTP, no authentication)
${corpus.stamp.replace(/\[`([0-9a-f]+)`\]\(([^)]+)\)/, "$1 ($2)")}

Claude Code:  claude mcp add --transport http keri-bible ${origin}/mcp
Other clients: add a remote (HTTP) MCP server with the endpoint above.

Tools: search, get_section, list_sections, get_doctrine, get_markers.
Source: https://github.com/dhh1128/keri-bible/tree/main/mcp
Text licensed CC BY 4.0; quoted passages remain under their sources' terms.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === "/" && request.method === "GET") return landing(url.origin);
    if (url.pathname !== "/mcp") return new Response("Not found. The MCP endpoint is /mcp.\n", { status: 404 });
    // A stateless server never sends unprompted messages, so it offers no GET stream; the spec
    // allows 405 here, and an open stream would only hold a Worker invocation until it timed out.
    if (request.method !== "POST") {
      return new Response("This server accepts POST only.\n", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
    }

    const server = makeServer(corpus, index, VERSION);
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    await server.connect(transport);
    return withCors(await transport.handleRequest(request));
  },
} satisfies ExportedHandler;
