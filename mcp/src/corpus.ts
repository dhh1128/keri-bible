// The corpus as build_corpus.py writes it, and the lookups the tools need. Pure functions only,
// so the tests can run them without a Worker.

export interface Section {
  level: number;
  title: string;
  anchor: string;
  markers: string[];
  text: string;
}

export interface Chapter {
  id: string;
  file: string;
  slug: string;
  title: string;
  url: string;
  sections: Section[];
}

export interface Corpus {
  stamp: string;
  site: string;
  doctrine: string;
  markers: string;
  index: string;
  instructions: string;
  chapters: Chapter[];
}

export interface Hit {
  chapter: Chapter;
  section: Section;
  score: number;
  snippet: string;
}

export function findChapter(corpus: Corpus, ref: string): Chapter | undefined {
  const r = ref.trim().toLowerCase().replace(/\.md$/, "").replace(/^0?(\d)$/, "0$1");
  return corpus.chapters.find((c) => c.id === r || c.slug === r || c.slug.startsWith(r + "-"));
}

export function sectionUrl(chapter: Chapter, section: Section): string {
  return section === chapter.sections[0] ? chapter.url : `${chapter.url}#${section.anchor}`;
}

// A section with every subsection under it: the entries that follow it until one at the same or a
// higher level. A section read without its subsections can lose the caveat that qualifies it.
export function sectionWithChildren(chapter: Chapter, anchor: string): Section[] | undefined {
  const i = chapter.sections.findIndex((s) => s.anchor === anchor.replace(/^#/, ""));
  if (i < 0) return undefined;
  const out = [chapter.sections[i]];
  for (let j = i + 1; j < chapter.sections.length; j++) {
    if (chapter.sections[j].level <= chapter.sections[i].level) break;
    out.push(chapter.sections[j]);
  }
  return out;
}

const STOP = new Set(
  "a an and are as at be by can do does for from has have how i in is it its of on or that the this to was what when where which who why will with".split(" "),
);

export function tokens(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9_-]*/g) ?? []).filter((t) => !STOP.has(t));
}

interface Doc {
  chapter: Chapter;
  section: Section;
  tf: Map<string, number>;
  title: Set<string>;
  len: number;
}

export class Index {
  private docs: Doc[] = [];
  private df = new Map<string, number>();
  private avg = 0;

  constructor(corpus: Corpus) {
    for (const chapter of corpus.chapters) {
      for (const section of chapter.sections) {
        const toks = tokens(section.text);
        const tf = new Map<string, number>();
        for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
        for (const t of tf.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
        this.docs.push({ chapter, section, tf, title: new Set(tokens(section.title)), len: toks.length });
      }
    }
    this.avg = this.docs.reduce((n, d) => n + d.len, 0) / Math.max(this.docs.length, 1);
  }

  // BM25 over sections, with a bonus for terms in the heading and for the whole phrase appearing.
  search(query: string, limit = 8, chapter?: Chapter): Hit[] {
    const terms = [...new Set(tokens(query))];
    if (!terms.length) return [];
    const phrase = query.trim().toLowerCase();
    const N = this.docs.length;
    const hits: Hit[] = [];
    for (const d of this.docs) {
      if (chapter && d.chapter !== chapter) continue;
      let score = 0;
      for (const t of terms) {
        const f = d.tf.get(t) ?? 0;
        const n = this.df.get(t) ?? 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        if (f) score += (idf * f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (d.len / this.avg)));
        if (d.title.has(t)) score += idf * 1.5;
      }
      if (terms.length > 1 && d.section.text.toLowerCase().includes(phrase)) score *= 1.5;
      if (score > 0) hits.push({ chapter: d.chapter, section: d.section, score, snippet: snippet(d.section.text, terms) });
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}

// The paragraph with the most query terms, trimmed around the first of them.
export function snippet(text: string, terms: string[], width = 320): string {
  const paras = text.split(/\n\s*\n/).slice(1).filter((p) => p.trim());
  let best = paras[0] ?? "";
  let bestN = -1;
  for (const p of paras) {
    const low = p.toLowerCase();
    const n = terms.filter((t) => low.includes(t)).length;
    if (n > bestN) [best, bestN] = [p, n];
  }
  const flat = best.replace(/\s+/g, " ").trim();
  if (flat.length <= width) return flat;
  const low = flat.toLowerCase();
  const at = Math.min(...terms.map((t) => low.indexOf(t)).filter((i) => i >= 0), flat.length);
  const start = Math.max(0, Math.min(at - width / 3, flat.length - width));
  return (start > 0 ? "…" : "") + flat.slice(start, start + width).trim() + "…";
}
