import type { PaletteToken, ProjectRecord } from "@/types/portfolio";

export const STUDIO_OWNER = {
  name: "Zahra Ghorbani",
  nameFa: "زهرا قربانی",
  handle: "zarghn",
  studio: "Graphic World — Hannibal Studio",
  contact: {
    email: "zahraqhorbanian204@gmail.com",
    phone: "+989058104747",
    telegram: "@zar_ghn1",
  },
  links: {
    github: "https://github.com/zarghn",
    behance: "https://www.behance.net/zarghn",
    pinterest: "https://www.pinterest.com/zarghnn/",
    linkedin: "https://www.linkedin.com/in/zarghn",
    telegram: "https://t.me/zar_ghn1",
    keymodeLive: "https://keymode.com/books",
  },
} as const;

export const KEYMODE_PALETTES: Record<"dark" | "light", PaletteToken[]> = {
  dark: [
    { hex: "#050102", label: "Obsidian", role: "Nocturnal ground" },
    { hex: "#380a0e", label: "Oxblood", role: "Bookcase depth" },
    { hex: "#541016", label: "Crimson", role: "Curated card surface" },
    { hex: "#ffae2b", label: "Tungsten", role: "Lamp light and primary CTA" },
    { hex: "#f0e2ce", label: "Parchment", role: "Primary ink" },
  ],
  light: [
    { hex: "#f6efe4", label: "Parchment", role: "Daylight ground" },
    { hex: "#efe3d2", label: "Sand", role: "Secondary containers" },
    { hex: "#d8b88c", label: "Brass", role: "Marker and accents" },
    { hex: "#915f34", label: "Ochre", role: "Tags and links" },
    { hex: "#3b2a1e", label: "Walnut", role: "Primary CTA and headings" },
  ],
};

export const PROJECTS: ProjectRecord[] = [
  // ===================== UI / UX DESIGN (7 PROJECTS) =====================
  {
    id: "keymode",
    title: "Keymode — Dual Art Direction Bookstore",
    titleFa: "کیمود — کتاب‌فروشی دیجیتال و قفسه سه‌بعدی (دو آرت‌دایرکشن)",
    discipline: "ui-ux-design",
    subCategory: "Mobile Web App & 3D Experience",
    year: 2026,
    summary:
      "Mobile-first digital bookstore and 36-volume virtual 3D bookshelf explored in two complete art directions: a tungsten-lit Dark Nocturnal WebGL concept and the shipped Light Persian RTL Editorial Reading OS.",
    summaryFa:
      "کتاب‌فروشی دیجیتال و کتابخانه سه‌بعدی موبایل با ۳۶ جلد کتاب که در دو آرت‌دایرکشن کامل طراحی شده: تم دارک شبانه با قفسه سه‌بعدی و کلید لامپ، و نسخه روشن فارسی RTL پیاده‌سازی‌شده با هدر انیمیشنی صفحه کتاب، قطب‌نمای حال‌وهوا، قرعه کیمود، دفتر تأمل‌ها و آمار ۲۴ ساعته مطالعه.",
    role: "Lead UI/UX designer & prototype engineer (live site built with the Keymode team)",
    stack: ["Three.js", "GSAP", "HTML5 Canvas", "Web Audio API", "Persian RTL"],
    highlights: [
      "36 procedural canvas book covers & spines generated at runtime",
      "Dual switcher comparing Dark Nocturnal 3D vs. Light Implemented RTL (13.9:1 AAA contrast)",
      "Reading OS telemetry: daily page-fan, monthly pearls, 24h clock & reflection journal",
    ],
    tagsFa: ["کیمود", "کتاب", "کتابخانه", "قفسه", "سه‌بعدی", "دارک", "روشن", "یوای", "یوایکس", "موبایل"],
    liveUrl: "https://keymode.com/books",
    prototypePath: "/games/keymode/dark.html",
    uxIndex: 0,
  },
  {
    id: "reced",
    title: "receD — Recipe Web App",
    titleFa: "رسی‌دی (receD) — وب‌اپلیکیشن آشپزی و دستورپخت",
    discipline: "ui-ux-design",
    subCategory: "Consumer Web App",
    year: 2026,
    summary:
      "Dark-surface recipe discovery and cooking app that places ingredients beside food photography and recalculates servings live without ad bloat.",
    summaryFa:
      "وب‌اپلیکیشن جست‌وجو، ذخیره و انتشار دستورپخت با پس‌زمینه تیره برای برجسته‌شدن رنگ غذاها، تغییر زنده تعداد نفرات و چیدمان تک‌صفحه‌ای مخصوص محیط آشپزخانه.",
    role: "Brand mark, UI/UX design & front-end build",
    stack: ["Vanilla JS", "CSS", "Forkify API", "Lenis"],
    highlights: [
      "One-screen cook mode keeping ingredients beside photography",
      "Real-time servings ratio scaling and persistent bookmarks",
    ],
    tagsFa: ["رسی‌دی", "رسپد", "آشپزی", "غذا", "دستورپخت", "رسپی", "یوای"],
    uxIndex: 1,
  },
  {
    id: "iwallet",
    title: "iWallet — Minimalist Digital Bank",
    titleFa: "آی‌ولت (iWallet) — بانک دیجیتال و کیف‌پول مینیمال",
    discipline: "ui-ux-design",
    subCategory: "Fintech Dashboard & Landing",
    year: 2026,
    summary:
      "Minimalist digital banking landing page, login, and account dashboard placing balance first and organizing transfer, loan, and account closure by risk level.",
    summaryFa:
      "پلتفرم بانکداری دیجیتال شامل لندینگ، صفحه ورود و داشبورد حساب با اولویت نمایش موجودی، کدگذاری رنگی تراکنش‌ها و انتقال وجه و وام در یک نمای یکپارچه.",
    role: "Logo, UI/UX design & client-side engineering",
    stack: ["HTML5", "CSS3", "Vanilla JS"],
    highlights: [
      "Balance-first hierarchy readable in under 200ms",
      "Semantic color discipline and PIN-gated destructive account closure",
    ],
    tagsFa: ["آی‌ولت", "کیف پول", "بانک", "فین‌تک", "مالی", "داشبورد"],
    uxIndex: 2,
  },
  {
    id: "axis",
    title: "Axis — Productivity Workspace",
    titleFa: "اکسیس (Axis) — داشبورد بهره‌وری و مدیریت کارها",
    discipline: "ui-ux-design",
    subCategory: "SaaS Bento Dashboard",
    year: 2026,
    summary:
      "Calm 12-column bento productivity workspace uniting project feeds, a 25-minute Pomodoro timer, calendar, and daily checklist on one screen.",
    summaryFa:
      "داشبورد مدیریت پروژه و زمان با گرید بنتوی ۱۲ستونه که لیست پروژه‌ها، تایمر تمرکز ۲۵ دقیقه‌ای، تقویم و تسک‌های روزانه را بدون جابه‌جایی بین ابزارها یکجا جمع می‌کند.",
    role: "Product design & interactive prototype",
    stack: ["CSS Grid", "JavaScript", "Bento Design System"],
    highlights: [
      "Co-located focus timer and checklist with real-time completion sync",
      "Single dark execution card anchoring visual attention",
    ],
    tagsFa: ["اکسیس", "داشبورد", "بهره‌وری", "تسک", "پومودورو", "تقویم", "مدیریت"],
    uxIndex: 3,
  },
  {
    id: "moodly",
    title: "Moodly — Emotion-First Music Discovery",
    titleFa: "مودلی (Moodly) — وب‌سایت کشف موسیقی بر اساس حال‌وهوا",
    discipline: "ui-ux-design",
    subCategory: "Media & Discovery Web",
    year: 2026,
    summary:
      "Desktop music discovery experience organized around physical instruments and interactive vertical vinyl genre spines for mood-based browsing.",
    summaryFa:
      "وب‌سایت کشف موزیک برای زمانی که شنونده فقط حال‌وهوایش را می‌داند؛ با انتخاب سازها، قفسه آکاردئونی ژانرها به شکل صفحه گرامافون و ممیزی تخصصی کنتراست WCAG.",
    role: "Concept, IA, WCAG self-audit & front-end build",
    stack: ["CSS", "JavaScript", "WCAG Contrast Audit"],
    highlights: [
      "Exclusive accordion genre shelf preserving surrounding options",
      "Transparent Side-B heuristic critique for v2 iteration",
    ],
    tagsFa: ["مودلی", "موسیقی", "موزیک", "آهنگ", "گرامافون", "ساز"],
    uxIndex: 4,
  },
  {
    id: "maply",
    title: "Maply — Spatial Workout Log",
    titleFa: "مپلی (Maply) — وب‌اپ ثبت تمرین‌های ورزشی روی نقشه",
    discipline: "ui-ux-design",
    subCategory: "Geolocation Web App",
    year: 2026,
    summary:
      "Spatial fitness tracker built with Leaflet that pins running and cycling workouts directly onto interactive maps with sport-adaptive fields.",
    summaryFa:
      "وب‌اپ ثبت دویدن و دوچرخه‌سواری مستقیم روی نقشه زنده با Leaflet؛ شامل فرم ۵ مرحله‌ای سریع، فیلدهای هوشمند متناسب با نوع ورزش و ذخیره‌سازی محلی.",
    role: "UX flow & live Leaflet implementation",
    stack: ["Leaflet", "Geolocation API", "LocalStorage"],
    highlights: [
      "5-step pin-to-save flow keeping workout logging under 15 seconds",
      "Docked side panel preserving street context during input",
    ],
    prototypePath: "/games/map/index.html",
    tagsFa: ["مپلی", "نقشه", "ورزش", "دویدن", "دوچرخه", "لوکیشن"],
    uxIndex: 5,
  },
  {
    id: "arcade",
    title: "Browser Arcade — Four Tactile Games",
    titleFa: "آرکید (Arcade) — چهار بازی مرورگری تعاملی",
    discipline: "ui-ux-design",
    subCategory: "Interactive Games & Micro-UX",
    year: 2026,
    summary:
      "Four zero-tutorial browser games (Guess, Pig Dice, Sudoku, Tic-Tac-Toe) playable inside a tactile retro cartridge console shell.",
    summaryFa:
      "چهار بازی مرورگری طراحی و کدنویسی‌شده (حدس عدد، تاس دو نفره، سودوکو و دوز) داخل یک کنسول کارتریج‌خور تعاملی، هرکدام با پالت رنگی مستقل و یادگیری زیر ۵ ثانیه.",
    role: "Visual design, state machines & code",
    stack: ["JavaScript", "CSS", "React"],
    highlights: [
      "Self-evident board affordances learnable in under 5 seconds",
      "Distinct chromatic world per cartridge for instant recall",
    ],
    tagsFa: ["آرکید", "بازی", "گیم", "سودوکو", "دوز", "تاس", "حدس"],
    uxIndex: 6,
  },

  // ===================== GRAPHIC DESIGN — BRAND IDENTITY =====================
  {
    id: "homa-shoes",
    title: "Homa Shoes — Fashion & Textiles Identity",
    titleFa: "کفش هما (Homa Shoes) — هویت بصری مد و پوشاک",
    discipline: "graphic-design",
    subCategory: "Brand Identity · BI-01",
    year: 2026,
    summary:
      "Complete editorial brand identity for Homa Shoes covering packaging systems, textile details, brand guidelines, stationery, and archival presentation plates.",
    summaryFa:
      "طراحی کامل هویت بصری برند کفش هما شامل سیستم بسته‌بندی، جزئیات پارچه و متریال، دفترچه راهنمای برند (Brand Guidelines)، ست اداری و پلیت‌های نمایشگاهی.",
    role: "Brand designer & art director",
    stack: ["Brand Identity", "Packaging", "Stationery", "Guidelines"],
    highlights: [
      "Warm heritage crimson & parchment editorial visual system",
      "Full packaging dielines, stationery suite, and textile detailing",
    ],
    tagsFa: ["هما", "کفش", "هویت بصری", "برندینگ", "بسته‌بندی", "گرافیک", "مد"],
  },
  {
    id: "arad-holding",
    title: "Arad Holding — Corporate Identity System",
    titleFa: "هلدینگ آراد (Arad Holding) — هویت بصری سازمانی",
    discipline: "graphic-design",
    subCategory: "Brand Identity · BI-02",
    year: 2026,
    summary:
      "Structured corporate identity for Arad Holding featuring logo construction X-rays, signage, editorial spreads, and executive stationery.",
    summaryFa:
      "طراحی سیستم هویت بصری هلدینگ آراد شامل آناتومی و گرید ساخت لوگو، تابلو و محیط‌نگاری (Signage)، صفحات ادیتوریال و ست اداری کامل.",
    role: "Brand identity designer",
    stack: ["Corporate Identity", "Signage", "Editorial", "Stationery"],
    highlights: [
      "Geometric construction X-ray sheets and modular brand architecture",
      "Cohesive signage and editorial print collateral",
    ],
    tagsFa: ["آراد", "هلدینگ", "هویت بصری", "برندینگ", "سازمانی", "ست اداری", "گرافیک"],
  },
  {
    id: "honarban-studio",
    title: "Honarban Studio — Cultural Brand & Posters",
    titleFa: "استودیو هنربان (Honarban Studio) — هویت بصری و پوستر",
    discipline: "graphic-design",
    subCategory: "Brand Identity · BI-03",
    year: 2026,
    summary:
      "Expressive visual identity for Honarban Studio including bespoke Persian logo, pattern system, exhibition posters, stationery, and digital collateral.",
    summaryFa:
      "هویت بصری استودیو هنربان شامل طراحی لوگو و پترن اختصاصی، مجموعه پوسترها، ست اداری، اقلام دیجیتال و موکاپ‌های کانسپچوال.",
    role: "Art director & graphic designer",
    stack: ["Logo Design", "Pattern System", "Posters", "Collateral"],
    highlights: [
      "Signature Persian display typography paired with custom geometric patterns",
      "Seamless extension across print posters and digital touchpoints",
    ],
    tagsFa: ["هنربان", "استودیو", "هویت بصری", "پوستر", "لوگو", "پترن", "گرافیک"],
  },
  {
    id: "dubai-trips",
    title: "Dubai Trips — Travel Brand Identity",
    titleFa: "دبی تریپس (Dubai Trips) — هویت بصری گردشگری",
    discipline: "graphic-design",
    subCategory: "Brand Identity · BI-04",
    year: 2026,
    summary:
      "Destination-driven identity for Dubai Trips spanning logo, key visuals, outdoor billboards, print documentation, and brand guidelines.",
    summaryFa:
      "هویت بصری برند گردشگری دبی تریپس شامل لوگو، کی‌ویژوال‌های تبلیغاتی، تبلیغات محیطی، اقلام چاپی، ست اداری و کتابچه برند.",
    role: "Brand & campaign designer",
    stack: ["Travel Identity", "Key Visuals", "Outdoor", "Print Guidelines"],
    highlights: [
      "High-contrast travel key visuals built for outdoor & print scale",
      "Complete documentation from logo grid to stationery",
    ],
    tagsFa: ["دبی", "گردشگری", "سفر", "تور", "هویت بصری", "بیلبورد", "گرافیک"],
  },
  {
    id: "pakat-shop",
    title: "Pakat Shop — Retail & Packaging Identity",
    titleFa: "پاکت شاپ (Pakat Shop) — هویت بصری و بسته‌بندی",
    discipline: "graphic-design",
    subCategory: "Brand Identity · BI-05",
    year: 2026,
    summary:
      "Playful, tactile packaging identity and vertical social story system for Pakat Shop built around original artwork and clean dielines.",
    summaryFa:
      "طراحی هویت بصری، بسته‌بندی و مجموعه استوری‌های تبلیغاتی فروشگاه پاکت با تصویرسازی اصیل و موکاپ‌های بسته‌بندی اختصاصی.",
    role: "Packaging & visual designer",
    stack: ["Packaging Identity", "Original Artwork", "Instagram Stories"],
    highlights: [
      "Original source artwork translated directly onto packaging mockups",
      "Coordinated 5-part Instagram story series",
    ],
    tagsFa: ["پاکت", "بسته‌بندی", "فروشگاه", "هویت بصری", "استوری", "گرافیک"],
  },

  // ===================== GRAPHIC DESIGN — CAMPAIGNS & SOCIAL =====================
  {
    id: "iaum-gamejam",
    title: "IAUM GameJam — Gaming & Esports Campaign",
    titleFa: "کمپین گیمینگ و گیم‌جم (IAUM GameJam)",
    discipline: "graphic-design",
    subCategory: "Advertising Campaign · CM-01",
    year: 2026,
    summary:
      "High-energy neon cyber-editorial campaign for IAUM GameJam covering event posters, tournament key visuals, and digital promos.",
    summaryFa:
      "کمپین تبلیغاتی رویداد گیم‌جم و ورزش‌های الکترونیک (IAUM GameJam) با فضای سایبری-نئونی شامل پوسترها و ویژوال‌های دیجیتال.",
    role: "Campaign art director",
    stack: ["Gaming Campaign", "Poster Design", "Event Visuals"],
    highlights: [
      "Cyan/magenta contrast system built for gaming audiences",
      "Presented inside a dedicated interactive gaming archive exhibition",
    ],
    tagsFa: ["گیمینگ", "گیم‌جم", "کمپین", "پوستر", "تبلیغات", "گرافیک"],
  },
  {
    id: "karvan-safar",
    title: "Karvan Safar — Travel & Tourism Campaign",
    titleFa: "کمپین گردشگری کاروان سفر (Karvan Safar)",
    discipline: "graphic-design",
    subCategory: "Advertising Campaign · CM-02",
    year: 2026,
    summary:
      "Multi-channel travel campaign for Karvan Safar featuring destination posters, web landing screens (Mashhad & Karvan tours), and promotional visuals.",
    summaryFa:
      "کمپین تبلیغاتی آژانس کاروان سفر شامل پوسترهای تور، اسکرین‌های وب و لندینگ‌های معرفی سفر (از جمله تور مشهد و کاروان).",
    role: "Graphic & campaign designer",
    stack: ["Travel Campaign", "Web Banners", "Tour Visuals"],
    highlights: [
      "Consistent sky-blue editorial direction across posters and web screens",
      "Custom laptop showcase frames for digital campaign rollouts",
    ],
    tagsFa: ["کاروان", "سفر", "گردشگری", "مشهد", "تور", "کمپین", "گرافیک"],
  },
  {
    id: "kaaf-koki-cafe",
    title: "Kaaf & Koki — Café & Food Campaign",
    titleFa: "کمپین کافه کاف و کوکی (Kaaf & Koki)",
    discipline: "graphic-design",
    subCategory: "Advertising Campaign · CM-03",
    year: 2026,
    summary:
      "Full 360-degree café campaign with 5 posters, multi-page folded 3D brochures (inner/outer), diptychs, website banners, 5 Instagram posts, and 3 stories.",
    summaryFa:
      "کمپین کامل کافه و شیرینی کاف و کوکی شامل ۵ پوستر، بروشور سه‌لتِ چاپ و سه‌بعدی (داخل و بیرون)، دیپتیک، بنر وب‌سایت، ۵ پست و ۳ استوری اینستاگرام.",
    role: "Art director & graphic designer",
    stack: ["Café Branding", "Folded Brochure", "Posters", "Social Media"],
    highlights: [
      "Rich espresso, caramel & warm cream tactile visual language",
      "Unified campaign spanning print brochures, banners, and social feeds",
    ],
    tagsFa: ["کافه", "کاف", "کوکی", "رستوران", "بروشور", "پوستر", "کمپین", "گرافیک"],
  },
  {
    id: "muraqqa-culture",
    title: "Muraqqa Archive — Perso-Islamic Cultural Campaign",
    titleFa: "آرشیو مرقع (Muraqqa) — کمپین فرهنگی ایرانی-اسلامی",
    discipline: "graphic-design",
    subCategory: "Advertising Campaign · CM-04",
    year: 2026,
    summary:
      "Contemporary Perso-Islamic editorial archive inspired by classical Muraqqa albums, blending traditional Iranian motifs, teal-parchment palettes, and modern typography.",
    summaryFa:
      "کمپین و آرشیو فرهنگی مرقع با الهام از هنر سنتی ایرانی-اسلامی، ترکیب پالت فیروزه‌ای و کاغذ کهنه با تایپوگرافی و صفحه‌آرایی مدرن.",
    role: "Cultural art director",
    stack: ["Iranian Visual Culture", "Editorial Posters", "Archival Design"],
    highlights: [
      "Bridges classical Iranian visual heritage with contemporary layout discipline",
      "Curated inside a dedicated Perso-Islamic exhibition room",
    ],
    tagsFa: ["مرقع", "فرهنگی", "ایرانی", "سنتی", "اسلامی", "پوستر", "گرافیک"],
  },
  {
    id: "social-media-suite",
    title: "Social Media & Urban Billboards Suite",
    titleFa: "سوشال مدیا، استوری و بیلبوردهای شهری (SM-01 تا SM-03)",
    discipline: "graphic-design",
    subCategory: "Social Media & Outdoor · SM-01–03",
    year: 2026,
    summary:
      "Three curated digital & outdoor collections: Editorial Instagram Posts (real estate, café & retail), 9:16 Vertical Stories (including Pakat), and Urban Monolith Banners & Billboards (including Kourosh Mobile).",
    summaryFa:
      "سه مجموعه کامل سوشال مدیا و محیطی: پست‌های ادیتوریال اینستاگرام (املاک، کافه و برندها)، استوری‌های عمودی ۹:۱۶ (از جمله پاکت)، و بنرها و بیلبوردهای شهری (از جمله کوروش موبایل).",
    role: "Social media & outdoor graphic designer",
    stack: ["Instagram Posts", "9:16 Stories", "Billboards", "Web Banners"],
    highlights: [
      "Real estate, tech retail (Kourosh Mobile), café & fashion campaigns",
      "Designed for thumb-stopping scroll contrast and large-format readability",
    ],
    tagsFa: ["سوشال", "اینستاگرام", "پست", "استوری", "بنر", "بیلبورد", "املاک", "کوروش", "موبایل", "گرافیک"],
  },

  // ===================== PAINT & PHOTOGRAPHY =====================
  {
    id: "digital-painting",
    title: "Chroma — Digital Painting Archive (7 Works)",
    titleFa: "آرشیو نقاشی دیجیتال (۷ اثر منتخب)",
    discipline: "digital-painting",
    subCategory: "Digital Art · Chroma",
    year: 2026,
    summary:
      "Personal collection of 7 digital paintings exploring impasto portraits, monochrome ink, and moody atmosphere: Crimson Gaze, Passing Figure, Window Study, Red Glasses, The Familiar, Ember Tree, and House at Dusk.",
    summaryFa:
      "مجموعه ۷ اثر نقاشی دیجیتال با تمرکز بر پرتره‌های اکسپرسیو، جوهر مونوکروم و فضاهای اتمسفریک: Crimson Gaze، Passing Figure، Window Study، Red Glasses، The Familiar، Ember Tree و House at Dusk.",
    role: "Digital artist",
    stack: ["Digital Painting", "Impasto", "Monochrome Ink", "Color Study"],
    highlights: [
      "Includes Red Glasses, Crimson Gaze, Window Study & House at Dusk",
      "Presented in a custom interactive spatial Chroma gallery",
    ],
    tagsFa: ["نقاشی", "دیجیتال", "دیجیتال پینت", "پینت", "پرتره", "هنر", "طراحی"],
  },
  {
    id: "traditional-painting",
    title: "Traditional Hand Drawings & Charcoal (6 Works)",
    titleFa: "نقاشی و طراحی دستی با مداد و زغال (۶ اثر)",
    discipline: "digital-painting",
    subCategory: "Traditional Art · Pencil & Charcoal",
    year: 2026,
    summary:
      "Six tactile pencil and charcoal works on paper exploring emotion, fragility, and human form: A Beautiful Curse, The Weight of Silence, A Gentle Hold, Beneath the Smile, The Last Grace, and Laughter Without Joy.",
    summaryFa:
      "مجموعه ۶ اثر طراحی دستی با مداد و زغال روی کاغذ با محوریت احساسات انسانی و سایه‌روشن عمیق: A Beautiful Curse، The Weight of Silence، A Gentle Hold، Beneath the Smile، The Last Grace و Laughter Without Joy.",
    role: "Fine artist",
    stack: ["Pencil", "Charcoal on Paper", "Traditional Drawing"],
    highlights: [
      "Intimate narrative captions paired with high-resolution archival scans",
      "Curated alongside Digital Painting inside the dual-mode Paint folder",
    ],
    tagsFa: ["نقاشی دستی", "طراحی دستی", "مداد", "زغال", "سیاه‌قلم", "هنر", "پینت"],
  },
  {
    id: "photography-reel",
    title: "Photography Screening Room (40 Photographs)",
    titleFa: "گالری و اتاق نمایش عکاسی (۴۰ فریم عکس)",
    discipline: "photography",
    subCategory: "Editorial & Street Photography",
    year: 2026,
    summary:
      "Curated screening room of 40 original photographs — architecture, dusk towers, quiet courtyards, forest roads, and candlelight studies — viewed through a vintage animated film reel with natural editorial grading.",
    summaryFa:
      "مجموعه ۴۰ عکس اصیل (معماری، غروب، حیاط‌های خلوت، طبیعت، جاده‌های جنگلی و نور شمع) در یک اتاق نمایش شبیه ریل فیلم قدیمی با ادیت طبیعی، حفظ بافت واقعی و نورپردازی ادیتوریال.",
    role: "Photographer & editorial retoucher",
    stack: ["Photography", "Lightroom", "Photoshop", "Editorial Grading"],
    highlights: [
      "40 frames including Through the Curtain, Clock Tower at Dusk & Laptop by Candlelight",
      "Zero heavy artificial presets — natural texture preservation & dodge-and-burn lighting",
    ],
    tagsFa: ["عکاسی", "عکس", "فتوگرافی", "دوربین", "فیلم", "ریل", "ادیت عکس", "لایت‌روم"],
  },
];

export function contrastRatio(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const clean = hex.replace("#", "");
    const channels = [0, 2, 4].map((offset) => {
      const value = parseInt(clean.slice(offset, offset + 2), 16) / 255;
      return value <= 0.03928
        ? value / 12.92
        : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const a = lum(hexA);
  const b = lum(hexB);
  return Number(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2));
}
