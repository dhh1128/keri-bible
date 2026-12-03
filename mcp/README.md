# KERI Bible MCP server

A remote MCP server over the KERI Bible, for clients that speak MCP but cannot load the Agent Skill. It runs as a Cloudflare Worker with no storage and no authentication, and serves the same corpus the skill carries, under the same stamp.

## What it offers

Five read-only tools: `search` (BM25 over every section, returning chapter, anchor, URL, markers and a snippet), `get_section` (a section's full text with its subsections), `list_sections`, `get_doctrine` and `get_markers`. The doctrine, the marker legend, the section index and each chapter are also exposed as resources (`keri-bible://doctrine`, `keri-bible://chapter/<slug>`, and so on).

The skill's discipline travels two ways. The server's `instructions` (`INSTRUCTIONS.md`, adapted from `../skill/SKILL.md`) tell the model to cite sections, reproduce primary-source quotes exactly and carry the provenance markers. Because some clients drop server instructions, every tool result also carries the section URL, its markers and the corpus stamp. `INSTRUCTIONS.md` and `SKILL.md` say the same things in two places, so a change to one needs the same change to the other.

## How it is built

`build_corpus.py` runs `skill/build_skill.py`'s own `build_folder` into a scratch directory and turns the result into `src/corpus.json`. That way there is one section parser, and the Worker serves the skill's text and stamp byte for byte. It rewrites every relative link to the published site's URL, because an MCP client has no file tree. The JSON is generated at build time and never committed. The Worker bundles it, so each deploy is a snapshot of one commit.

The Worker (`src/index.ts`) is stateless: a fresh server and transport per POST to `/mcp`, JSON responses, no session ids. GET on `/mcp` returns 405, because a stateless server has nothing to stream. GET on `/` returns a plain-text page with the endpoint and the stamp.

## Local use

```
cd mcp
npm ci
npm test            # builds the corpus, then runs the vitest suite
npm run dev         # builds the corpus and serves http://localhost:8787/mcp
```

To try it with Claude Code: `claude mcp add --transport http keri-bible http://localhost:8787/mcp`.

## Deploying

Deploys go through Cloudflare Workers Builds, which connects to this repository through Cloudflare's GitHub App and holds no Cloudflare credential in the repository. One-time setup in the Cloudflare dashboard:

1. Workers & Pages, Create, Import a repository, and choose `dhh1128/keri-bible`, which installs or extends Cloudflare's GitHub App.
2. Root directory: `mcp`. Build command: `npm ci && npm test`. Deploy command: `npx wrangler deploy`. Production branch: `main`.
3. Build watch paths, so only a corpus or server change redeploys: `mcp/*`, `bible/*`, `keri-doctrine.md`, `docs/house-style.md`, `skill/*`.

`npm test` builds the corpus before testing, so a failing test or a failed corpus build stops the deploy. The stamp needs git history; `build_corpus.py` deepens a shallow clone with `git fetch --unshallow` and stops if it cannot. The Worker is served at `https://keri-bible-mcp.<account-subdomain>.workers.dev`, and a custom domain can be added under the Worker's Domains & Routes.
