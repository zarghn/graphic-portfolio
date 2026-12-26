import { PROJECTS, STUDIO_OWNER } from "@/data/portfolio";
import type { RagDocument } from "@/types/portfolio";

const OVERVIEW_DOCS: RagDocument[] = [
  {
    id: "all-projects-overview",
    title: "All Portfolio Projects Overview",
    titleFa: "فهرست کامل همه پروژه‌های استودیو",
    category: "overview",
    tags: [
      "all", "projects", "portfolio", "list", "overview", "works", "disciplines",
      "همه", "پروژه‌ها", "پروژه", "لیست", "نمونه‌کار", "کارها", "چیا", "داری", "چیست",
    ],
    body:
      "This studio spans 4 disciplines on the desk:\n" +
      "1. Graphic Design — Brand Identity (Homa Shoes, Arad Holding, Honarban Studio, Dubai Trips, Pakat Shop), Campaigns (IAUM GameJam, Karvan Safar, Kaaf & Koki Café, Muraqqa Perso-Islamic Archive), and Social Media / Billboards (Posts, 9:16 Stories, Kourosh Mobile).\n" +
      "2. UI/UX Design — Keymode (Dark 3D + Shipped Light Persian RTL), receD, iWallet, Axis, Moodly, Maply, and Browser Arcade (4 games).\n" +
      "3. Paint — 7 Digital Paintings (Chroma Archive) + 6 Traditional Pencil & Charcoal Drawings.\n" +
      "4. Photography — 40 curated photographs in a vintage film-reel screening room.",
    bodyFa:
      "روی میز این استودیو ۴ دپارتمان کامل قرار داره:\n" +
      "۱. طراحی گرافیک: هویت بصری (کفش هما، هلدینگ آراد، استودیو هنربان، دبی تریپس، پاکت شاپ)، کمپین‌های تبلیغاتی (گیم‌جم IAUM، کاروان سفر، کافه کاف و کوکی، آرشیو فرهنگی مرقع) و سوشال مدیا و بیلبوردها (پست، استوری و کوروش موبایل).\n" +
      "۲. طراحی UI/UX: کیمود (هر دو آرت‌دایرکشن دارک سه‌بعدی و روشن فارسی RTL)، receD، iWallet، Axis، Moodly، Maply و کنسول ۴ بازی Arcade.\n" +
      "۳. نقاشی (Paint): ۷ نقاشی دیجیتال (آرشیو Chroma) + ۶ طراحی دستی با مداد و زغال.\n" +
      "۴. عکاسی (Photography): ۴۰ فریم عکس منتخب داخل اتاق نمایش ریل فیلم.",
  },
  {
    id: "graphic-design-overview",
    title: "Graphic Design & Branding Showcase",
    titleFa: "پروژه‌های طراحی گرافیک و برندینگ",
    category: "graphic-design",
    tags: [
      "graphic", "branding", "identity", "poster", "brochure", "billboard", "packaging", "campaign", "social",
      "گرافیک", "گرافیکی", "برندینگ", "هویت", "بصری", "پوستر", "بروشور", "بیلبورد", "کمپین", "سوشال", "لوگو",
    ],
    body:
      "Graphic Design sits in Folder 01–03 inside the archive drawer:\n" +
      "• Brand Identity (5 brands): Homa Shoes, Arad Holding, Honarban Studio, Dubai Trips, and Pakat Shop.\n" +
      "• Advertising Campaigns (4 campaigns): IAUM GameJam (gaming), Karvan Safar (travel), Kaaf & Koki (café posters, 3D folded brochures & socials), and Muraqqa (Perso-Islamic culture).\n" +
      "• Social Media & Outdoor: Editorial Instagram posts, 9:16 vertical stories, and urban billboards including Kourosh Mobile.",
    bodyFa:
      "بخش طراحی گرافیک شامل ۳ پوشه کامل داخل کشوی آرشیوه:\n" +
      "• هویت بصری (۵ برند): کفش هما، هلدینگ آراد، استودیو هنربان، دبی تریپس و پاکت شاپ.\n" +
      "• کمپین‌های تبلیغاتی (۴ کمپین): گیم‌جم IAUM، آژانس کاروان سفر، کافه کاف و کوکی (پوستر، بروشور سه‌لت، بنر و سوشال) و آرشیو فرهنگی مرقع.\n" +
      "• سوشال مدیا و محیطی: پست‌های ادیتوریال اینستاگرام (املاک و برندها)، استوری‌های ۹:۱۶ و بیلبوردهای شهری (از جمله کوروش موبایل).",
  },
  {
    id: "ui-ux-overview",
    title: "UI/UX Design & Interactive Prototypes",
    titleFa: "پروژه‌های طراحی UI/UX و پروتوتایپ‌های زنده",
    category: "ui-ux-design",
    tags: [
      "ui", "ux", "ui/ux", "product", "prototype", "web", "app", "case study",
      "یوای", "یوایکس", "رابط", "تجربه", "کاربری", "وب", "اپلیکیشن", "پروتوتایپ", "کیس استادی",
    ],
    body:
      "The UI/UX drawer contains 7 interactive case studies:\n" +
      "• Keymode — Flagship mobile bookstore with dual Dark Nocturnal 3D & Shipped Light Persian RTL prototypes live inside the page.\n" +
      "• receD — Dark-themed recipe & live servings-scaling web app.\n" +
      "• iWallet — Minimalist digital bank landing & balance-first dashboard.\n" +
      "• Axis — Calm 12-column bento productivity desk with Pomodoro timer.\n" +
      "• Moodly — Mood-first music discovery with vinyl genre spines & WCAG audit.\n" +
      "• Maply — Live Leaflet geolocation workout tracker.\n" +
      "• Arcade — Four playable browser games (Guess, Pig Dice, Sudoku, Tic-Tac-Toe).",
    bodyFa:
      "بخش UI/UX شامل ۷ کیس‌استادی تخصصی و تعاملیه:\n" +
      "• کیمود (Keymode): کتاب‌فروشی موبایل و قفسه سه‌بعدی با دو نسخه زنده دارک و روشن فارسی RTL.\n" +
      "• receD: وب‌اپ دستورپخت آشپزی با تغییر زنده تعداد نفرات.\n" +
      "• iWallet: بانک دیجیتال مینیمال با داشبورد موجودی‌محور.\n" +
      "• Axis: داشبورد بنتو برای مدیریت پروژه، تایمر تمرکز و تقویم.\n" +
      "• Moodly: کشف موسیقی بر اساس حال‌وهوا و ساز با ممیزی کنتراست.\n" +
      "• Maply: ثبت تمرین‌های ورزشی روی نقشه زنده Leaflet.\n" +
      "• Arcade: کنسول ۴ بازی تعاملی (حدس عدد، تاس، سودوکو و دوز).",
    uxIndex: 0,
  },
  {
    id: "studio-architecture",
    title: "Hannibal 3D Studio Engine & Tech Stack",
    titleFa: "معماری فنی و تکنولوژی‌های این استودیو سه‌بعدی",
    category: "engineering",
    tags: [
      "three.js", "webgl", "performance", "gsap", "motion", "rive", "blender", "react", "next.js",
      "typescript", "tailwind", "vite", "playwright", "vitest", "lighthouse", "openai", "rag", "stack",
      "تکنولوژی", "کد", "برنامه‌نویسی", "فنی", "استک", "سه‌بعدی", "بهینه‌سازی", "لگ",
    ],
    body:
      "Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Three.js, GSAP, Motion, Rive, and Blender bpy asset scripts. " +
      "Engineering QA uses Vite, Vitest, Playwright, Lighthouse CI, and GitHub Actions. The 3D Hannibal studio automatically pauses its WebGL render loop whenever any modal or background tab is active to keep performance buttery smooth.",
    bodyFa:
      "این استودیو با Next.js 16، React 19، TypeScript، Tailwind CSS v4، Three.js، GSAP، Motion، Rive و اسکریپت‌های Blender (bpy) ساخته شده و تست‌هاش با Vitest، Playwright، Lighthouse CI و GitHub Actions انجام می‌شه. رندر سه‌بعدی صحنه هنیبال موقع باز شدن مودال‌ها به‌صورت خودکار Pause می‌شه تا هیچ لگی ایجاد نشه.",
  },
  {
    id: "owner-bio-contact",
    title: "About Zahra Ghorbani & Contact Channels",
    titleFa: "درباره زهرا قربانی و راه‌های ارتباطی",
    category: "about",
    tags: [
      "zahra", "ghorbani", "zarghn", "contact", "email", "phone", "telegram", "behance", "github", "linkedin", "pinterest", "hire", "who",
      "زهرا", "قربانی", "تماس", "ارتباط", "ایمیل", "شماره", "تلفن", "تلگرام", "بیهنس", "گیت‌هاب", "لینکدین", "پینترست", "همکاری", "درباره",
    ],
    body:
      `${STUDIO_OWNER.name} (@${STUDIO_OWNER.handle}) is a multidisciplinary Product Designer, Front-End & 3D Web Developer, Graphic Designer, and Visual Artist.\n` +
      `• Email: ${STUDIO_OWNER.contact.email}\n` +
      `• Phone: ${STUDIO_OWNER.contact.phone}\n` +
      `• Telegram: ${STUDIO_OWNER.contact.telegram}\n` +
      `• GitHub: ${STUDIO_OWNER.links.github} · Behance: ${STUDIO_OWNER.links.behance} · LinkedIn: ${STUDIO_OWNER.links.linkedin}`,
    bodyFa:
      `${STUDIO_OWNER.nameFa} (@${STUDIO_OWNER.handle}) طراح UI/UX، توسعه‌دهنده فرانت‌اند و وب سه‌بعدی، طراح گرافیک و هنرمند تجسمی است.\n` +
      `• ایمیل: ${STUDIO_OWNER.contact.email}\n` +
      `• تلفن: ${STUDIO_OWNER.contact.phone}\n` +
      `• تلگرام: ${STUDIO_OWNER.contact.telegram}\n` +
      `• گیت‌هاب: ${STUDIO_OWNER.links.github}\n` +
      `• بیهنس: ${STUDIO_OWNER.links.behance}\n` +
      `• لینکدین: ${STUDIO_OWNER.links.linkedin}`,
    url: STUDIO_OWNER.links.behance,
  },
];

export const RAG_CORPUS: RagDocument[] = [
  ...OVERVIEW_DOCS,
  ...PROJECTS.map((project): RagDocument => ({
    id: project.id,
    title: project.title,
    titleFa: project.titleFa,
    category: project.discipline,
    tags: [
      project.id,
      project.discipline,
      project.subCategory.toLowerCase(),
      ...project.stack.map((s) => s.toLowerCase()),
      ...project.tagsFa,
    ],
    body: [
      project.summary,
      `Role: ${project.role}.`,
      `Stack: ${project.stack.join(", ")}.`,
      `Highlights: ${project.highlights.join(" • ")}`,
    ].join(" "),
    bodyFa: [
      project.summaryFa,
      `ابزار و تکنولوژی: ${project.stack.join("، ")}.`,
    ].join("\n"),
    uxIndex: project.uxIndex,
    url: project.liveUrl,
  })),
];
