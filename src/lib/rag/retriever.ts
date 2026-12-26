import { RAG_CORPUS } from "@/lib/rag/corpus";
import type { RagDocument, RagHit } from "@/types/portfolio";

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "about", "what",
  "how", "tell", "me", "you", "your", "are", "was", "were", "have", "has",
  "can", "show", "see", "in", "on", "of", "to", "a", "an", "is", "it",
]);

function normalizeText(text: string): string {
  return text.toLowerCase().trim();
}

function tokenize(text: string): string[] {
  return normalizeText(text)
    .replace(/[^a-z0-9\u0600-\u06ff.+#-]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function buildFrequencyMap(tokens: string[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const token of tokens) {
    map.set(token, (map.get(token) ?? 0) + 1);
  }
  return map;
}

export function matchSmallTalk(query: string): string | null {
  const clean = normalizeText(query).replace(/[!?.،؟]+/g, " ").trim();
  if (!clean) return null;

  const words = clean.split(/\s+/);
  const shortQuery = words.length <= 5;

  const isGreeting =
    /^(hi+|hey+|hello+|yo+|howdy|good morning|good afternoon|good evening|how are you|whats up|what's up|salam|سلام+|درود+|خوبی|چطوری)$/.test(
      clean
    ) ||
    (shortQuery &&
      /\b(hello|hi|hey|morning|evening|salam|سلام)\b/.test(clean) &&
      !/(project|keymode|graphic|ux|contact|paint|photo)/.test(clean));

  if (isGreeting) {
    return (
      "Hey! Welcome to Zahra Ghorbani's 3D Studio.\n\n" +
      "Ask me anything about the work on this desk:\n" +
      "• Graphic Design & Branding (Homa, Arad, Honarban, Dubai Trips, Pakat, Kaaf & Koki, Karvan Safar, GameJam, Muraqqa & Socials)\n" +
      "• UI/UX Design (Keymode dark/light RTL, receD, iWallet, Axis, Moodly, Maply & Arcade)\n" +
      "• Digital & Traditional Painting + 40-frame Photography Screening Room\n" +
      "• Tech stack or contact channels\n\n" +
      "What would you like to explore?"
    );
  }

  const isFarewell =
    /^(bye+|goodbye|see ya|see you|cya|take care|good night|later|خداحافظ+|خدافظ+|بای+)$/.test(
      clean
    ) ||
    (shortQuery && /\b(goodbye|bye|see you|خداحافظ|بای)\b/.test(clean));

  if (isFarewell) {
    return (
      "Goodbye! Thanks for stopping by the studio.\n" +
      "Whenever you want to revisit a project or grab Zahra's contact info, just press ⌘K / Ctrl+K."
    );
  }

  const isThanks =
    /^(thanks|thank you|thx|ty|awesome|amazing|nice|cool|love it|مرسی+|ممنون+)$/.test(clean) ||
    (shortQuery &&
      /\b(thanks|thank you|مرسی|ممنون)\b/.test(clean) &&
      !/(project|keymode|graphic)/.test(clean));

  if (isThanks) {
    return "You're very welcome! Let me know if you want to dive into any branding campaign, UI/UX case study, artwork, or contact channel.";
  }

  const isWhoAreYou =
    /^(who are you|what are you|what can you do|help)$/.test(clean);

  if (isWhoAreYou) {
    return (
      "I'm the Studio Concierge for Zahra Ghorbani's portfolio. I know every project on this desk — all Graphic Design brands & campaigns, all 7 UI/UX case studies, digital/traditional paintings, photography, tech stack, and contact details.\n\n" +
      'Try asking: "List all projects", "Tell me about the café campaign", or "Compare Keymode\'s two themes".'
    );
  }

  return null;
}

const docTokens = RAG_CORPUS.map((doc) => ({
  doc,
  titleTokens: new Set(tokenize(`${doc.title} ${doc.titleFa}`)),
  tagTokens: new Set(doc.tags.flatMap(tokenize)),
  freq: buildFrequencyMap(
    tokenize(`${doc.title} ${doc.titleFa} ${doc.tags.join(" ")} ${doc.body} ${doc.bodyFa}`)
  ),
}));

const df = new Map<string, number>();
for (const entry of docTokens) {
  for (const term of entry.freq.keys()) {
    df.set(term, (df.get(term) ?? 0) + 1);
  }
}

function idf(term: string): number {
  const count = df.get(term) ?? 0;
  return Math.log(1 + (RAG_CORPUS.length - count + 0.5) / (count + 0.5));
}

export function retrieveContext(query: string, limit = 4): RagHit[] {
  const queryTerms = tokenize(query);
  if (queryTerms.length === 0) {
    return RAG_CORPUS.slice(0, limit).map((doc, idx) => ({
      doc,
      score: Number((1 - idx * 0.1).toFixed(3)),
    }));
  }

  const hits: RagHit[] = [];

  for (const entry of docTokens) {
    let score = 0;
    for (const term of queryTerms) {
      const weight = idf(term);
      const tf = entry.freq.get(term) ?? 0;
      if (tf > 0) {
        score += (tf / (tf + 1.2)) * weight;
      }
      if (entry.titleTokens.has(term)) score += weight * 1.5;
      if (entry.tagTokens.has(term)) score += weight * 1.2;

      if (tf === 0 && term.length >= 3) {
        for (const tag of entry.tagTokens) {
          if (tag.startsWith(term) || term.startsWith(tag)) {
            score += weight * 0.6;
            break;
          }
        }
      }
    }

    if (score > 0) {
      hits.push({ doc: entry.doc, score: Number(score.toFixed(4)) });
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}

export function formatContextBlock(hits: RagHit[]): string {
  if (hits.length === 0) return "No direct project match found.";
  return hits
    .map(
      ({ doc }, i) =>
        `[${i + 1}] ${doc.title} (${doc.category})\n${doc.body}${
          doc.url ? `\nURL: ${doc.url}` : ""
        }`
    )
    .join("\n\n");
}

export function buildOfflineAnswer(query: string, hits: RagHit[]): string {
  const smallTalk = matchSmallTalk(query);
  if (smallTalk) return smallTalk;

  if (hits.length === 0) {
    return (
      'I didn\'t find a direct match for that. Try asking about "all projects", Graphic Design (Homa, Arad, Honarban, Kaaf & Koki, Karvan Safar, GameJam, Muraqqa), UI/UX (Keymode, receD, iWallet, Axis, Moodly, Maply, Arcade), Paint, Photography, or Contact info.'
    );
  }

  const lead = hits[0].doc;
  const extras = hits.slice(1, 4).map((h) => h.doc.title);

  const lines = [lead.title, "", lead.body];

  if (lead.url) {
    lines.push("", `Live link: ${lead.url}`);
  }
  if (extras.length > 0 && lead.category !== "overview") {
    lines.push("", `Related in this archive: ${extras.join(" · ")}.`);
  }

  return lines.join("\n");
}

export type { RagDocument, RagHit };
