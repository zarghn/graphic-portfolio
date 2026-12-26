import { RAG_CORPUS } from "@/lib/rag/corpus";
import type { RagDocument, RagHit } from "@/types/portfolio";

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "about", "what",
  "how", "tell", "me", "you", "your", "are", "was", "were", "have", "has",
  "can", "show", "see", "in", "on", "of", "to", "a", "an", "is", "it",
  "از", "به", "در", "با", "که", "این", "اون", "رو", "را", "یک", "یه", "هم", "یا", "تا", "من", "تو", "شما",
]);

export function isPersianText(text: string): boolean {
  return /[\u0600-\u06ff]/.test(text);
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/\u200c/g, " ")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .trim();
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

// Handles natural greetings, farewells, thanks, and identity small-talk before running RAG
export function matchSmallTalk(query: string): string | null {
  const clean = normalizeText(query).replace(/[!?.،؟]+/g, " ").trim();
  if (!clean) return null;

  const fa = isPersianText(clean);
  const words = clean.split(/\s+/);
  const shortQuery = words.length <= 5;

  const isGreeting =
    /^(سلام+|سلوم+|درود+|های+|هلو+|صبح بخیر|عصر بخیر|شب بخیر|خوبی|چطوری|چه خبر|حال شما|سلام خوبی|سلام چطوری|hi+|hey+|hello+|yo+|howdy|good morning|good afternoon|good evening|how are you|whats up|what's up)$/.test(
      clean
    ) ||
    (shortQuery &&
      /\b(سلام+|درود|چطوری|خوبی|hello|hi|hey|morning|evening)\b/.test(clean) &&
      !/(پروژه|گرافیک|کیمود|عکاسی|نقاشی|تماس|project|keymode|graphic|ux|contact)/.test(clean));

  if (isGreeting) {
    return fa
      ? "سلام! خوش اومدی به استودیو زهرا قربانی ✨\nمن دستیار هوشمند این پورتفولیو هستم. می‌تونی درباره هر کدوم از پروژه‌ها بپرسی:\n• طراحی گرافیک و برندینگ (هما، آراد، هنربان، کافه کاف و کوکی، کاروان سفر، پاکت، گیم‌جم، مرقع و سوشال مدیا)\n• طراحی UI/UX (کیمود دارک و روشن، receD، iWallet، Axis، Moodly، Maply و Arcade)\n• نقاشی دیجیتال، طراحی دستی و عکاسی (۴۰ فریم)\n• تکنولوژی‌ها و راه‌های تماس\n\nاز کدوم بخش شروع کنیم؟"
      : "Hey there! Welcome to Zahra Ghorbani's 3D Studio ✨\nAsk me anything about the work on this desk:\n• Graphic Design & Branding (Homa, Arad, Honarban, Dubai Trips, Pakat, Kaaf & Koki, Karvan Safar, GameJam, Muraqqa & Socials)\n• UI/UX Design (Keymode dark/light RTL, receD, iWallet, Axis, Moodly, Maply & Arcade)\n• Digital & Traditional Painting + 40-frame Photography Screening Room\n• Tech stack or contact channels\n\nWhat would you like to explore?";
  }

  const isFarewell =
    /^(خداحافظ+|خدافظ+|خدافز+|بای+|بابای+|فعلا+|شب خوش|روز خوش|موفق باشی|bye+|goodbye|see ya|see you|cya|take care|good night|later)$/.test(
      clean
    ) ||
    (shortQuery && /\b(خداحافظ|خدافظ|خدافز|بای|فعلا|goodbye|bye|see you)\b/.test(clean));

  if (isFarewell) {
    return fa
      ? "خداحافظ! خیلی خوشحال شدم که به استودیو سر زدی 🌙\nهر وقت دوباره سوالی درباره پروژه‌های زهرا یا همکاری داشتی، با Ctrl+K همین‌جام. روز و شبت عالی!"
      : "Goodbye! Thanks for stopping by the studio 🌙\nWhenever you want to revisit a project or grab Zahra's contact info, just hit ⌘K / Ctrl+K. Take care!";
  }

  const isThanks =
    /^(مرسی+|ممنون+|ممنونم+|تشکر|دمت گرم|عالیه|عالی|خفنه|قشنگه|بوس+|عشقم|فدات|thanks|thank you|thx|ty|awesome|amazing|nice|cool|love it)$/.test(
      clean
    ) ||
    (shortQuery &&
      /\b(مرسی|ممنون|ممنونم|تشکر|دمت گرم|thanks|thank you)\b/.test(clean) &&
      !/(پروژه|گرافیک|کیمود|project|keymode)/.test(clean));

  if (isThanks) {
    return fa
      ? "خواهش می‌کنم، خیلی خوشحالم که خوشت اومد! 💛\nاگر درباره پروژه خاصی از گرافیک، UI/UX، نقاشی یا عکاسی سوالی داری بپرس تا کامل توضیح بدم."
      : "You're very welcome! 💛\nLet me know if you want to dive into any specific branding campaign, UI/UX case study, artwork, or contact channel.";
  }

  const isWhoAreYou =
    /^(تو کی هستی|کی هستی|اسمت چیه|چیکار میکنی|چه کارایی میکنی|کمک|who are you|what are you|what can you do|help)$/.test(
      clean
    );

  if (isWhoAreYou) {
    return fa
      ? "من دستیار هوشمند استودیو گرافیک ورد (زهرا قربانی) هستم. کل پروژه‌های گرافیک، برندینگ، کمپین‌ها، UI/UX (مثل کیمود)، نقاشی دیجیتال و دستی، عکاسی و معماری فنی این سایت رو کامل می‌شناسم.\nمثلاً بپرس: «لیست همه پروژه‌ها»، «پروژه‌های گرافیکی چیا هستن؟» یا «درباره کیمود بگو»."
      : "I'm the Studio Concierge for Zahra Ghorbani's portfolio. I know every project on this desk — all Graphic Design brands & campaigns, all 7 UI/UX case studies, digital/traditional paintings, photography, tech stack, and contact details.\nTry asking: \"List all projects\", \"Tell me about the café campaign\", or \"Compare Keymode's two themes\".";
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
        `[${i + 1}] ${doc.title} / ${doc.titleFa} (${doc.category})\nEN: ${doc.body}\nFA: ${doc.bodyFa}${
          doc.url ? `\nURL: ${doc.url}` : ""
        }`
    )
    .join("\n\n");
}

export function buildOfflineAnswer(query: string, hits: RagHit[]): string {
  const smallTalk = matchSmallTalk(query);
  if (smallTalk) return smallTalk;

  const fa = isPersianText(query);

  if (hits.length === 0) {
    return fa
      ? "برای این سوال مورد مستقیمی پیدا نکردم. می‌تونی درباره «همه پروژه‌ها»، «پروژه‌های گرافیکی» (مثل هما، آراد، هنربان، کافه کاف و کوکی، کاروان سفر، گیم‌جم، مرقع)، «پروژه‌های UI/UX» (مثل کیمود، receD، iWallet، Axis)، «نقاشی»، «عکاسی» یا «راه‌های تماس» بپرسی!"
      : "I didn't find a direct match for that. Try asking about \"all projects\", Graphic Design (Homa, Arad, Honarban, Kaaf & Koki, Karvan Safar, GameJam, Muraqqa), UI/UX (Keymode, receD, iWallet, Axis, Moodly, Maply, Arcade), Paint, Photography, or Contact info.";
  }

  const lead = hits[0].doc;
  const extras = hits.slice(1, 4).map((h) => (fa ? h.doc.titleFa : h.doc.title));

  const lines = [fa ? lead.titleFa : lead.title, "", fa ? lead.bodyFa : lead.body];

  if (lead.url) {
    lines.push("", fa ? `لینک: ${lead.url}` : `Live link: ${lead.url}`);
  }
  if (extras.length > 0 && lead.category !== "overview") {
    lines.push(
      "",
      fa ? `موارد مرتبط در آرشیو: ${extras.join(" · ")}` : `Related in this archive: ${extras.join(" · ")}.`
    );
  }

  return lines.join("\n");
}

export type { RagDocument, RagHit };
