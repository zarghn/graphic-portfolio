let mounted = false;
export function mountCampaignExhibitions() {
  if (mounted) return;
  mounted = true;
(() => {
      "use strict";


      /* ==========================================================================
         1. CURATED DISCIPLINE DATA & CASE STUDIES
         ========================================================================== */
      const DISCIPLINES = [
        {
          id: "graphic-design",
          index: "01",
          titleLines: ["Graphic", "Design"],
          plainTitle: "Graphic Design",
          cardRot: -0.016,
          hasPin: false,
        },
        {
          id: "ui-ux-design",
          index: "02",
          titleLines: ["UI / UX", "Design"],
          plainTitle: "UI / UX Design",
          cardRot: 0.011,
          hasPin: false,
        },
        {
          id: "product-design",
          index: "05",
          titleLines: ["Product", "Design"],
          plainTitle: "Product Design",
          cardRot: -0.01,
          hasPin: false,
        },
        {
          id: "photography",
          index: "04",
          titleLines: ["Photography"],
          plainTitle: "Photography",
          cardRot: 0.014,
          hasPin: false,
        },
        {
          id: "digital-painting",
          index: "03",
          titleLines: ["Paint"],
          plainTitle: "Paint",
          cardRot: -0.012,
          hasPin: true,
        },
        {
          id: "traditional-art",
          index: "06",
          titleLines: ["Traditional", "Art"],
          plainTitle: "Traditional Art",
          cardRot: 0.012,
          hasPin: false,
        }
      ];

      /* ==========================================================================
         2. DETERMINISTIC PRNG, 2D fBm NOISE & MATH HELPERS
         ========================================================================== */
      function mulberry32(seed) {
        let a = seed >>> 0;
        return () => {
          a |= 0;
          a = (a + 0x6d2b79f5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function hash2(ix, iy, seed) {
        let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
        n = (n ^ (n >>> 13)) * 1274126177;
        return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
      }

      function vNoise2(x, y, seed) {
        const ix = Math.floor(x), iy = Math.floor(y);
        const fx = x - ix, fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed);
        const c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
      }

      function fbm2(x, y, seed, oct = 3) {
        let v = 0, amp = 0.5, freq = 1;
        for (let i = 0; i < oct; i++) {
          v += amp * vNoise2(x * freq, y * freq, seed + i * 31);
          freq *= 2.04;
          amp *= 0.5;
        }
        return v;
      }

      const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
      const damp = (cur, tgt, lambda, dt) => tgt + (cur - tgt) * Math.exp(-lambda * dt);
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

      function showError(message) {
        const loader = document.getElementById("loader");
        const banner = document.getElementById("error-banner");
        if (loader) loader.classList.add("done");
        if (banner) {
          banner.textContent = message;
          banner.classList.add("visible");
        }
      }


      /* ==========================================================================
         1. DOSSIER DATA — TACTILE PHYSICAL PAPER ARCHIVE FILES
         Optional: Set heroImg / polaroidImg to local or URL image paths anytime.
         ========================================================================== */
      /* ==========================================================================
         CURATED REAL BRAND ASSETS (Replace any value with high-res file path later!)
         ========================================================================== */
      const BRAND_ASSETS = {"pack44_bag":"assets/2d4a9d7c93.webp","pack42_logo":"assets/78c34d53ad.webp","pack42_original":"assets/e60a03070e.webp","homa_packaging": "assets/embedded/e-20b0e98ad1.webp", "homa_cards": "assets/5506613aa4.webp", "homa_tag": "assets/b1b7cd7660.webp", "homa_guidelines": "assets/c68cb2ad0e.webp", "homa_sandal": "assets/ce9d008221.webp", "homa_bag": "assets/6febf2c696.webp", "homa_logo": "assets/e5b02deea0.webp", "homa_card_flat": "assets/9e8d0416c1.webp", "homa_variation_2": "assets/21af5f5e3f.webp", "homa_overview": "assets/e224b41e17.webp", "homa_ideation_board": "assets/005dda3354.webp", "homa_logo_concept_board": "assets/f97453c6a6.webp", "arad_stationery": "assets/b4773610ca.webp", "arad_sign": "assets/b2fa635962.webp", "arad_pantone": "assets/be7de1e95b.webp", "arad_catalog": "assets/d94170e496.webp", "arad_building": "assets/8d39e32486.webp", "arad_concept": "assets/99e80e1694.webp", "arad_type": "assets/15781785d1.webp", "arad_logo": "assets/0aa4f37996.webp", "arad_overview": "assets/a39fa21f35.webp", "arad_card_front": "assets/36ce5ef7d8.webp", "arad_card_back": "assets/def9ab07d6.webp", "arad_cards": "assets/957a81446a.webp", "arad_catalog_cover": "assets/261f6d77aa.webp", "arad_sketch": "assets/7df35fd8ba.webp", "arad_type_palette": "assets/1285ba4a58.webp", "arad_sign_alt": "assets/f06884b956.webp", "honarban_poster": "assets/6b1cb50a57.webp", "honarban_flatlay": "assets/b1dfeb3481.webp", "honarban_devices": "assets/0a630b217a.webp", "honarban_logo": "assets/57b388e1da.webp", "honarban_patterns": "assets/32d0f85d72.webp", "honarban_waves": "assets/523e2b804e.webp", "honarban_overview": "assets/255d460956.webp", "honarban_wave_a": "assets/525be7e34a.webp", "honarban_wave_b": "assets/2a32b6d6ee.webp", "honarban_wave_c": "assets/83c1feb9af.webp", "honarban_wave_d": "assets/0551eaf0d1.webp", "honarban_stationery": "assets/02c3d9437c.webp", "dubai_hero": "assets/ba2de1ec84.webp", "dubai_stationery": "assets/cd7ceb8ce1.webp", "dubai_banner": "assets/9ab178d785.webp", "dubai_pantone": "assets/c86ef47ba2.webp", "dubai_guidelines": "assets/2bcc997ff9.webp", "dubai_brochure": "assets/d5049e0ed1.webp", "dubai_logo": "assets/1807a8acd3.webp", "dubai_skyline_display": "assets/03fa4705f4.webp", "homa_box_detail": "assets/56bbd0a1bc.webp", "homa_ribbon_detail": "assets/1b5d801019.webp", "homa_tag_detail": "assets/2a857f1159.webp", "dubai_logo_display": "assets/862876e9f6.webp", "honarban_logo_display": "assets/58d9a8ece9.webp", "arad_logo_display": "assets/852f8172d9.webp", "homa_campaign_display": "assets/d64e031355.webp", "arad_xray_photo": "assets/026c01667d.webp", "arad_xray_drawing": "assets/450432b01a.webp"};
      BRAND_ASSETS.homa_folder_moodboard = "assets/ae2f0cd9aa.webp";
      BRAND_ASSETS.homa_folder_pair_full = "assets/db97bec26f.webp";
      BRAND_ASSETS.homa_folder_pair_left = "assets/459f93e191.webp";
      BRAND_ASSETS.homa_folder_pair_right = "assets/75ecb6b721.webp";


      const SOCIAL_MEDIA_COLLECTIONS = { posts: [{"src":"assets/804e0fd610.webp","caption":"Original artwork 01","alt":"Posts artwork 01","width":812,"height":1080,"tag":"ORIGINAL ARTWORK"},{"src":"assets/72571e45be.webp","caption":"Original artwork 02","alt":"Posts artwork 02","width":812,"height":1080,"tag":"ORIGINAL ARTWORK"},{"src":"assets/455c5cbf6e.webp","caption":"Original artwork 03","alt":"Posts artwork 03","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/afdf83f16a.webp","caption":"Original artwork 04","alt":"Posts artwork 04","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/7017d10b4a.webp","caption":"Original artwork 05","alt":"Posts artwork 05","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/5c10018021.webp","caption":"Original artwork 06","alt":"Posts artwork 06","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/0be81009ce.webp","caption":"Original artwork 07","alt":"Posts artwork 07","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/f85b28644d.webp","caption":"Original artwork 08","alt":"Posts artwork 08","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/8efc423a42.webp","caption":"Original artwork 09","alt":"Posts artwork 09","width":1080,"height":1350,"tag":"ORIGINAL ARTWORK"},{"src":"assets/3e29b8e292.webp","caption":"Original artwork 10","alt":"Posts artwork 10","width":1447,"height":2048,"tag":"ORIGINAL ARTWORK"},{"src":"assets/d4ac388297.webp","caption":"Original artwork 11","alt":"Posts artwork 11","width":1447,"height":2048,"tag":"ORIGINAL ARTWORK"},{"src":"assets/32b154df08.webp","caption":"Original artwork 12","alt":"Posts artwork 12","width":750,"height":517,"tag":"ORIGINAL ARTWORK"}], stories: [{"src":"assets/d6f91b3633.webp","caption":"Original artwork 01","alt":"Stories artwork 01","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/6bfb196615.webp","caption":"Original artwork 02","alt":"Stories artwork 02","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/a738f352c8.webp","caption":"Original artwork 03","alt":"Stories artwork 03","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/a2c7ca2bcd.webp","caption":"Original artwork 04","alt":"Stories artwork 04","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/953830ef2b.webp","caption":"Original artwork 05","alt":"Stories artwork 05","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/4b7598887b.webp","caption":"Original artwork 06","alt":"Stories artwork 06","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/71c49705a4.webp","caption":"Original artwork 07","alt":"Stories artwork 07","width":1080,"height":1920,"tag":"ORIGINAL ARTWORK"},{"src":"assets/packat-story-01.webp","caption":"Packat Shop — Story 01","alt":"Packat Shop story 01","width":576,"height":1024,"tag":"STORY THREAD"},{"src":"assets/packat-story-02.webp","caption":"Packat Shop — Story 02","alt":"Packat Shop story 02","width":576,"height":1024,"tag":"STORY THREAD"},{"src":"assets/packat-story-03.webp","caption":"Packat Shop — Story 03","alt":"Packat Shop story 03","width":576,"height":1024,"tag":"STORY THREAD"},{"src":"assets/packat-story-04.webp","caption":"Packat Shop — Story 04","alt":"Packat Shop story 04","width":576,"height":1024,"tag":"STORY THREAD"},{"src":"assets/packat-story-05.webp","caption":"Packat Shop — Story 05","alt":"Packat Shop story 05","width":576,"height":1024,"tag":"STORY THREAD"}], banners: [{"src":"assets/kourosh-mobile-flat.webp","caption":"Kourosh Mobile — flat artwork","alt":"Kourosh Mobile flat banner","width":2048,"height":1152,"tag":"FLAT ARTWORK"},{"src":"assets/kourosh-mobile-billboard.webp","caption":"Kourosh Mobile — billboard mockup","alt":"Kourosh Mobile billboard mockup","width":2048,"height":1152,"tag":"BILLBOARD MOCKUP"}] };

      const ARCHIVE_DOSSIERS = [
        {
          folderId: "folder-01",
          categoryId: "brand-identity",
          index: "01",
          tabCode: "01 · BRAND",
          tabSlot: 0,
          title: "Brand Identity",
          titleLines: ["BRAND", "IDENTITY"],
          editionCode: "01.04",
          verticalWatermark: "IDENTITY",
          details: "HOMA · ARAD · HONARBAN · DUBAI TRIPS · PACKAGING",
          handNote: "5 curated brand worlds",
          photoCaption: "Homa Shoes · Luxury Box",
          yearCode: "BI · 2020—2024",
          swatches: ["#4C1111", "#596E79", "#2B34B0", "#0E2244"],
          manilaTint: ["#e5d5bc", "#d6c19f", "#c2a87e"],
          jacketTint: ["#d6bf9b", "#c3a77c", "#ab8d60"],
          heroImg: BRAND_ASSETS.homa_packaging,
          polaroidImg: BRAND_ASSETS.homa_packaging,
          baseZ: -0.20,
          baseY: 1.148,
          rotY: -0.024,
          style: "brand"
        },
        {
          folderId: "folder-02",
          categoryId: "advertising-campaigns",
          index: "02",
          tabCode: "02 · PRESS",
          tabSlot: 1,
          title: "Advertising & Campaigns",
          titleLines: ["Advertising", "& Campaigns"],
          details: "43 ORIGINAL ARTWORK FILES",
          handNote: "Four curated campaign worlds",
          photoCaption: "Campaign Archive",
          yearCode: "ORIGINALS · 04 SETS",
          swatches: ["#714BDB", "#C9864D", "#0D644D", "#E7D9C3"],
          manilaTint: ["#2c241f", "#221b17", "#181310"],
          jacketTint: ["#231c18", "#1a1411", "#120e0c"],
          heroImg: "assets/embedded/e-7b6472d882.webp",
          polaroidImg: "assets/embedded/e-7b6472d882.webp",
          baseZ: -0.15,
          baseY: 1.158,
          rotY: 0.020,
          style: "campaigns"
        },
        {
          folderId: "folder-03",
          categoryId: "social-media",
          index: "03",
          tabCode: "03 · SOCIAL",
          tabSlot: 2,
          title: "Social Media",
          titleLines: ["Social", "Media"],
          details: "12 POSTS · 7 STORIES · 2 BANNERS",
          handNote: "21 original designs",
          photoCaption: "Social Media artwork",
          yearCode: "SOCIAL · 03 SETS",
          swatches: ["#202D61", "#DDA4DB", "#062F26", "#F5EEE7"],
          manilaTint: ["#d9d0c1", "#cbc0ae", "#b9ac97"],
          jacketTint: ["#cfc5b4", "#bfb39f", "#aca08a"],
          heroImg: null,
          polaroidImg: null,
          baseZ: -0.21,
          baseY: 1.168,
          rotY: -0.018,
          style: "digital"
        },
        {
          folderId: "folder-04",
          categoryId: "print-graphic",
          index: "04",
          tabCode: "04 · PRINT",
          tabSlot: 3,
          title: "Print & Graphic",
          titleLines: ["Print &", "Graphic Folio"],
          details: "POSTERS · PACKAGING · BROCHURES",
          handNote: "350gsm cotton · press proofs",
          photoCaption: "Exhibition Print Folio",
          yearCode: "PG · 2025—2026",
          swatches: ["#8F241E", "#EFE4D0", "#556142", "#261E19"],
          manilaTint: ["#ede0ca", "#e1cfa9", "#cfb98e"],
          jacketTint: ["#decba9", "#cbb38a", "#b4996e"],
          heroImg: null,
          polaroidImg: null,
          baseZ: -0.16,
          baseY: 1.178,
          rotY: 0.022,
          style: "print"
        }
      ];


      function loadOptionalImage(src) {
        if (!src) return Promise.resolve(null);
        return new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        });
      }

      function drawImageCover(ctx, img, x, y, w, h) {
        const ir = img.width / img.height;
        const br = w / h;
        let sw = img.width, sh = img.height, sx = 0, sy = 0;
        if (ir > br) {
          sw = img.height * br;
          sx = (img.width - sw) * 0.5;
        } else {
          sh = img.width / br;
          sy = (img.height - sh) * 0.5;
        }
        ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
      }

      /* ==========================================================================
         3. SHARED REALISTIC COTTON PAPER PULP & FIBER GENERATOR (FAST & ORGANIC)
         ========================================================================== */
      function buildPaperPulpCanvases() {
        const S = 256;
        // 1. Continuous fBm mottled paper pulp height/albedo map
        const pulpCanvas = document.createElement("canvas");
        pulpCanvas.width = S;
        pulpCanvas.height = S;
        const pCtx = pulpCanvas.getContext("2d");
        const imgData = pCtx.createImageData(S, S);
        const data = imgData.data;

        for (let y = 0; y < S; y++) {
          for (let x = 0; x < S; x++) {
            const n1 = fbm2(x * 0.045, y * 0.045, 193, 3);
            const n2 = fbm2(x * 0.19, y * 0.19, 617, 2);
            const val = clamp(Math.floor((n1 * 0.62 + n2 * 0.38) * 255), 0, 255);
            const idx = (y * S + x) * 4;
            data[idx] = val;
            data[idx + 1] = val;
            data[idx + 2] = val;
            data[idx + 3] = 255;
          }
        }
        pCtx.putImageData(imgData, 0, 0);

        // 2. High-detail 512x512 fibrous cotton paper tile (with micro-hairs & specks)
        const F = 512;
        const fiberCanvas = document.createElement("canvas");
        fiberCanvas.width = F;
        fiberCanvas.height = F;
        const fCtx = fiberCanvas.getContext("2d");
        fCtx.fillStyle = "#e8e4dc";
        fCtx.fillRect(0, 0, F, F);

        fCtx.save();
        fCtx.globalAlpha = 0.24;
        fCtx.drawImage(pulpCanvas, 0, 0, F, F);
        fCtx.restore();

        const rnd = mulberry32(3319);
        // Cellulose micro-fibers (short curved organic hairs)
        for (let i = 0; i < 650; i++) {
          const x = rnd() * F;
          const y = rnd() * F;
          const ang = rnd() * Math.PI * 2;
          const len = 6 + rnd() * 20;
          const bend = (rnd() - 0.5) * 6;
          fCtx.strokeStyle = rnd() > 0.45
            ? `rgba(110, 92, 68, ${0.04 + rnd() * 0.08})`
            : `rgba(255, 252, 246, ${0.08 + rnd() * 0.14})`;
          fCtx.lineWidth = 0.6 + rnd() * 0.7;
          fCtx.beginPath();
          fCtx.moveTo(x, y);
          fCtx.quadraticCurveTo(
            x + Math.cos(ang) * len * 0.5 - Math.sin(ang) * bend,
            y + Math.sin(ang) * len * 0.5 + Math.cos(ang) * bend,
            x + Math.cos(ang) * len,
            y + Math.sin(ang) * len
          );
          fCtx.stroke();
        }
        // Fine cotton mineral specks
        for (let i = 0; i < 4200; i++) {
          fCtx.fillStyle = rnd() > 0.45
            ? `rgba(74, 58, 40, ${0.02 + rnd() * 0.06})`
            : `rgba(255, 250, 240, ${0.04 + rnd() * 0.08})`;
          const sz = 0.7 + rnd() * 1.4;
          fCtx.fillRect(rnd() * F, rnd() * F, sz, sz);
        }

        // 3. Dedicated Seamless Bump Tile for Three.js PBR bumpMap
        const bumpCanvas = document.createElement("canvas");
        bumpCanvas.width = F;
        bumpCanvas.height = F;
        const bCtx = bumpCanvas.getContext("2d");
        bCtx.fillStyle = "#808080";
        bCtx.fillRect(0, 0, F, F);
        bCtx.globalAlpha = 0.55;
        bCtx.drawImage(pulpCanvas, 0, 0, F, F);
        bCtx.globalAlpha = 1.0;

        for (let i = 0; i < 900; i++) {
          const x = rnd() * F;
          const y = rnd() * F;
          const ang = rnd() * Math.PI * 2;
          const len = 5 + rnd() * 16;
          bCtx.strokeStyle = rnd() > 0.5 ? "rgba(220,220,220,0.16)" : "rgba(40,40,40,0.16)";
          bCtx.lineWidth = 0.7 + rnd() * 0.7;
          bCtx.beginPath();
          bCtx.moveTo(x, y);
          bCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
          bCtx.stroke();
        }

        return { pulpCanvas, fiberCanvas, bumpCanvas };
      }


      const DOSSIER_SPREADS_DATA = {
        "folder-01": {
          title: "Brand Identity",
          shoulderCode: "ARCHIVE 01",
          stamp: "CURATED ARCHIVE",
          spreads: [
            {
              type: "cover",
              tabLabel: "01 Cover",
              refCode: "FILE 010401 · IDENTITIES",
              kicker: "Archive Dossier —",
              heading: "Brand Identity Systems",
              meta: [
                ["ARCHIVE", "Graphic Design 01"],
                ["PROJECTS", "05 Curated Brands"],
                ["RANGE", "Fashion · Real Estate · Agency · Travel · Packaging"],
                ["PERIOD", "2020 — 2024"]
              ],
              notes: [
                "Five selected identity projects: footwear, real estate, creative studio, travel and packaging.",
                "Each project has its own exhibition, with selected original artwork and supplied mockups.",
                "click any brand below or turn the stepped tabs on the right to step inside."
              ],
              artMotif: "brand-cover",
              imgSrc: BRAND_ASSETS.homa_packaging,
              coverMinis: [
                { src: BRAND_ASSETS.arad_sign, jumpSpread: 2, label: "Arad Holding" },
                { src: BRAND_ASSETS.honarban_poster, jumpSpread: 3, label: "Honarban" }
              ],
              polaroidCaption: "Homa Shoes · Packaging",
              polaroidSub: "PLATE 01",
              slipTitle: "ARCHIVE EXCHANGE LOG",
              slipDate: "VOL. 01 · 2020–2024",
              slipRows: [
                ["01", "Homa Shoes", "FASHION"],
                ["02", "Arad Holding", "ARCHITECTURE"],
                ["03", "Honarban Studio", "AGENCY"],
                ["04", "Dubai Trips", "TRAVEL"],
                ["05", "Pakat Shop", "PACKAGING"]
              ],
              slipFooter: "SIGNED · ARCHIVE",
              slipSig: "Zahra G."
            },
            {
              type: "project",
              tabLabel: "02 Homa",
              shortName: "01 Homa",
              spreadStyle: "atelier",
              exTheme: "homa",
              themeDot: "#7A1C1C",
              swatchNames: ["Crimson Oxblood", "Deep Espresso", "Olive Sage", "Ivory Cotton"],
              refCode: "BI-01 · FASHION & TEXTILES",
              brandLogo: BRAND_ASSETS.homa_logo,
              kicker: "Trendy Sandals & Textiles —",
              heading: "HOMA SHOES",
              typefaceName: "Kalameh",
              typefaceRole: "Primary Editorial & Bilingual Display",
              meta: [
                ["CLIENT", "Homa Shoes"],
                ["TYPEFACE", "Kalameh"],
                ["SECTOR", "Footwear & Textiles"],
                ["YEAR", "2022 / 2024"]
              ],
              paragraphs: ["Footwear identity, packaging, brand guidelines and business cards.", "Original project: 2022. Redesign: 2024. Individual asset dates are unconfirmed unless noted."],
              swatches: ["#4C1111", "#261310", "#6B6D5B", "#F3ECE1"],
              signoff: "homa shoes · vol. 01",
              teaser: {
                hero: { src: BRAND_ASSETS.homa_packaging, caption: "Rigid Box & Ribbon Bag", tag: "PACKAGING", orientation: "portrait" },
                accent: { src: BRAND_ASSETS.homa_tag, caption: "Olive-Sage Tag", tag: "TEXTILE", orientation: "portrait" },
                stripThumbs: [BRAND_ASSETS.homa_bag, BRAND_ASSETS.homa_guidelines, BRAND_ASSETS.homa_tag]
              },
              gallery: [
                { src: BRAND_ASSETS.homa_packaging, caption: "Packaging collection", tag: "PACKAGING", span: 6, mat: "paper", isHero: true },
                { src: BRAND_ASSETS.homa_tag, caption: "Packaging detail studies", tag: "DETAILS", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.homa_guidelines, caption: "Brand guidelines", tag: "GUIDELINES", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.homa_bag, caption: "Business card presentation", tag: "STATIONERY", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.homa_cards, caption: "Original business cards · 2022", tag: "ARCHIVE", span: 6, mat: "paper" }
              ]
            },
            {
              type: "project",
              tabLabel: "03 Arad",
              shortName: "02 Arad",
              spreadStyle: "casefile",
              exTheme: "arad",
              themeDot: "#596E79",
              swatchNames: ["Slate Steel", "Warm Limestone", "Architectural Sand", "Chalk Paper"],
              refCode: "BI-02 · REAL ESTATE HOLDING",
              brandLogo: BRAND_ASSETS.arad_logo,
              kicker: "From Name to Home —",
              heading: "ARAD HOLDING",
              typefaceName: "Good Times",
              typefaceRole: "Geometric Display & Architectural Titling",
              meta: [
                ["CLIENT", "Arad Holding"],
                ["TYPEFACE", "Good Times"],
                ["SECTOR", "Architecture & Real Estate"],
                ["YEAR", "2020"]
              ],
              paragraphs: ["Visual identity and stationery for a real estate holding company.", "Produced investment catalog with external architectural photography. Stationery mockup prepared in 2025."],
              swatches: ["#596E79", "#C7B198", "#DFD3C3", "#F0ECE3"],
              signoff: "arad holding · from name to home",
              teaser: {
                hero: { src: BRAND_ASSETS.arad_stationery, caption: "Corporate Stationery Suite", tag: "IDENTITY", orientation: "landscape" },
                accent: { src: BRAND_ASSETS.arad_sign, caption: "Facade Lightbox", tag: "SIGNAGE", orientation: "portrait" },
                stripThumbs: [BRAND_ASSETS.arad_catalog, BRAND_ASSETS.arad_pantone, BRAND_ASSETS.arad_type]
              },
              gallery: [
                { src: BRAND_ASSETS.arad_xray_photo, caption: "Arad Holding · architectural photograph", tag: "X-RAY", span: 12, mat: "paper", isHero: true },
                { src: BRAND_ASSETS.arad_xray_drawing, caption: "Arad Holding · architectural line drawing", tag: "X-RAY", span: 12, mat: "paper" },
                { src: BRAND_ASSETS.arad_type_palette, caption: "Typography and color reference · Good Times", tag: "SYSTEM", span: 12, mat: "paper" },
                { src: BRAND_ASSETS.arad_catalog, caption: "Investment catalog · interior spreads", tag: "EDITORIAL", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.arad_catalog_cover, caption: "Investment catalog · cover", tag: "EDITORIAL", span: 6, mat: "paper" },
                { src: "assets/97752941a5.webp", caption: "Investment catalog · full publication set", tag: "EDITORIAL", span: 6, mat: "paper" },
                { src: "assets/665173ce8a.webp", caption: "Business card presentation", tag: "STATIONERY", span: 6, mat: "paper" },
                {"src": "assets/99e80e1694.webp", "caption": "Logo concept · original design board", "tag": "IDENTITY", "span": 12, "mat": "paper"},
                {"src": "assets/b2fa635962.webp", "caption": "Arad Holding · illuminated facade signage", "tag": "SIGNAGE", "span": 12, "mat": "paper"},
                {"src": "assets/9cdf970eff.webp", "caption": "Corporate stationery suite · original mockup", "tag": "STATIONERY", "span": 12, "mat": "paper"}
              ]
            },
            {
              type: "project",
              tabLabel: "04 Honarban",
              shortName: "03 Honarban",
              spreadStyle: "moodboard",
              exTheme: "honarban",
              themeDot: "#2B34B0",
              swatchNames: ["Electric Cobalt", "Lavender Mist", "Midnight Indigo", "Gallery Paper"],
              refCode: "BI-03 · CREATIVE AGENCY",
              brandLogo: BRAND_ASSETS.honarban_logo,
              brandLogoContain: true,
              kicker: "Where Creativity Meets Momentum —",
              heading: "HONARBAN STUDIO",
              typefaceName: "Abar",
              typefaceRole: "Bilingual Creative Agency Typography",
              meta: [
                ["PROJECT", "Personal studio"],
                ["SLOGAN", "نردبان رشد هنر شما"],
                ["PILLARS", "Art · Strategy · Growth"],
                ["YEAR", "2024"]
              ],
              paragraphs: ["Personal creative studio identity, 2024.", "Selected poster, graphic artwork and supplied print and device mockups."],
              swatches: ["#2B34B0", "#C0C0DC", "#191B3A", "#EEEEEA"],
              signoff: "honarban · art · strategy · growth",
              teaser: {
                hero: { src: BRAND_ASSETS.honarban_poster, caption: "Momentum Editorial Poster", tag: "POSTER", orientation: "tall" },
                accent: { src: BRAND_ASSETS.honarban_stationery, caption: "Studio stationery", tag: "COLLATERAL", orientation: "landscape" },
                stripThumbs: [BRAND_ASSETS.honarban_devices, BRAND_ASSETS.honarban_logo, BRAND_ASSETS.honarban_patterns]
              },
              gallery: [
                { src: BRAND_ASSETS.honarban_poster, caption: "Where Creativity Meets Momentum", tag: "POSTER", span: 6, mat: "paper", isHero: true },
                { src: BRAND_ASSETS.honarban_stationery, caption: "Studio stationery and mobile mockup", tag: "STATIONERY", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.honarban_devices, caption: "Tablet and phone presentation", tag: "DIGITAL", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.honarban_logo, caption: "Original Persian-inspired mark", tag: "LOGO", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.honarban_patterns, caption: "Organic pattern artwork", tag: "PATTERN", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.honarban_waves, caption: "Principal wave composition", tag: "GRAPHIC", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.honarban_flatlay, caption: "Dark-mode studio mockup", tag: "CONCEPT MOCKUP", span: 6, mat: "paper" }
              ]
            },
            {
              type: "project",
              tabLabel: "05 Dubai Trips",
              shortName: "04 Dubai Trips",
              spreadStyle: "passport",
              exTheme: "dubai",
              themeDot: "#D4A85B",
              swatchNames: ["Maritime Navy", "Emirates Blue", "Antique Gold", "Horizon Sky"],
              refCode: "BI-04 · VISA & TRAVEL",
              brandLogo: BRAND_ASSETS.dubai_logo,
              kicker: "Your Gateway to the Emirates —",
              heading: "DUBAI TRIPS",
              typefaceName: "Inter / Editorial display",
              typefaceRole: "Exhibition typography · original mark preserved",
              meta: [
                ["CLIENT", "Dubai Trips"],
                ["TYPEFACE", "Not documented"],
                ["MOTIF", "Burj Khalifa + Al Arab"],
                ["YEAR", "2023"]
              ],
              paragraphs: ["Travel and visa services identity, 2023.", "Selected logo artwork and presentation mockups for print and outdoor applications."],
              swatches: ["#0E2244", "#3C6CB5", "#C89B54", "#8EB8D9"],
              signoff: "dubai trips · emirates gateway",
              teaser: {
                hero: { src: BRAND_ASSETS.dubai_skyline_display, caption: "Skyline Monogram Hero", tag: "KEY VISUAL", orientation: "landscape" },
                accent: { src: BRAND_ASSETS.dubai_stationery, caption: "Navy & Gold Suite", tag: "PRINT", orientation: "landscape" },
                stripThumbs: [BRAND_ASSETS.dubai_banner, BRAND_ASSETS.dubai_guidelines, BRAND_ASSETS.dubai_pantone]
              },
              gallery: [
                { src: BRAND_ASSETS.dubai_hero, caption: "Skyline identity · original overview", tag: "KEY VISUAL", span: 6, mat: "paper", isHero: true },
                { src: BRAND_ASSETS.dubai_stationery, caption: "Executive stationery presentation", tag: "STATIONERY", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.dubai_banner, caption: "Outdoor visa banner", tag: "OUTDOOR", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.dubai_guidelines, caption: "Brand-book presentation", tag: "GUIDELINES", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.dubai_brochure, caption: "Printed brochure mockup", tag: "PRINT", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.dubai_pantone, caption: "Brand-book companion view", tag: "DOCUMENTATION", span: 6, mat: "paper" },
                { src: BRAND_ASSETS.dubai_logo, caption: "Original wordmark", tag: "LOGO", span: 6, mat: "paper" }
              ]
            },
            {
              type: "project", tabLabel: "06 Pakat Shop", shortName: "05 Pakat", spreadStyle: "pack42", exTheme: "pack42", themeDot: "#767c7b", refCode: "BI-05 · PAKAT SHOP / 2024", brandLogo: BRAND_ASSETS.pack42_logo, brandLogoContain: true,
              heading: "PAKAT SHOP", typefaceName: "IBM Plex Sans", typefaceRole: "Exhibition typography · proposed reference",
              kicker: "Form in transit", swatches: ["#111111", "#E2E2E2", "#FFFFFF", "#B8A88D"],
              gallery: [{src:BRAND_ASSETS.pack42_logo,caption:"Pakat Shop symbol · 2024",tag:"ORIGINAL ARTWORK"},{src:BRAND_ASSETS.pack42_original,caption:"Original PDF artwork · page 01",tag:"SOURCE ARTWORK"},{src:BRAND_ASSETS.pack44_bag,caption:"Ivory shopping bag · supplied concept mockup",tag:"PACKAGING MOCKUP"}]
            }
          ]
        },
        "folder-02": {
          title: "Advertising & Campaigns",
          shoulderCode: "ARCHIVE 02",
          stamp: "ORIGINAL ARTWORK",
          spreads: [
            {"type":"cover","tabLabel":"01 Cover","refCode":"FILE 020804 · CAMPAIGN ARCHIVE","kicker":"Advertising & Campaigns —","heading":"Advertising & Campaigns","meta":[["ARCHIVE","Graphic Design 02"],["COLLECTIONS","04 Curated Worlds"],["ARTWORK","43 Original Works"],["FORMATS","Posters · Digital · Print"]],"notes":["Four distinct advertising and campaign worlds spanning competitive esports, travel promotions, specialty café storytelling, and Perso-Islamic cultural posters.","Each chapter opens in its own tailored exhibition window with original uncropped compositions.","Select any campaign below or use the side tabs to step inside."],"coverWords":["campaign","archive","originals","vol. 02"],"artMotif":"camp-cover","imgSrc":"assets/358e866787.webp","coverMinis":[{"src":"assets/c07e9b1186.webp","jumpSpread":1,"label":"Gaming & Esports"},{"src":"assets/12a667da56.webp","jumpSpread":2,"label":"Travel & Tourism"}],"polaroidCaption":"Kaaf · Editorial Campaign","polaroidSub":"VOL. 02","slipTitle":"CAMPAIGN FILE INDEX","slipDate":"04 COLLECTIONS","slipRows":[["01","Gaming & Esports","06"],["02","Travel & Tourism","20"],["03","Cafe","08"],["04","Religious & Cultural","09"]],"slipFooter":"CURATED ARCHIVE","slipSig":"Zahra G."},
            {"type":"project","tabLabel":"02 Gaming","shortName":"Gaming","refCode":"CAMPAIGN ARCHIVE · 01 / 06 FILES","kicker":"Original Campaign Artwork —","heading":"Gaming & Esports","spreadStyle":"campaign-editorial","meta":[["COLLECTION","01 / 04 · ESPORTS"],["CLIENT","IAUM GameJam"],["ARTWORK","06 Posters & Stories"],["ROLE","Art Direction & Motion"]],"paragraphs":["High-voltage visual direction for the inaugural IAUM GameJam and 3D modeling workshops—pairing electric arcade neon with kinetic Persian display typography.","Designed to command instant attention across campus corridors, Telegram launches, and countdown stories while keeping registration details crystal clear."],"swatches":[],"secondaryImg":"assets/c07e9b1186.webp","secondaryCaption":"3D Modeling Blender · Key Visual","secondaryTag":"WORKSHOP","signoff":"original artwork · campaign archive","stickyTop":"Collection 01","stickySub":"Gaming & Esports","stickyTag":"ORIGINAL FILES","polaroidCaption":"6a807c01-cc10-4e3e-aaac-c32cd793698b(1)","polaroidSub":"06 PLATES","artMotif":"camp-cover","imgSrc":"assets/embedded/e-7b6472d882.webp","deliverables":["Original artwork","6 files","Aspect ratio preserved"],"themeDot":"#714BDB","exTheme":"campaigns","typefaceName":"Original artwork archive","typefaceRole":"Artwork shown at source proportions","gallery":[{"src":"assets/embedded/e-7b6472d882.webp","caption":"6a807c01-cc10-4e3e-aaac-c32cd793698b(1)","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/530e0468ff.webp","caption":"d61dab47-026e-4223-9682-d673e11f52b5(1)","tag":"ORIGINAL ARTWORK","width":1122,"height":2000},{"src":"assets/4bcac6d7ab.webp","caption":"dd3ecd30-81ab-4523-9626-0a430b18db50(1)","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/449e6c2da7.webp","caption":"iaum-story1(1)","tag":"ORIGINAL ARTWORK","width":1158,"height":2048},{"src":"assets/c07e9b1186.webp","caption":"poster.iaum-game-full(1)","tag":"ORIGINAL ARTWORK","width":1080,"height":1899},{"src":"assets/b38509963f.webp","caption":"test3-game(1)","tag":"ORIGINAL ARTWORK","width":1080,"height":1920}]},
            {"type":"project","tabLabel":"03 Travel","shortName":"Travel","refCode":"CAMPAIGN ARCHIVE · 02 / 20 FILES","kicker":"Original Campaign Artwork —","heading":"Travel & Tourism","spreadStyle":"campaign-editorial","meta":[["COLLECTION","02 / 04 · TOURISM"],["CLIENT","Karvan Safar Agency"],["ARTWORK","18 Posters & Screens"],["ROLE","Campaign Systems"]],"paragraphs":["A comprehensive destination campaign system crafted for Karvan Safar—spanning seasonal Nowruz packages, Persian Gulf cruises, Kish concert calendars, and domestic rail tours.","Every poster balances atmospheric destination photography with disciplined Persian pricing hierarchy so travelers can scan dates, routes, and offers effortlessly."],"swatches":[],"secondaryImg":"assets/12a667da56.webp","secondaryCaption":"Persian Gulf Cruise · Key Poster","secondaryTag":"TRAVEL SERIES","signoff":"original artwork · campaign archive","stickyTop":"Collection 02","stickySub":"Travel & Tourism","stickyTag":"ORIGINAL FILES","polaroidCaption":"IMG_1075","polaroidSub":"20 PLATES","artMotif":"camp-cover","imgSrc":"assets/b0ca95e31e.webp","deliverables":["Original artwork","20 files","Aspect ratio preserved"],"themeDot":"#C9864D","exTheme":"campaigns","typefaceName":"Original artwork archive","typefaceRole":"Artwork shown at source proportions","gallery":[{"src":"assets/b0ca95e31e.webp","caption":"IMG_1075","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/7b045febf6.webp","caption":"karvansafar-banner-7mordad","tag":"ORIGINAL ARTWORK","width":1150,"height":2048},{"src":"assets/25d6cef8fe.webp","caption":"newtemp","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/e63d3a0e50.webp","caption":"svdghk;","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/ea50e3acfb.webp","caption":"wadood-1","tag":"ORIGINAL ARTWORK","width":2000,"height":578},{"src":"assets/b98e8d0de7.webp","caption":"اردیبهشت","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/d01573bc09.webp","caption":"ایرانگردی2","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/2431da582f.webp","caption":"تاجیککککککککک","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/05c64f55d9.webp","caption":"تورهای-خارجی","tag":"ORIGINAL ARTWORK","width":1151,"height":2048},{"src":"assets/a2c442ced7.webp","caption":"دبی","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/6ff979cace.webp","caption":"لحظه اخر1 (2)","tag":"ORIGINAL ARTWORK","width":1080,"height":1918},{"src":"assets/d561e39e05.webp","caption":"مالدیووو-زهرا","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/5ac790e42b.webp","caption":"ماهان2","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/9aadc49d50.webp","caption":"پکیج مشهد","tag":"ORIGINAL ARTWORK","width":2048,"height":1590},{"src":"assets/12a667da56.webp","caption":"کروز","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/151d516673.webp","caption":"کنسرت ها (2)","tag":"ORIGINAL ARTWORK","width":1147,"height":2048},{"src":"assets/1b3810c18b.webp","caption":"کیش-13","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/fcc53b6fbb.webp","caption":"کیش-کنسرت","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/68b5ebbc3b.webp","caption":"شیربادددد2","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/fcc53b6fbb.webp","caption":"کیش-کنسرت","tag":"ORIGINAL ARTWORK","width":1080,"height":1920}]},
            {"type":"project","tabLabel":"04 Cafe","shortName":"Cafe","refCode":"CAMPAIGN ARCHIVE · 03 / 08 FILES","kicker":"Original Campaign Artwork —","heading":"Cafe","meta":[["COLLECTION","03 / 04"],["ARTWORK","08 original files"],["DISPLAY","Original aspect ratio"],["SOURCE","User supplied"]],"paragraphs":["Café and food promotional artwork, retained as submitted."],"swatches":["#74533C","#E7D9C3","#25221F","#F7F2E8"],"signoff":"original artwork · campaign archive","stickyTop":"Collection 03","stickySub":"Cafe","stickyTag":"ORIGINAL FILES","polaroidCaption":"Kaaf Iced Coffee Advertisement","polaroidSub":"08 PLATES","artMotif":"camp-cover","imgSrc":"assets/358e866787.webp","deliverables":["Original artwork","8 files","Aspect ratio preserved"],"themeDot":"#74533C","exTheme":"campaigns","typefaceName":"Original artwork archive","typefaceRole":"Artwork shown at source proportions","gallery":[{"src":"assets/358e866787.webp","caption":"Kaaf Iced Coffee Advertisement","tag":"ORIGINAL ARTWORK","width":1672,"height":941},{"src":"assets/b0c8004f2f.webp","caption":"تمپیلت+کافه","tag":"ORIGINAL ARTWORK","width":750,"height":517},{"src":"assets/b9ea6b80e4.webp","caption":"mahshid-cockie","tag":"ORIGINAL ARTWORK","width":1307,"height":2048},{"src":"assets/1115abbf13.webp","caption":"Kaaf Coffee Shop_ Warm Minimalist Branding","tag":"ORIGINAL ARTWORK","width":1672,"height":941},{"src":"assets/f20e0d7bff.webp","caption":"Kaaf Coffee Shop Poster Collection","tag":"ORIGINAL ARTWORK","width":1254,"height":1254},{"src":"assets/b56994c477.webp","caption":"KOKI Coffee Iced Delights","tag":"ORIGINAL ARTWORK","width":1024,"height":1536},{"src":"assets/19ad57245b.webp","caption":"قهوه کوکی؛ حال خوب روزانه","tag":"ORIGINAL ARTWORK","width":1024,"height":1536},{"src":"assets/ce719ca359.webp","caption":"htghtgl","tag":"ORIGINAL ARTWORK","width":500,"height":568}]},
            {"type":"project","tabLabel":"05 Culture","shortName":"Culture","refCode":"CAMPAIGN ARCHIVE · 04 / 09 FILES","kicker":"Original Campaign Artwork —","heading":"Religious & Cultural","meta":[["COLLECTION","04 / 04"],["ARTWORK","09 original files"],["DISPLAY","Original aspect ratio"],["SOURCE","User supplied"]],"spreadStyle":"campaign-editorial","paragraphs":["Sacred ceremonial posters and editorial social narratives rooted in Perso-Islamic calligraphy, architectural geometry, and restrained archival palettes.","Pairs five commemorative posters (Ramadan, Milad, Muharram, Eid al-Ghadir, Shahadat) with a four-part Syria narrative story series."],"swatches":[],"secondaryImg":"assets/30070ad032.webp","secondaryCaption":"Muharram Commemoration · Plate 03","secondaryTag":"MURAQQA","signoff":"original artwork · campaign archive","stickyTop":"Collection 04","stickySub":"Religious & Cultural","stickyTag":"ORIGINAL FILES","polaroidCaption":"0-ph","polaroidSub":"09 PLATES","artMotif":"camp-cover","imgSrc":"assets/3965fb5a3b.webp","deliverables":["Original artwork","9 files","Aspect ratio preserved"],"themeDot":"#0D644D","exTheme":"campaigns","typefaceName":"Original artwork archive","typefaceRole":"Artwork shown at source proportions","gallery":[{"src":"assets/3965fb5a3b.webp","caption":"0-ph","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/4ac851972f.webp","caption":"2-PH","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/c5fc129658.webp","caption":"3-PH","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/af03577e88.webp","caption":"4-PH","tag":"ORIGINAL ARTWORK","width":1080,"height":1920},{"src":"assets/619fcacb5d.webp","caption":"ba5ddaac-6c95-4d3c-b6a0-e97d048d13ea","tag":"ORIGINAL ARTWORK","width":1060,"height":1484},{"src":"assets/118057b0da.webp","caption":"بنر روز پدر","tag":"ORIGINAL ARTWORK","width":1152,"height":2047},{"src":"assets/30070ad032.webp","caption":"تاسوعا و عاشورا - کاروان سفر","tag":"ORIGINAL ARTWORK","width":1141,"height":2048},{"src":"assets/eac78b9729.webp","caption":"غدیر-کاروان سفر2","tag":"ORIGINAL ARTWORK","width":1155,"height":2048},{"src":"assets/86bb7daa71.webp","caption":"امام-علی-شهادت2","tag":"ORIGINAL ARTWORK","width":1158,"height":2048}]}
          ]
        },
        "folder-03": {"title":"Social Media","shoulderCode":"ARCHIVE 03","stamp":"ORIGINAL ARTWORK","spreads":[{"type":"cover","tabLabel":"01 Cover","refCode":"SOCIAL · COLLECTION 03","kicker":"Social media exhibition —","heading":"Social Media","meta":[["COLLECTIONS","03 sets"],["ARTWORKS","26 supplied files"],["FORMATS","Portrait · Vertical · Landscape"],["PRESENTATION","Original artwork"]],"notes":["A collection of supplied social media designs, presented in three distinct viewing rooms.","The original files retain their proportions and are shown without cropping.","Choose a collection from the tabs or open an artwork to view it at a larger scale."],"coverWords":["social","media","originals","vol. 03"],"artMotif":"dig-cover","imgSrc":null,"polaroidCaption":"Social Media","polaroidSub":"26 ORIGINALS","slipTitle":"COLLECTION INDEX","slipDate":"03 COLLECTIONS","slipRows":[["01","Social Media Posts","12"],["02","Stories & Vertical Designs","12"],["03","Promotional Banners","02"]],"slipFooter":"ORIGINAL ARTWORK","slipSig":"Zahra G."},{"type":"project","tabLabel":"02 Posts","shortName":"01 Posts","spreadStyle":"social","socialCollection":"posts","exTheme":"social","refCode":"SOCIAL · 01","kicker":"Collection 01 —","heading":"SOCIAL MEDIA POSTS","meta":[["WORKS","12 supplied files"],["FORMAT","Portrait & square"],["VIEW","Editorial arrangement"],["SOURCE","Original artwork"]],"paragraphs":["Instagram and social post designs, displayed at their supplied proportions.","Open any artwork for a larger view and move through the collection with previous and next controls."],"swatches":[],"signoff":"12 original artworks","stickyTop":"Social Posts","stickySub":"12 supplied designs","stickyTag":"POSTS","imgSrc":SOCIAL_MEDIA_COLLECTIONS.posts[0].src,"gallery":SOCIAL_MEDIA_COLLECTIONS.posts,"teaser":{"hero":SOCIAL_MEDIA_COLLECTIONS.posts[0],"accent":SOCIAL_MEDIA_COLLECTIONS.posts[1],"stripThumbs":[SOCIAL_MEDIA_COLLECTIONS.posts[2].src,SOCIAL_MEDIA_COLLECTIONS.posts[3].src,SOCIAL_MEDIA_COLLECTIONS.posts[4].src]}},{"type":"project","tabLabel":"03 Stories","shortName":"02 Stories","spreadStyle":"social","socialCollection":"stories","exTheme":"social","refCode":"SOCIAL · 02","kicker":"Collection 02 —","heading":"STORIES & VERTICAL DESIGNS","meta":[["WORKS","12 supplied files"],["FORMAT","9:16 vertical"],["VIEW","Vertical artwork rail"],["SOURCE","Original artwork"]],"paragraphs":["Twelve full-height 9:16 vertical designs—including the 3-part Wadood Trip arc, the 5-part Packat Shop story thread, and four standalone brand pieces.","Open a design for a larger view and browse the set with previous and next controls."],"swatches":[],"signoff":"12 original artworks","stickyTop":"Vertical Stories","stickySub":"12 supplied designs","stickyTag":"STORIES · 9:16","imgSrc":SOCIAL_MEDIA_COLLECTIONS.stories[0].src,"gallery":SOCIAL_MEDIA_COLLECTIONS.stories,"teaser":{"hero":SOCIAL_MEDIA_COLLECTIONS.stories[0],"accent":SOCIAL_MEDIA_COLLECTIONS.stories[1],"stripThumbs":[SOCIAL_MEDIA_COLLECTIONS.stories[2].src,SOCIAL_MEDIA_COLLECTIONS.stories[3].src,SOCIAL_MEDIA_COLLECTIONS.stories[4].src]}},{"type":"project","tabLabel":"04 Banners","shortName":"03 Banners","spreadStyle":"social","socialCollection":"banners","exTheme":"social","refCode":"SOCIAL · 03","kicker":"Collection 03 —","heading":"PROMOTIONAL BANNERS","meta":[["WORKS","02 supplied files"],["FORMAT","Landscape"],["VIEW","Paired compositions"],["SOURCE","Original artwork"]],"paragraphs":["Kourosh Mobile campaign artwork and its billboard mockup, shown at their original proportions.","Open either artwork for a larger view."],"swatches":[],"signoff":"2 original artworks","stickyTop":"Promotional Banners","stickySub":"2 supplied designs","stickyTag":"BANNERS","imgSrc":SOCIAL_MEDIA_COLLECTIONS.banners[0].src,"gallery":SOCIAL_MEDIA_COLLECTIONS.banners,"teaser":{"hero":SOCIAL_MEDIA_COLLECTIONS.banners[0],"accent":SOCIAL_MEDIA_COLLECTIONS.banners[1],"stripThumbs":[SOCIAL_MEDIA_COLLECTIONS.banners[1].src]}}]},
        "folder-04": {
          title: "Print & Graphic",
          shoulderCode: "ARCHIVE 04",
          stamp: "PRESS READY",
          spreads: [
            {
              type: "cover",
              tabLabel: "01 Cover",
              refCode: "FILE 041612 · FOLIO",
              kicker: "Print Archive —",
              heading: "Print & Graphic Folio",
              meta: [
                ["ARCHIVE", "Graphic Design 04"],
                ["DISCIPLINES", "Posters · Pack · Books"],
                ["STOCK", "350gsm Cotton"],
                ["COLOR", "CMYK & Spot Ink"]
              ],
              notes: [
                "physical print work celebrating paper weight, ink density, blind debossing, and architectural poster composition.",
                "every piece is prepared with full press discipline — accurate dielines, clean overprint traps, and rich matte finishes.",
                "turn the pages to inspect exhibition posters, structural packaging mockups, and brochure spreads."
              ],
              coverWords: ["print &", "graphic", "folio", "vol. 04"],
              artMotif: "print-cover",
              imgSrc: null,
              polaroidCaption: "Offset Press Proof",
              polaroidSub: "VOL. 04",
              slipTitle: "PRESS ROOM LEDGER",
              slipDate: "300 DPI · CMYK",
              slipRows: [
                ["01", "Exhibition Posters", "A2 SPOT"],
                ["02", "Structural Packaging", "DIELINE"],
                ["03", "Brochures & Folios", "OFFSET"]
              ],
              slipFooter: "PRESS APPROVED",
              slipSig: "Zahra G."
            },
            {
              type: "project",
              tabLabel: "02 Posters",
              refCode: "PG-01 · 300DPI",
              kicker: "Poster Craft —",
              heading: "EXHIBITION POSTER SERIES",
              meta: [
                ["SIZE", "A2 / 50×70 cm"],
                ["PROCESS", "Silkscreen & Offset"],
                ["STOCK", "Uncoated Archival"],
                ["YEAR", "2026"]
              ],
              paragraphs: [
                "LIMITED-RUN CULTURAL AND EXHIBITION POSTERS BUILT ON SWISS TYPOGRAPHIC GRIDS AND BOLD GEOMETRIC TENSION.",
                "RESTRICTED SPOT-COLOR PALETTES — BURNT TERRACOTTA, DEEP PINE, AND OXBLOOD ON UNCOATED ARCHIVAL STOCK — CREATE STRONG VISUAL PRESENCE.",
                "ENGINEERED FOR BOTH GALLERY FRAMING AND LARGE-FORMAT URBAN POSTING."
              ],
              swatches: ["#8A2219", "#2B3B36", "#C97942", "#EFE6D6"],
              signoff: "press proof · signed",
              stickyTop: "Silkscreen!",
              stickySub: "Form & Counterform Series",
              stickyTag: "POSTERS · A2",
              polaroidCaption: "Exhibition Poster Study",
              polaroidSub: "PLATE 04A",
              artMotif: "print-poster",
              imgSrc: null,
              slipTitle: "THE POSTER EXCHANGE",
              slipDate: "REF PG-01",
              slipRows: [
                ["1", "Form & Counterform I", "2-INK"],
                ["2", "Gallery Diptych II", "A2"],
                ["3", "Signed Archival Run", "50 PCS"]
              ],
              slipFooter: "SIGNED EDITION",
              slipSig: "Press Proof",
              deliverables: ["A2 Posters", "Spot Ink", "Silkscreen", "Print Prep"]
            },
            {
              type: "project",
              tabLabel: "03 Packaging",
              refCode: "PG-02 · DIELINE",
              kicker: "Structural Print —",
              heading: "PACKAGING & DIELINE SYSTEMS",
              meta: [
                ["BOX", "Rigid Matte Board"],
                ["FINISH", "Gold Foil & Band"],
                ["BLEED", "3mm Precision"],
                ["YEAR", "2025"]
              ],
              paragraphs: [
                "UNBOXING-FIRST PACKAGING DESIGNS COMBINING RIGID MATTE BOXES, TEXTURED BELLY BANDS, AND SUBTLE ANTIQUE GOLD FOIL STAMPING.",
                "PRECISION STRUCTURAL DIELINES ENSURE CRISP FOLDS, ACCURATE BLEED MARGINS, AND CLEAN TYPOGRAPHIC ALIGNMENT ACROSS EVERY PANEL.",
                "TESTED WITH PHYSICAL PAPER PROTOTYPES PRIOR TO FINAL OFFSET PRODUCTION."
              ],
              swatches: ["#523B29", "#C89B54", "#E6D8C2", "#1B1511"],
              signoff: "packaging · press ready",
              stickyTop: "350gsm Box",
              stickySub: "Tactile Packaging & Dielines",
              stickyTag: "PACKAGING · FOIL",
              polaroidCaption: "Box & Sleeve Study",
              polaroidSub: "PLATE 04B",
              artMotif: "print-pack",
              imgSrc: null,
              slipTitle: "DIELINE CHECKLIST",
              slipDate: "REF PG-02",
              slipRows: [
                ["1", "Structural Cut & Fold", "CAD"],
                ["2", "Antique Foil Stamp", "BRASS"],
                ["3", "Belly Band & Labels", "MATTE"]
              ],
              slipFooter: "PROTOTYPE OK",
              slipSig: "Pack Spec",
              deliverables: ["Dielines", "Rigid Box", "Foil Spec", "Labels"]
            },
            {
              type: "project",
              tabLabel: "04 Brochures",
              refCode: "PG-03 · BINDING",
              kicker: "Editorial Print —",
              heading: "BROCHURES & LARGE FORMAT",
              meta: [
                ["BINDING", "Saddle & Thread"],
                ["EXPORT", "PDF/X-4 CMYK"],
                ["SCOPE", "Catalogs & OOH"],
                ["YEAR", "2026"]
              ],
              paragraphs: [
                "MULTI-PAGE PRINT CATALOGS, FOLDING BROCHURES, AND OUTDOOR BILLBOARDS DESIGNED FOR EFFORTLESS VISUAL PACING.",
                "CAREFUL ATTENTION TO MARGINS, GUTTER ALLOWANCE, AND PAPER GRAIN DIRECTION GIVES EACH BROCHURE A CALM, AUTHORITATIVE FEEL IN THE HAND.",
                "DELIVERED AS PRESS-READY CMYK PDF/X-4 PACKAGES WITH FULL COLOR PROOFING NOTES."
              ],
              swatches: ["#3B2B22", "#855A34", "#EDE3D0", "#222B29"],
              signoff: "print folio · graphic world",
              stickyTop: "Folio 04!",
              stickySub: "Brochures & Billboards",
              stickyTag: "EDITORIAL · PRINT",
              polaroidCaption: "Open Spread Proof",
              polaroidSub: "PLATE 04C",
              artMotif: "print-folio",
              imgSrc: null,
              slipTitle: "BINDERY TICKET",
              slipDate: "REF PG-03",
              slipRows: [
                ["1", "Tri-Fold Brochure", "300GSM"],
                ["2", "Monograph Catalog", "48 PP"],
                ["3", "Color Proof Signoff", "CMYK"]
              ],
              slipFooter: "ARCHIVE COMPLETE",
              slipSig: "Folio 04",
              deliverables: ["Brochures", "Catalogs", "Billboards", "PDF/X-4"]
            }
          ]
        }
      };

      /* ==========================================================================
         PROCEDURAL HIGH-DPI EDITORIAL POLAROID ARTWORK FOR PHASE 03 SPREADS
         ========================================================================== */
      function drawDossierArtwork(canvas, motif) {
        const w = canvas.width;
        const h = canvas.height;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        const rnd = mulberry32(motif.split("").reduce((a, c) => a + c.charCodeAt(0) * 31, 17));
        const sc = w / 480; // Crisp scale multiplier for Retina 960px+ canvases

        // Rich atmospheric studio backdrop
        const bg = ctx.createRadialGradient(w * 0.44, h * 0.34, 20 * sc, w * 0.5, h * 0.5, w * 0.88);
        if (motif === "brand-cover" || motif === "erad") {
          bg.addColorStop(0, "#4c1712");
          bg.addColorStop(0.54, "#240a08");
          bg.addColorStop(1, "#0f0403");
        } else if (motif === "honarban") {
          bg.addColorStop(0, "#384435");
          bg.addColorStop(0.55, "#1f261d");
          bg.addColorStop(1, "#0d100c");
        } else if (motif === "homa") {
          bg.addColorStop(0, "#66492d");
          bg.addColorStop(0.55, "#332214");
          bg.addColorStop(1, "#140d07");
        } else if (motif === "dubai" || motif === "camp-horizon" || motif === "camp-cover") {
          bg.addColorStop(0, "#e39c58");
          bg.addColorStop(0.42, "#87432a");
          bg.addColorStop(0.78, "#281c20");
          bg.addColorStop(1, "#11141b");
        } else if (motif.startsWith("dig")) {
          bg.addColorStop(0, "#374242");
          bg.addColorStop(0.55, "#1c2223");
          bg.addColorStop(1, "#0b0d0e");
        } else if (motif.startsWith("print")) {
          bg.addColorStop(0, "#513f30");
          bg.addColorStop(0.55, "#261d16");
          bg.addColorStop(1, "#0f0b08");
        } else {
          bg.addColorStop(0, "#632b24");
          bg.addColorStop(0.55, "#2e1310");
          bg.addColorStop(1, "#110706");
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Subtle studio diagonal light shaft
        const shaft = ctx.createLinearGradient(0, 0, w * 0.9, h * 0.8);
        shaft.addColorStop(0, "rgba(255, 232, 196, 0.14)");
        shaft.addColorStop(0.45, "rgba(255, 224, 178, 0.04)");
        shaft.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = shaft;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        if (motif === "brand-cover") {
          // Crisp Editorial Brand Manual Flatlay Mockup
          ctx.fillStyle = "rgba(0,0,0,0.42)";
          ctx.fillRect(w * 0.21, h * 0.14, w * 0.62, h * 0.66);

          const bookG = ctx.createLinearGradient(w * 0.18, h * 0.11, w * 0.78, h * 0.78);
          bookG.addColorStop(0, "#5e1c15");
          bookG.addColorStop(0.5, "#3d0f0b");
          bookG.addColorStop(1, "#220705");
          ctx.fillStyle = bookG;
          ctx.fillRect(w * 0.18, h * 0.11, w * 0.62, h * 0.66);

          // Linen spine detail
          ctx.fillStyle = "#220705";
          ctx.fillRect(w * 0.18, h * 0.11, w * 0.06, h * 0.66);
          ctx.strokeStyle = "rgba(232, 194, 128, 0.78)";
          ctx.lineWidth = 2.2 * sc;
          ctx.strokeRect(w * 0.27, h * 0.15, w * 0.49, h * 0.58);

          // Gold foil geometric diamond emblem
          ctx.strokeStyle = "#e8c47e";
          ctx.lineWidth = 3 * sc;
          ctx.beginPath();
          ctx.moveTo(w * 0.515, h * 0.23);
          ctx.lineTo(w * 0.64, h * 0.37);
          ctx.lineTo(w * 0.515, h * 0.51);
          ctx.lineTo(w * 0.39, h * 0.37);
          ctx.closePath();
          ctx.stroke();

          ctx.fillStyle = "#f4dba4";
          ctx.font = `700 ${54 * sc}px "Playfair Display", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("G", w * 0.515, h * 0.372);

          ctx.font = `600 ${14 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "rgba(242, 214, 162, 0.90)";
          ctx.fillText("BRAND IDENTITY · VOL. 01", w * 0.515, h * 0.60);
          ctx.font = `400 ${11 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "rgba(242, 214, 162, 0.64)";
          ctx.fillText("ERAD · HONARBAN · HOMA · DUBAI", w * 0.515, h * 0.65);

          // Angled ivory calling card resting bottom-left
          ctx.save();
          ctx.translate(w * 0.34, h * 0.80);
          ctx.rotate(-0.07);
          ctx.fillStyle = "rgba(0,0,0,0.45)";
          ctx.fillRect(-102 * sc, -44 * sc, 212 * sc, 102 * sc);
          ctx.fillStyle = "#f2e8d5";
          ctx.fillRect(-106 * sc, -50 * sc, 212 * sc, 100 * sc);
          ctx.strokeStyle = "rgba(92, 62, 34, 0.28)";
          ctx.lineWidth = 1.4 * sc;
          ctx.strokeRect(-96 * sc, -40 * sc, 192 * sc, 80 * sc);
          ctx.fillStyle = "#26120d";
          ctx.font = `700 ${26 * sc}px "Playfair Display", serif`;
          ctx.fillText("CURATED", 0, -4 * sc);
          ctx.font = `500 ${10 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "#7a2a1e";
          ctx.fillText("VISUAL SYSTEMS ARCHIVE", 0, 20 * sc);
          ctx.restore();
        } else if (motif === "camp-cover" || motif === "camp-horizon") {
          // Ultra-crisp Editorial Travel Poster Composition
          const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
          sky.addColorStop(0, "#19222e");
          sky.addColorStop(0.32, "#4a3335");
          sky.addColorStop(0.62, "#bc6539");
          sky.addColorStop(0.86, "#eab068");
          sky.addColorStop(1, "#f7d49a");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Luminous golden sun disc
          const sun = ctx.createRadialGradient(w * 0.5, h * 0.56, 8 * sc, w * 0.5, h * 0.56, 140 * sc);
          sun.addColorStop(0, "rgba(255, 248, 224, 0.98)");
          sun.addColorStop(0.28, "rgba(255, 208, 134, 0.68)");
          sun.addColorStop(0.65, "rgba(218, 114, 58, 0.18)");
          sun.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = sun;
          ctx.fillRect(0, 0, w, h);

          // Layered desert mountain silhouettes
          ctx.fillStyle = "#4d2b22";
          ctx.beginPath();
          ctx.moveTo(0, h * 0.68);
          ctx.quadraticCurveTo(w * 0.25, h * 0.55, w * 0.54, h * 0.64);
          ctx.quadraticCurveTo(w * 0.80, h * 0.54, w, h * 0.65);
          ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
          ctx.fill();

          // Sea horizon & golden reflections
          const sea = ctx.createLinearGradient(0, h * 0.66, 0, h);
          sea.addColorStop(0, "#38221e");
          sea.addColorStop(0.5, "#1a1314");
          sea.addColorStop(1, "#0c090a");
          ctx.fillStyle = sea;
          ctx.fillRect(0, h * 0.67, w, h * 0.33);
          for (let r = 0; r < 14; r++) {
            const ry = h * 0.69 + r * 9 * sc;
            const rw = (66 - r * 3.4) * sc;
            ctx.fillStyle = `rgba(255, 222, 158, ${0.46 - r * 0.028})`;
            ctx.fillRect(w * 0.5 - rw * 0.5, ry, rw, 2.4 * sc);
          }

          // Crisp architectural archway silhouette framing the scene
          ctx.fillStyle = "#120c0a";
          ctx.beginPath();
          ctx.rect(0, 0, w, h);
          ctx.moveTo(w * 0.14, h);
          ctx.lineTo(w * 0.14, h * 0.44);
          ctx.arc(w * 0.5, h * 0.44, w * 0.36, Math.PI, 0, false);
          ctx.lineTo(w * 0.86, h);
          ctx.closePath();
          ctx.fill("evenodd");

          // Delicate brass hairline border around arch & poster frame
          ctx.strokeStyle = "rgba(244, 198, 134, 0.55)";
          ctx.lineWidth = 2 * sc;
          ctx.beginPath();
          ctx.moveTo(w * 0.14, h * 0.94);
          ctx.lineTo(w * 0.14, h * 0.44);
          ctx.arc(w * 0.5, h * 0.44, w * 0.36, Math.PI, 0, false);
          ctx.lineTo(w * 0.86, h * 0.94);
          ctx.stroke();

          // Clean poster typography integrated into the top & bottom of the frame
          ctx.fillStyle = "#f4e5cb";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `400 ${42 * sc}px "Bebas Neue", sans-serif`;
          ctx.fillText(motif === "camp-cover" ? "BEYOND THE HORIZON" : "HORIZON · OOH SERIES", w * 0.5, h * 0.105);

          ctx.fillStyle = "rgba(232, 196, 138, 0.78)";
          ctx.font = `500 ${11.5 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillText("ADVERTISING CAMPAIGNS · ARCHIVE VOL. 02", w * 0.5, h * 0.91);
        } else if (motif === "dig-cover" || motif.startsWith("dig")) {
          // Crisp Editorial Digital / Mobile Showcase Plate
          ctx.strokeStyle = "rgba(226, 206, 174, 0.24)";
          ctx.lineWidth = 1.5 * sc;
          ctx.strokeRect(22 * sc, 22 * sc, w - 44 * sc, h - 44 * sc);

          // Clean matte phone mockup centered with sharp screen UI
          const pw = w * 0.54, ph = h * 0.78;
          const px = (w - pw) * 0.5, py = h * 0.11;

          ctx.fillStyle = "rgba(0,0,0,0.48)";
          ctx.beginPath(); ctx.roundRect(px + 10 * sc, py + 14 * sc, pw, ph, 24 * sc); ctx.fill();

          const bezel = ctx.createLinearGradient(px, py, px + pw, py + ph);
          bezel.addColorStop(0, "#4a4642");
          bezel.addColorStop(0.5, "#1f1d1b");
          bezel.addColorStop(1, "#0d0c0b");
          ctx.fillStyle = bezel;
          ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 24 * sc); ctx.fill();

          const sx = px + 9 * sc, sy = py + 9 * sc, sw = pw - 18 * sc, sh = ph - 18 * sc;
          ctx.save();
          ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 17 * sc); ctx.clip();
          ctx.fillStyle = "#f2eadc";
          ctx.fillRect(sx, sy, sw, sh);

          // App top bar
          ctx.fillStyle = "#181310";
          ctx.fillRect(sx, sy, sw, sh * 0.13);
          ctx.fillStyle = "#ecd3a5";
          ctx.font = `700 ${14 * sc}px "Playfair Display", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("GRAPHIC.WORLD", sx + sw * 0.5, sy + sh * 0.068);

          // Featured editorial post block
          const postY = sy + sh * 0.17, postH = sh * 0.42;
          const pGrad = ctx.createLinearGradient(sx, postY, sx + sw, postY + postH);
          pGrad.addColorStop(0, motif === "dig-story" ? "#54221a" : "#243430");
          pGrad.addColorStop(1, "#141917");
          ctx.fillStyle = pGrad;
          ctx.fillRect(sx + 14 * sc, postY, sw - 28 * sc, postH);

          ctx.strokeStyle = "rgba(232, 198, 138, 0.72)";
          ctx.lineWidth = 1.6 * sc;
          ctx.strokeRect(sx + 24 * sc, postY + 10 * sc, sw - 48 * sc, postH - 20 * sc);

          ctx.fillStyle = "#e8c07d";
          ctx.beginPath(); ctx.arc(sx + sw * 0.5, postY + postH * 0.44, 28 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#f5ead6";
          ctx.font = `400 ${26 * sc}px "Bebas Neue", sans-serif`;
          ctx.fillText(motif === "dig-story" ? "STORY 9:16" : (motif === "dig-banner" ? "WEB HERO" : "FEEDLINE 03"), sx + sw * 0.5, postY + postH * 0.78);

          // Crisp 3x2 editorial grid below
          const gridCols = ["#241b17", "#c9b38f", "#57140e", "#3a4a45", "#a98c66", "#2a2623"];
          const gap = 8 * sc;
          const cellW = (sw - 28 * sc - gap * 2) / 3;
          const cellH = cellW * 1.06;
          const gridY = postY + postH + 14 * sc;
          for (let i = 0; i < 6; i++) {
            const gx = sx + 14 * sc + (i % 3) * (cellW + gap);
            const gy = gridY + Math.floor(i / 3) * (cellH + gap);
            ctx.fillStyle = gridCols[i];
            ctx.fillRect(gx, gy, cellW, cellH);
          }
          ctx.restore();
        } else if (motif === "erad") {
          // Crisp Embossed Architectural Monogram Plate
          ctx.fillStyle = "rgba(0,0,0,0.36)";
          ctx.fillRect(w * 0.14 + 8 * sc, h * 0.14 + 10 * sc, w * 0.72, h * 0.72);
          ctx.fillStyle = "#f2e8d6";
          ctx.fillRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
          ctx.strokeStyle = "#5c1610";
          ctx.lineWidth = 3 * sc;
          ctx.strokeRect(w * 0.19, h * 0.19, w * 0.62, h * 0.62);
          ctx.strokeStyle = "rgba(92, 22, 16, 0.35)";
          ctx.lineWidth = 1.2 * sc;
          ctx.strokeRect(w * 0.21, h * 0.21, w * 0.58, h * 0.58);

          ctx.fillStyle = "#3e0b08";
          ctx.font = `700 ${106 * sc}px "Playfair Display", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("ER", w * 0.5, h * 0.45);

          ctx.strokeStyle = "#7a2a1e";
          ctx.lineWidth = 1.8 * sc;
          ctx.beginPath(); ctx.moveTo(w * 0.34, h * 0.60); ctx.lineTo(w * 0.66, h * 0.60); ctx.stroke();

          ctx.font = `600 ${16 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "#7a2a1e";
          ctx.fillText("E R A D · ARCHITECTURAL", w * 0.5, h * 0.68);
        } else if (motif === "honarban") {
          ctx.strokeStyle = "rgba(222, 196, 169, 0.72)";
          ctx.lineWidth = 2.6 * sc;
          ctx.strokeRect(32 * sc, 32 * sc, w - 64 * sc, h - 64 * sc);
          ctx.fillStyle = "#dec4a9";
          ctx.beginPath(); ctx.arc(w * 0.5, h * 0.41, 86 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#1f261d";
          ctx.font = `700 ${74 * sc}px "Playfair Display", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("H.", w * 0.5, h * 0.42);
          ctx.fillStyle = "#f2e5d4";
          ctx.font = `400 ${36 * sc}px "Bebas Neue", sans-serif`;
          ctx.fillText("HONARBAN STUDIO", w * 0.5, h * 0.72);
          ctx.font = `500 ${11.5 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "rgba(222, 196, 169, 0.76)";
          ctx.fillText("CREATIVE PRODUCTION · ABAR TYPE", w * 0.5, h * 0.80);
        } else if (motif === "homa") {
          ctx.fillStyle = "#f2e8d6";
          ctx.fillRect(38 * sc, 46 * sc, w - 76 * sc, h - 92 * sc);
          ctx.strokeStyle = "rgba(102, 73, 45, 0.32)";
          ctx.lineWidth = 1.6 * sc;
          ctx.beginPath();
          ctx.moveTo(38 * sc, 46 * sc); ctx.lineTo(w * 0.5, h * 0.48); ctx.lineTo(w - 38 * sc, 46 * sc);
          ctx.stroke();

          const wax = ctx.createRadialGradient(w * 0.47, h * 0.46, 8 * sc, w * 0.5, h * 0.48, 76 * sc);
          wax.addColorStop(0, "#b8362a");
          wax.addColorStop(0.65, "#6e160f");
          wax.addColorStop(1, "#3b0a06");
          ctx.fillStyle = wax;
          ctx.beginPath(); ctx.arc(w * 0.5, h * 0.48, 74 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(244, 214, 158, 0.76)";
          ctx.lineWidth = 2.4 * sc;
          ctx.beginPath(); ctx.arc(w * 0.5, h * 0.48, 54 * sc, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#f5dba6";
          ctx.font = `italic 700 ${52 * sc}px "Playfair Display", serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("H", w * 0.5, h * 0.49);
          ctx.fillStyle = "#332214";
          ctx.font = `600 ${17 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillText("H O M A · HERITAGE", w * 0.5, h * 0.79);
        } else if (motif === "dubai") {
          const sun = ctx.createRadialGradient(w * 0.5, h * 0.48, 12 * sc, w * 0.5, h * 0.48, 145 * sc);
          sun.addColorStop(0, "rgba(255, 236, 192, 0.95)");
          sun.addColorStop(0.45, "rgba(228, 156, 78, 0.44)");
          sun.addColorStop(1, "rgba(228, 156, 78, 0)");
          ctx.fillStyle = sun;
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = "#14100d";
          ctx.beginPath();
          ctx.moveTo(w * 0.44, h * 0.13);
          ctx.lineTo(w * 0.46, h * 0.35);
          ctx.lineTo(w * 0.49, h * 0.53);
          ctx.lineTo(w * 0.52, h * 0.78);
          ctx.lineTo(w * 0.36, h * 0.78);
          ctx.lineTo(w * 0.39, h * 0.53);
          ctx.lineTo(w * 0.42, h * 0.35);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(w * 0.58, h * 0.34);
          ctx.quadraticCurveTo(w * 0.79, h * 0.53, w * 0.62, h * 0.78);
          ctx.lineTo(w * 0.56, h * 0.78);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#f5e2bc";
          ctx.font = `400 ${42 * sc}px "Bebas Neue", sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText("DUBAI TRIPS", w * 0.5, h * 0.89);
        } else if (motif === "camp-offers" || motif === "camp-route") {
          ctx.fillStyle = "#f3e9d6";
          ctx.fillRect(36 * sc, 36 * sc, w - 72 * sc, h - 72 * sc);
          ctx.fillStyle = motif === "camp-offers" ? "#8b2635" : "#35574e";
          ctx.fillRect(54 * sc, 54 * sc, w - 108 * sc, h * 0.46);
          ctx.strokeStyle = "rgba(244, 224, 192, 0.65)";
          ctx.lineWidth = 1.6 * sc;
          ctx.strokeRect(66 * sc, 66 * sc, w - 132 * sc, h * 0.46 - 24 * sc);
          ctx.fillStyle = "#f6ead6";
          ctx.font = `400 ${48 * sc}px "Bebas Neue", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(motif === "camp-offers" ? "SEASON OFFER" : "ROUTE SERIES", w * 0.5, h * 0.30);
          ctx.fillStyle = "#261c15";
          for (let i = 0; i < 4; i++) {
            ctx.fillRect(58 * sc, h * 0.62 + i * 24 * sc, (w - 116 * sc) * (i === 3 ? 0.52 : 0.94), 6 * sc);
          }
        } else {
          // Print & Graphic: Swiss Exhibition Poster / Folio Spread
          ctx.fillStyle = "rgba(0,0,0,0.38)";
          ctx.fillRect(46 * sc, 40 * sc, w - 84 * sc, h - 68 * sc);
          ctx.fillStyle = "#f2e9d8";
          ctx.fillRect(40 * sc, 32 * sc, w - 80 * sc, h - 64 * sc);

          ctx.fillStyle = "#22332e";
          ctx.fillRect(62 * sc, 54 * sc, w - 124 * sc, h * 0.49);
          ctx.fillStyle = "#c46336";
          ctx.beginPath(); ctx.arc(w * 0.5, h * 0.32, 66 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#e8d6b6";
          ctx.fillRect(w * 0.34, h * 0.38, w * 0.32, h * 0.12);

          ctx.fillStyle = "#8a2219";
          ctx.fillRect(62 * sc, h * 0.61, 74 * sc, 38 * sc);
          ctx.fillStyle = "#1e1712";
          ctx.font = `400 ${36 * sc}px "Bebas Neue", sans-serif`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(motif === "print-cover" ? "PRINT FOLIO 04" : "SWISS PRESS", 150 * sc, h * 0.65);

          ctx.fillStyle = "rgba(38, 30, 24, 0.58)";
          ctx.fillRect(62 * sc, h * 0.74, w - 124 * sc, 5 * sc);
          ctx.fillRect(62 * sc, h * 0.79, (w - 124 * sc) * 0.68, 5 * sc);
          ctx.font = `500 ${11 * sc}px "IBM Plex Mono", monospace`;
          ctx.fillStyle = "#5c4a38";
          ctx.fillText("350GSM COTTON · CMYK + SPOT INK", 62 * sc, h * 0.86);
        }
        ctx.restore();

        // Fine subtle photographic grain + clean vignette
        for (let i = 0; i < 1600; i++) {
          const v = rnd() > 0.5 ? 245 : 10;
          ctx.fillStyle = `rgba(${v},${v},${v},${rnd() * 0.05})`;
          ctx.fillRect(rnd() * w, rnd() * h, 1.4 * sc, 1.4 * sc);
        }
        const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.28, w * 0.5, h * 0.5, w * 0.78);
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, "rgba(8,4,2,0.34)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);
      }

      /* ==========================================================================
         PHASE 03 CONTROLLER: DOUBLE-SPREAD OPEN MANILA FOLDER ON LIVE 3D DESK
         ========================================================================== */
      function createOpenDossierViewer(onReturnToDrawer, onReturnToStudio) {
        const viewEl = document.getElementById("dossier-view");
        const sceneFocusEl = document.getElementById("dossier-scene-focus");
        const brandLabelEl = document.getElementById("dossier-brand-label");
        const stageEl = document.getElementById("dossier-stage");
        const tabsEl = document.getElementById("dossier-tabs");
        const movingTabsEl = document.getElementById("moving-dossier-tabs");
        const pageTabs = [];

        const spreadLeftEl = document.getElementById("spread-left");
        const spreadRightEl = document.getElementById("spread-right");
        const flipShadowEl = document.getElementById("spread-flip-shadow");
        const flipLeafEl = document.getElementById("spread-flip-leaf");
        const leafFrontEl = document.getElementById("spread-leaf-front");
        const leafBackEl = document.getElementById("spread-leaf-back");

        const cornerPrev = document.getElementById("corner-prev");
        const cornerNext = document.getElementById("corner-next");
        const btnBackDrawer = document.getElementById("dossier-back-drawer");
        const btnBackStudio = document.getElementById("dossier-back-studio");
        const btnPrev = document.getElementById("dossier-prev");
        const btnNext = document.getElementById("dossier-next");
        const pageCounterEl = document.getElementById("dossier-page-counter");
        const btnZoomOut = document.getElementById("dossier-zoom-out");
        const btnZoomIn = document.getElementById("dossier-zoom-in");
        const btnZoomReset = document.getElementById("dossier-zoom-reset");
        const zoomReadoutEl = document.getElementById("dossier-zoom-readout");

        const spreadStageEl = document.querySelector(".spread-stage");
        const MIN_ZOOM = 1.0;
        const MAX_ZOOM = 3.4;
        const pose = { zoom: 1, panX: 0, panY: 0 };

        let currentFolderId = "folder-01";
        let currentSpreadIdx = 0;
        let pageTurn = null;
        let queuedSpreadIdx = null;
        const PAGE_TURN_SECONDS = 0.62;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        let targetZoom = 1.0;
        let targetPanX = 0;
        let targetPanY = 0;
        let curZoom = 1.0;
        let curPanX = 0;
        let curPanY = 0;

        const activePointers = new Map();
        let isPanning = false;
        let didDragPan = false;
        let panStartX = 0, panStartY = 0;
        let panOriginX = 0, panOriginY = 0;
        let swipeStartX = 0, swipeStartY = 0, swipeCandidate = false;
        let pinchStartDist = 0, pinchStartZoom = 1;

        function clampPanValues(z, px, py) {
          // Keep camera strictly within the 1x Studio desk boundaries so zooming/panning never shows black void
          const maxPanX = Math.max(0, window.innerWidth * 0.5 * (z - 1));
          const maxPanY = Math.max(0, window.innerHeight * 0.5 * (z - 1));
          return {
            x: clamp(px, -maxPanX, maxPanX),
            y: clamp(py, -maxPanY, maxPanY)
          };
        }

        function updateZoomControls() {
          stageEl.classList.toggle("can-pan", targetZoom > 1.02);
          zoomReadoutEl.textContent = `${Math.round(targetZoom * 100)}%`;
        }

        function setZoomAtPoint(nextZoomVal, clientX, clientY, immediate = false) {
          const clampedZ = clamp(nextZoomVal, MIN_ZOOM, MAX_ZOOM);
          if (Math.abs(clampedZ - targetZoom) < 0.0005) return;

          const cx = window.innerWidth * 0.5;
          const cy = window.innerHeight * 0.5;
          const relX = clientX - cx - targetPanX;
          const relY = clientY - cy - targetPanY;
          const ratio = clampedZ / targetZoom;

          let nextPx = targetPanX - relX * (ratio - 1);
          let nextPy = targetPanY - relY * (ratio - 1);

          if (clampedZ <= 1.01) {
            nextPx = 0;
            nextPy = 0;
          }

          const clamped = clampPanValues(clampedZ, nextPx, nextPy);
          targetZoom = clampedZ;
          targetPanX = clamped.x;
          targetPanY = clamped.y;

          if (immediate) {
            curZoom = targetZoom;
            curPanX = targetPanX;
            curPanY = targetPanY;
          }
          updateZoomControls();
        }

        function resetZoom(immediate = false) {
          targetZoom = 1.0;
          targetPanX = 0;
          targetPanY = 0;
          if (immediate) {
            curZoom = 1.0;
            curPanX = 0;
            curPanY = 0;
          }
          updateZoomControls();
        }

        const MINI_CLIP_SVG = `
          <svg class="mini-clip-svg" viewBox="0 0 20 44" fill="none" aria-hidden="true">
            <path d="M5 10 V33 C5 38 15 38 15 33 V8 C15 3 6 3 6 8 V29 C6 32.5 13 32.5 13 29 V12"
              stroke="#7e848d" stroke-width="2.1" stroke-linecap="round" />
            <path d="M5.6 10 V33 C5.6 37 14.2 37 14.2 33 V8"
              stroke="rgba(255,255,255,0.68)" stroke-width="0.7" stroke-linecap="round" />
          </svg>
        `;

        const HORIZ_CLIP_SVG = `
          <svg class="horiz-clip-svg" viewBox="0 0 54 22" fill="none" aria-hidden="true">
            <path d="M12 6 H42 C48 6 48 16 42 16 H9 C4 16 4 7 9 7 H36 C40 7 40 13.5 36 13.5 H16"
              stroke="#8c9096" stroke-width="2.2" stroke-linecap="round" />
            <path d="M12 6.8 H42 C47 6.8 47 15.2 42 15.2"
              stroke="rgba(255,255,255,0.62)" stroke-width="0.8" stroke-linecap="round" />
          </svg>
        `;

        const BULLDOG_CLIP_SVG = `
          <svg class="bulldog-clip-svg" viewBox="0 0 72 56" fill="none" aria-hidden="true">
            <path d="M26 24 C23 9 30 3 36 3 C42 3 49 9 46 24" stroke="#b5bac2" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <path d="M27 24 C25 11 31 6 36 6 C41 6 47 11 45 24" stroke="#eef1f5" stroke-width="1.1" stroke-linecap="round" fill="none"/>
            <rect x="8" y="23" width="56" height="22" rx="3" fill="#cfd4dc" stroke="#6f7580" stroke-width="1.4"/>
            <rect x="10" y="25" width="52" height="5" rx="1.5" fill="rgba(255,255,255,0.65)"/>
            <rect x="8" y="38" width="56" height="5" rx="1.5" fill="#7d8490"/>
          </svg>
        `;

        const TOP_BINDER_SVG = `
          <svg class="right-binder-clip" viewBox="0 0 80 88" fill="none" aria-hidden="true">
            <path d="M28 36 C20 14, 24 4, 40 4 C56 4, 60 14, 52 36" stroke="#c8c4bc" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M32 38 C26 18, 30 9, 40 9 C50 9, 54 18, 48 38" stroke="#858078" stroke-width="2" stroke-linecap="round"/>
            <path d="M12 38 L68 38 L72 78 C72 81, 69 83, 66 83 L14 83 C11 83, 8 81, 8 78 Z" fill="#181615"/>
            <rect x="11" y="38" width="58" height="7" rx="2" fill="#3a3734"/>
            <rect x="12" y="72" width="56" height="5" rx="2" fill="rgba(255,255,255,0.14)"/>
            <circle cx="28" cy="40" r="4.5" fill="#181614" stroke="#625d56" stroke-width="1.4"/>
            <circle cx="52" cy="40" r="4.5" fill="#181614" stroke="#625d56" stroke-width="1.4"/>
          </svg>
        `;

        const PAPERCLIP_SVG = `
          <svg class="sticky-clip-svg" viewBox="0 0 28 64" fill="none" aria-hidden="true">
            <path d="M10 18 L10 46 C10 52, 18 52, 18 46 L18 12 C18 4, 6 4, 6 13 L6 48 C6 58, 22 58, 22 48 L22 22" stroke="#b9b4ac" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M10 18 L10 46 C10 52, 18 52, 18 46 L18 12 C18 4, 6 4, 6 13 L6 48 C6 58, 22 58, 22 48 L22 22" stroke="#6f6a64" stroke-width="0.9" stroke-linecap="round"/>
          </svg>
        `;

        function buildLeftPageHTML(folderData, spreadIdx) {
          const sp = folderData.spreads[spreadIdx];
          if (!sp) return "";

          if (sp.spreadStyle === "pack42") return `
            <div class="sheet-slot"><div class="paper-sheet pk42-book"><div class="pk42-book-top"><span>IDENTITY ARCHIVE / 05</span><span>2024</span></div><div class="pk42-book-label">STRUCTURE / FUNCTION</div><h2>Built to<br>carry<span>.</span></h2><p>A geometric identity for paper goods, bags and everyday packaging.</p><div class="pk42-book-art" data-open-exhibition="true"><img src="${sp.brandLogo}" alt="Pakat Shop original symbol"><span>01 — ORIGINAL MARK</span></div><div class="pk42-book-meta"><span>PROJECT / PACKAGING</span><span>DESIGN / 2024</span><span>BRAND NAME / PAKAT SHOP</span><span>STATUS / ARTWORK</span></div><button class="pk42-book-open" data-open-exhibition="true" type="button">OPEN EXHIBITION <span>↗</span></button></div></div>`;
          // --- BESPOKE STYLE A (HOMA SHOES): ATELIER CRAFT, PINKED FABRIC SWATCH & HANG-TAG (Ref 3) ---
          if (sp.spreadStyle === "atelier") {
            return `
              <div class="sheet-slot">
                <div class="under-sheet sage-folder" aria-hidden="true"></div>
                <div class="paper-sheet has-punches atelier-sheet">
                  <div class="sheet-punch-rail" aria-hidden="true">
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                  </div>

                  <div class="top-ring-holes" aria-hidden="true">
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                    <span class="top-ring-hole"></span>
                  </div>

                  <div class="atelier-title-lockup">
                    <span class="atelier-script">Homa</span>
                    <span class="atelier-block">SHOES</span>
                  </div>

                  <div class="fabric-swatch-cluster" title="Crimson Oxblood &amp; Olive-Sage Textile Palette">
                    <div class="pinked-fabric back"></div>
                    <div class="pinked-fabric front"></div>
                    ${HORIZ_CLIP_SVG}
                    <div class="fabric-code-row">
                      <span class="fabric-code-pill olive"><span class="fabric-code-dot"></span>#6B6D5B</span>
                      <span class="fabric-code-pill crimson"><span class="fabric-code-dot"></span>#4C1111</span>
                    </div>
                  </div>

                  <div class="atelier-note-col">
                    <h3>Identity &amp;<br/>packaging.</h3>
                    <p>A visual identity for artisanal footwear, expressed through packaging, business cards and product tags.</p>
                    <div class="atelier-note-meta"><span>ORIGINAL · 2022</span><span>REDESIGN · 2024</span><span>TYPEFACE · KALAMEH</span></div>
                  </div>

                  <div class="atelier-taped-photo" data-open-exhibition="true" title="Click to open full Homa Shoes exhibition">
                    <div class="scotch-tape" style="top:-9px;left:-14px;transform:rotate(-26deg);"></div>
                    <div class="scotch-tape" style="top:-9px;right:-14px;transform:rotate(24deg);"></div>
                    <img src="${BRAND_ASSETS.homa_packaging}" alt="Homa Shoes Packaging Suite" />
                  </div>

                  <button type="button" class="atelier-pass-btn" data-open-exhibition="true" title="Open Full Homa Shoes Exhibition (05 Plates)">
                    <span class="atelier-pass-left">
                      <small>ATELIER LOOKBOOK · ALL ${String(sp.gallery.length).padStart(2,"0")} PLATES</small>
                      <strong>OPEN HOMA EXHIBITION</strong>
                    </span>
                    <span class="atelier-pass-right">EXPLORE ↗</span>
                  </button>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE B (ARAD HOLDING): CASE FILE #002 OBSERVATION SHEET (Ref 1) ---
          if (sp.spreadStyle === "casefile") {
            return `
              <div class="sheet-slot">
                <div class="under-sheet kraft" aria-hidden="true"></div>
                ${TOP_BINDER_SVG}
                <div class="paper-sheet has-punches casefile-sheet">
                  <div class="sheet-punch-rail" aria-hidden="true">
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                  </div>

                  <div class="cf-top-row">
                    <div class="cf-sticky-note">
                      ${PAPERCLIP_SVG}
                      <p>From Name to Home —<br/>shelter, proportion<br/>&amp; slate stone.</p>
                    </div>

                    <div class="cf-polaroid" data-open-exhibition="true" title="Click to open full Arad Holding exhibition">
                      <div class="masking-tape" style="top:-10px;right:-14px;width:68px;height:20px;"></div>
                      <img src="${BRAND_ASSETS.arad_sign}" alt="Arad Holding Illuminated Sign" />
                    </div>
                  </div>

                  <div class="cf-file-code">
                    <h2>FILE #002</h2>
                    <span>ARAD HOLDING · 2025</span>
                  </div>

                  <div class="cf-body">
                    <p><strong>OBSERVATION:</strong> THE ARAD EMBLEM FUSES THE PERSIAN LETTER «آ» AND AN ARCHITECTURAL PITCHED ROOF DIRECTLY INTO THE 'RD' WORDMARK — EXPRESSING SHELTER, STRUCTURE, AND CONTEMPORARY LIVING.</p>
                    <p><strong>VISUAL PILLARS:</strong></p>
                    <div class="cf-indented">
                      <span>ARCHITECTURAL GEOMETRY.</span>
                      <span>SLATE STEEL &amp; LIMESTONE PALETTE.</span>
                      <span>GOOD TIMES DISPLAY TYPOGRAPHY.</span>
                      <span>MULTI-PROJECT INVESTMENT CATALOGS.</span>
                    </div>
                    <p><strong>DESIGNER'S NOTE:</strong> BUILT FOR COMMERCIAL PERMANENCE ACROSS EMBOSSED CORPORATE FOLDERS, ILLUMINATED FACADE SIGNAGE, AND REAL ESTATE PORTFOLIOS.</p>
                  </div>

                  <div class="cf-hand-closing">
                    From name to home — where architecture meets brand identity.
                  </div>

                  <button type="button" class="cf-pass-btn" data-open-exhibition="true" title="Open Full Arad Holding Exhibition (11 Plates)">
                    <span class="cf-pass-left">
                      <small>CASE DOSSIER · ALL ${String(sp.gallery.length).padStart(2,"0")} PLATES</small>
                      <strong>OPEN ARAD EXHIBITION</strong>
                    </span>
                    <span class="cf-pass-right">INSPECT ↗</span>
                  </button>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE C (HONARBAN STUDIO): "THE MOODBOARD" 3x2 CLIPPED POLAROIDS (Ref 2) ---
          if (sp.spreadStyle === "moodboard") {
            const miniItems = [
              { src: BRAND_ASSETS.honarban_poster,   lbl: "01 Poster",      idx: 0 },
              { src: BRAND_ASSETS.honarban_flatlay,  lbl: "02 Flatlay",     idx: 1 },
              { src: BRAND_ASSETS.honarban_devices,  lbl: "03 Digital",     idx: 2 },
              { src: "assets/ba6a12ef6e.webp",           lbl: "04 Outdoor",     idx: 3 },
              { src: "assets/045d9146a9.webp",        lbl: "05 Stationery",  idx: 4 },
              { src: "assets/b12867c3e8.webp",             lbl: "06 Cards",       idx: 5 }
            ];

            const gridHtml = miniItems.map((it) => `
              <div class="mb-mini-pol" data-open-exhibition="true" title="Open Full Honarban Exhibition (${it.lbl})">
                ${MINI_CLIP_SVG}
                <div class="mb-pic"><img src="${it.src}" alt="${it.lbl}" /></div>
                <span class="mb-lbl">${it.lbl}</span>
              </div>
            `).join("");

            return `
              <div class="sheet-slot">
                <div class="under-sheet torn-ruled" aria-hidden="true"></div>
                <div class="paper-sheet moodboard-sheet">
                  <div class="mb-header-row">
                    <div class="mb-title-col">
                      <span class="mb-code">003_CREATIVE</span>
                      <h2 class="mb-heading">THE<br/>MOODBOARD</h2>
                    </div>

                    <div class="mb-torn-note">
                      ${BULLDOG_CLIP_SVG}
                      <p>Where creativity meets momentum — bold cobalt, fluid rhythm, and completely our own.</p>
                    </div>
                  </div>

                  <div class="mb-polaroid-grid">${gridHtml}</div>

                  <button type="button" class="mb-gallery-pass-btn" data-open-exhibition="true" title="Open Full Honarban Studio Exhibition (07 Plates)">
                    <span class="mb-pass-left">
                      <small>HONARBAN STUDIO · ALL ${String(sp.gallery.length).padStart(2,"0")} PLATES</small>
                      <strong>OPEN HONARBAN EXHIBITION</strong>
                    </span>
                    <span class="mb-pass-right">ENTER ↗</span>
                  </button>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE D (DUBAI TRIPS): EXECUTIVE TRAVEL PASSPORT & BOARDING FOLIO ---
          if (sp.spreadStyle === "passport") {
            return `
              <div class="sheet-slot">
                <div class="under-sheet navy-folio" aria-hidden="true"></div>
                <div class="paper-sheet passport-sheet">
                  <div class="pp-navy-banner">
                    <div class="pp-banner-left">
                      <span class="pp-route">DXB · EMIRATES GATEWAY · FILE #004</span>
                      <h2 class="pp-banner-title">DUBAI TRIPS</h2>
                    </div>
                    <div class="pp-emblem-box">
                      <img src="${BRAND_ASSETS.dubai_logo}" alt="Dubai Trips Emblem" />
                    </div>
                  </div>

                  <div class="pp-manifest">
                    <div class="pp-mcell">
                      <small>WORDMARK</small>
                      <strong>DUBAI</strong>
                    </div>
                    <div class="pp-mcell">
                      <small>ICON 01</small>
                      <strong>BURJ KHALIFA</strong>
                    </div>
                    <div class="pp-mcell">
                      <small>ICON 02</small>
                      <strong>BURJ AL ARAB</strong>
                    </div>
                  </div>

                  <div class="pp-copy">
                    <p>A landmark travel identity fusing the architectural silhouettes of Burj Khalifa and Burj Al Arab directly into the vertical letterforms of 'DUBAI'.</p>
                    <p>Anchored in maritime navy, sky blue gradients, and antique gold foil — spanning executive leather visa folders, brochures, web portals, and urban street banners.</p>
                    <p style="font-size:9px;color:#4f6485;letter-spacing:0.12em;text-transform:uppercase;">TYPEFACES: BEBAS NEUE &amp; INTER · YEAR: 2025</p>
                  </div>

                  <div class="pp-color-bar" title="#0E2244 · #3C6CB5 · #C89B54 · #8EB8D9">
                    <span style="background:#0E2244"></span>
                    <span style="background:#3C6CB5"></span>
                    <span style="background:#C89B54"></span>
                    <span style="background:#8EB8D9"></span>
                  </div>

                  <button type="button" class="boarding-stub-btn" data-open-exhibition="true" title="Open Full Dubai Trips Exhibition (07 Plates)">
                    <span class="stub-left">
                      <small>BOARDING PASS · ALL ${String(sp.gallery.length).padStart(2,"0")} PLATES</small>
                      <strong>OPEN DUBAI EXHIBITION</strong>
                    </span>
                    <span class="stub-right">BOARD ↗</span>
                  </button>
                </div>
              </div>
            `;
          }

          const metaHtml = (sp.meta || []).map(([k, v]) => `
            <div class="meta-cell">
              <span class="mk">${k}:</span>
              <span class="mv">${v}</span>
            </div>
          `).join("");

          if (sp.type === "cover") {
            const notesHtml = (sp.notes || []).map((n) => `<p>${n}</p>`).join("");
            const dirHtml = folderData.spreads.slice(1).map((item, idx) => {
              const target = idx + 1;
              return `
                <button type="button" class="cover-dir-btn" data-jump-spread="${target}">
                  <span class="num">0${target + 1}</span>
                  <span class="name">${item.heading}</span>
                  <span class="sub">${item.tabLabel.replace(/^\d+\s*/, "")}</span>
                  <span class="arr">→</span>
                </button>
              `;
            }).join("");

            return `
              <div class="sheet-slot">
                <div class="under-sheet kraft" aria-hidden="true"></div>
                <div class="paper-sheet has-punches">
                  <div class="sheet-punch-rail" aria-hidden="true">
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                    <span class="sheet-hole"></span>
                    <span class="sheet-hole oval"></span>
                  </div>

                  <div class="report-stamp">${folderData.stamp}</div>

                  <div class="report-header">
                    <div class="report-crest-group">
                      <div class="report-crest"><svg viewBox='0 0 24 24' width='16' height='16' fill='none' aria-hidden='true' style='display:inline-block;vertical-align:middle'><path d='M18.6 2.8a2.1 2.1 0 0 1 2.9 2.9L11.6 15.6l-3.2-3.2L18.6 2.8Z' fill='#b8212f'/><path d='M10.1 14.1l-1.7-1.7' stroke='#f6e8d4' stroke-width='1.4' stroke-linecap='round'/><path d='M8.4 12.4c-2.2.3-3.6 1.8-4 4.1-.2 1.2-.9 2.1-1.7 2.8 1.9.8 4.5.8 6.4-.5 1.5-1 2.3-2.4 2.5-3.4l-3.2-3Z' fill='#e03a47'/></svg></div>
                      <div class="report-org">
                        <strong>Hannibal Archive</strong>
                        <small>Studio Condition &amp; Index Report</small>
                      </div>
                    </div>
                    <div class="report-ref">${sp.refCode}</div>
                  </div>

                  <div class="report-title-block">
                    <div class="report-kicker">${sp.kicker}</div>
                    <h2 class="report-title">${sp.heading}</h2>
                  </div>

                  <div class="report-meta-table">${metaHtml}</div>

                  <div class="report-copy cover-stagger">${notesHtml}</div>

                  <div class="cover-directory">
                    <div class="cover-dir-label">Inside This Dossier</div>
                    ${dirHtml}
                  </div>
                </div>
              </div>
            `;
          }

          // Project Left Page: Archival Report & Brief
          const parasHtml = (sp.paragraphs || []).map((p) => `<p>${p}</p>`).join("");
          const swatchesHtml = (sp.swatches || []).map((hex) => `
            <span class="swatch-chip">
              <span class="swatch-dot" style="background:${hex}"></span>
              <span class="swatch-hex">${hex}</span>
            </span>
          `).join("");

          return `
            <div class="sheet-slot">
              <div class="under-sheet kraft" aria-hidden="true"></div>
              <div class="paper-sheet has-punches">
                <div class="sheet-punch-rail" aria-hidden="true">
                  <span class="sheet-hole"></span>
                  <span class="sheet-hole oval"></span>
                  <span class="sheet-hole"></span>
                  <span class="sheet-hole oval"></span>
                  <span class="sheet-hole"></span>
                  <span class="sheet-hole oval"></span>
                  <span class="sheet-hole"></span>
                  <span class="sheet-hole oval"></span>
                </div>

                <div class="report-header">
                  <div class="report-crest-group">
                    ${sp.brandLogo
                      ? `<div class="report-brand-logo ${sp.brandLogoContain ? "contain" : ""}"><img src="${sp.brandLogo}" alt="${sp.heading} mark" /></div>`
                      : `<div class="report-crest"><svg viewBox='0 0 24 24' width='16' height='16' fill='none' aria-hidden='true' style='display:inline-block;vertical-align:middle'><path d='M18.6 2.8a2.1 2.1 0 0 1 2.9 2.9L11.6 15.6l-3.2-3.2L18.6 2.8Z' fill='#b8212f'/><path d='M10.1 14.1l-1.7-1.7' stroke='#f6e8d4' stroke-width='1.4' stroke-linecap='round'/><path d='M8.4 12.4c-2.2.3-3.6 1.8-4 4.1-.2 1.2-.9 2.1-1.7 2.8 1.9.8 4.5.8 6.4-.5 1.5-1 2.3-2.4 2.5-3.4l-3.2-3Z' fill='#e03a47'/></svg></div>`}
                    <div class="report-org">
                      <strong>${folderData.title}</strong>
                      <small>Archival Project Sheet · 0${spreadIdx + 1}</small>
                    </div>
                  </div>
                  <div class="report-ref">${sp.refCode}</div>
                </div>

                <div class="report-title-block">
                  <div class="report-kicker">${sp.kicker}</div>
                  <h2 class="report-title">${sp.heading}</h2>
                </div>

                <div class="report-meta-table">${metaHtml}</div>

                <div class="report-copy ${sp.gallery ? "brand-narrative" : ""}">${parasHtml}</div>

                ${sp.gallery && sp.gallery.length
                  ? `<button type="button" class="exhibition-pass-btn" style="margin-top:auto;" data-open-exhibition="true" title="Open full exhibition window">
                      <span class="pass-fan" aria-hidden="true">
                        ${sp.gallery.slice(0, 3).map((g, gi) => `<span class="pass-fan-card f${gi + 1}"><img src="${g.src}" alt="" /></span>`).join("")}
                      </span>
                      <span class="pass-copy">
                        <span class="pass-kicker">Curated Exhibition Window</span>
                        <span class="pass-title">Open ${sp.shortName ? sp.shortName.replace(/^\d+\s*/, "") : sp.heading} Exhibition</span>
                        <span class="pass-sub">${String(sp.gallery.length).padStart(2, "0")} Original Works · Interactive Showcase</span>
                      </span>
                      <span class="pass-arrow" aria-hidden="true">↗</span>
                    </button>`
                  : ""}

                ${swatchesHtml
                  ? `<div class="report-footer"><div class="swatch-row">${swatchesHtml}</div><div class="report-signoff">${sp.signoff || ""}</div></div>`
                  : `<div class="report-footer" style="margin-top:12px;justify-content:flex-end;"><div class="report-signoff">${sp.signoff || ""}</div></div>`}
              </div>
            </div>
          `;
        }

        function buildRightPageHTML(folderData, spreadIdx) {
          const sp = folderData.spreads[spreadIdx];
          if (!sp) return "";

          if (sp.spreadStyle === "pack42") return `
            <div class="sheet-slot"><div class="paper-sheet pk42-book pk42-book-right"><div class="pk42-book-top"><span>FORM STUDY / 01</span><span>BI—05</span></div><div class="pk42-book-grid pk44-book-photo" data-open-exhibition="true"><img src="${BRAND_ASSETS.pack44_bag}" alt="Pakat Shop ivory carrier mockup"><span>FIG. 04.1 / SUPPLIED MOCKUP</span></div><h3>One mark.<br>Many surfaces.</h3><div class="pk42-book-list"><span>01 / Shopping bag</span><span>02 / Envelope</span><span>03 / Gift bag</span><span>04 / Business set</span></div><p>Application studies for Pakat Shop across everyday paper and carry formats.</p><div class="pk42-book-top pk42-book-bottom"><span>MONOCHROME SERIES</span><span>2024 / 05</span></div></div></div>`;
          // --- BESPOKE STYLE A RIGHT (HOMA SHOES): GUIDELINES BOARD + SILK TAG + CARDS ---
          if (sp.spreadStyle === "atelier") {
            const swatchesHtml = (sp.swatches || []).map((hex) => `
              <span class="swatch-dot" style="width:18px;height:18px;background:${hex}" title="${hex}"></span>
            `).join("");

            return `
              <div class="sheet-slot">
                <div class="under-sheet sage-folder" aria-hidden="true"></div>
                ${TOP_BINDER_SVG}
                <div class="paper-sheet visual-board-sheet">
                  <div class="atelier-r-head">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div class="report-brand-logo" style="width:30px;height:30px;"><img src="${BRAND_ASSETS.homa_logo}" alt="Homa mark" /></div>
                      <span style="font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#3d1a16;">Brand Manual &amp; Textile Proofs</span>
                    </div>
                    <span style="font-family:var(--font-mono);font-size:8.5px;letter-spacing:0.12em;color:#6a523c;">PLATE 01—06</span>
                  </div>

                  <div class="atelier-r-stage hm-folder-stage">
                    <div class="hm-folder-image-spread">
                      <div class="atelier-guide-card hm-folder-overview" data-open-exhibition="true" title="Open Homa Shoes Exhibition">
                        <div class="scotch-tape" style="top:-9px;left:40%;transform:rotate(-2deg);"></div>
                        <img src="${BRAND_ASSETS.homa_folder_moodboard}" alt="Homa Shoes brand overview board" />
                      </div>
                      <div class="hm-folder-pair">
                        <div class="atelier-silk-card hm-folder-detail hm-folder-detail-top" data-open-exhibition="true" title="Open Homa Shoes Exhibition">
                          <img src="${BRAND_ASSETS.homa_folder_pair_left}" alt="Homa Shoes packaging set" />
                        </div>
                        <div class="atelier-cards-shot hm-folder-detail hm-folder-detail-bottom" data-open-exhibition="true" title="Open Homa Shoes Exhibition">
                          ${MINI_CLIP_SVG}
                          <img src="${BRAND_ASSETS.homa_folder_pair_right}" alt="Homa Shoes packaging details" />
                        </div>
                      </div>
                    </div>
                    <div class="hm-folder-summary">
                      <strong>Identity in every detail.</strong>
                      <p>From the visual identity to packaging, tags and printed materials — one cohesive design language.</p>
                    </div>
                  </div>

                  <div class="atelier-r-footer">
                    <div style="display:flex;align-items:center;gap:6px;">${swatchesHtml}</div>
                    <span style="font-family:var(--font-mono);font-size:8.5px;letter-spacing:0.16em;text-transform:uppercase;color:#6a523c;">ATELIER ARCHIVE · BI-01</span>
                  </div>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE B RIGHT (ARAD HOLDING): ARCHITECTURAL BLUEPRINT GRID ---
          if (sp.spreadStyle === "casefile") {
            const swatchesHtml = (sp.swatches || []).map((hex) => `
              <span class="swatch-dot" style="width:18px;height:18px;background:${hex}" title="${hex}"></span>
            `).join("");

            return `
              <div class="sheet-slot">
                <div class="under-sheet kraft" aria-hidden="true"></div>
                <div class="paper-sheet blueprint-sheet">
                  <div class="bp-head">
                    <span>ARCHITECTURAL PROOF SHEET · BI-02</span>
                    <span>SCALE 1:1 · SLATE / SAND</span>
                  </div>

                  <div class="bp-hero-frame" data-open-exhibition="true" title="Click to open full Arad Holding Exhibition">
                    <span class="bp-crop-mark tl">+</span>
                    <span class="bp-crop-mark tr">+</span>
                    <div class="scotch-tape" style="top:-9px;left:42%;transform:rotate(1deg);"></div>
                    <img src="${BRAND_ASSETS.arad_stationery}" alt="Arad Holding Corporate Stationery" />
                    <div class="teaser-cap" style="font-size:16px;bottom:4px;">
                      <span>Embossed Slate Stationery Suite</span>
                      <small>FIG 01</small>
                    </div>
                  </div>

                  <div class="bp-lower-row">
                    <div class="bp-catalog-card" data-open-exhibition="true" title="Click to open full Arad Holding Exhibition">
                      ${MINI_CLIP_SVG}
                      <img src="${BRAND_ASSETS.arad_catalog}" alt="Arad Real Estate Catalog" />
                      <div class="teaser-cap" style="font-size:15px;bottom:4px;"><span>Portfolio Catalog</span><small>PRINT</small></div>
                    </div>

                    <div class="bp-pantone-card" data-open-exhibition="true" title="Click to open full Arad Holding Exhibition">
                      <div class="masking-tape" style="top:-9px;right:-12px;width:60px;height:18px;"></div>
                      <img src="${BRAND_ASSETS.arad_pantone}" alt="Arad Brand Pantone Fan" />
                      <div class="teaser-cap" style="font-size:15px;bottom:4px;"><span>Pantone Fan</span><small>PALETTE</small></div>
                    </div>
                  </div>

                  <div class="bp-footer-bar">
                    <div style="display:flex;align-items:center;gap:6px;">${swatchesHtml}</div>
                    <span style="font-family:var(--font-mono);font-size:8.5px;letter-spacing:0.16em;text-transform:uppercase;color:#465a64;">ARCHITECTURAL PROOF · BI-02</span>
                  </div>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE C RIGHT (HONARBAN STUDIO): COBALT EXHIBITION POSTER WALL ---
          if (sp.spreadStyle === "moodboard") {
            return `
              <div class="sheet-slot">
                <div class="under-sheet graph" aria-hidden="true"></div>
                <div class="paper-sheet cobalt-gallery-sheet">
                  <div class="cb-stage">
                    <div class="cb-poster-mount" data-open-exhibition="true" title="Click to open full Honarban Exhibition">
                      <div class="scotch-tape" style="top:-9px;left:36%;transform:rotate(-2deg);"></div>
                      <img src="${BRAND_ASSETS.honarban_poster}" alt="Where Creativity Meets Momentum Poster" />
                    </div>

                    <div class="cb-side-col">
                      <div class="cb-logo-card" data-open-exhibition="true" title="Honarban Persian Logotype">
                        <img src="${BRAND_ASSETS.honarban_logo}" alt="Honarban Logotype" />
                      </div>

                      <div class="cb-token-card">
                        <div class="cb-token-row">
                          <span class="cb-dot" style="background:#2B34B0"></span>
                          <span>#2B34B0 · COBALT</span>
                        </div>
                        <div class="cb-token-row">
                          <span class="cb-dot" style="background:#C0C0DC"></span>
                          <span>#C0C0DC · LAVENDER</span>
                        </div>
                        <div class="cb-token-row">
                          <span class="cb-dot" style="background:#191B3A"></span>
                          <span>#191B3A · INK</span>
                        </div>
                      </div>

                      <p class="cb-story">Electric cobalt &amp; organic momentum patterns built for a creative content agency.</p>

                      <div style="margin-top:auto;padding-top:10px;border-top:1px dashed rgba(43,52,176,0.28);font-family:var(--font-mono);font-size:8.5px;letter-spacing:0.14em;text-transform:uppercase;color:#2b34b0;">
                        STUDIO PROOF · BI-03
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }

          // --- BESPOKE STYLE D RIGHT (DUBAI TRIPS): PANORAMIC SKYLINE + FOIL SUITE + STAMP ---
          if (sp.spreadStyle === "passport") {
            return `
              <div class="sheet-slot">
                <div class="under-sheet navy-folio" aria-hidden="true"></div>
                <div class="paper-sheet passport-sheet">
                  <div class="pp-pano-frame" data-open-exhibition="true" title="Click to open full Dubai Trips Exhibition">
                    <img src="${BRAND_ASSETS.dubai_skyline_display}" alt="Dubai Skyline Emblem Key Visual" />
                    <span class="pp-pano-tag">KEY VISUAL · SKYLINE EMBLEM</span>
                  </div>

                  <div class="pp-lower-stage">
                    <div class="pp-suite-card" data-open-exhibition="true" title="Click to open full Dubai Trips Exhibition">
                      <div class="masking-tape" style="top:-9px;right:-12px;width:62px;height:18px;"></div>
                      <img src="${BRAND_ASSETS.dubai_stationery}" alt="Dubai Navy and Gold Stationery" />
                      <div class="teaser-cap" style="font-size:15px;bottom:4px;"><span>Navy &amp; Gold Suite</span><small>FOIL</small></div>
                    </div>

                    <div class="pp-banner-card" data-open-exhibition="true" title="Click to open full Dubai Trips Exhibition">
                      ${MINI_CLIP_SVG}
                      <img src="${BRAND_ASSETS.dubai_banner}" alt="Dubai Visa Street Banner" />
                      <div class="teaser-cap" style="font-size:15px;bottom:4px;"><span>Visa Banner</span><small>OOH</small></div>
                    </div>

                    <div class="pp-passport-stamp" aria-hidden="true">
                      <small>IMMIGRATION · DXB</small>
                      <strong>DUBAI TRIPS</strong>
                      <small>APPROVED · 2025</small>
                    </div>


                  </div>
                </div>
              </div>
            `;
          }

          // CREATIVE EDITORIAL TEASER COMPOSITION (Airy Hero + Tactile Accent + 35mm Contact-Strip Trigger)
          if (sp.teaser) {
            const { hero, accent, stripThumbs } = sp.teaser;
            const totalPlates = (sp.gallery && sp.gallery.length) ? sp.gallery.length : 5;
            const extraCount = Math.max(1, totalPlates - 2);
            const heroOri = hero.orientation === "landscape" ? "is-landscape" : (hero.orientation === "tall" ? "is-tall" : "");
            const accOri = accent.orientation === "landscape" ? "is-landscape" : "";

            const thumbsHtml = (stripThumbs || []).slice(0, 3).map((src) => `
              <span class="strip-thumb"><img src="${src}" alt="" /></span>
            `).join("");

            return `
              <div class="sheet-slot">
                <div class="under-sheet graph" aria-hidden="true"></div>
                <div class="under-sheet kraft" aria-hidden="true"></div>
                ${TOP_BINDER_SVG}
                <div class="paper-sheet visual-board-sheet">
                  <div class="teaser-stage">
                    <div class="teaser-hero ${heroOri}" data-open-exhibition="true" title="Open ${sp.heading} Full Exhibition">
                      <div class="masking-tape" aria-hidden="true"></div>
                      <div class="teaser-media">
                        <img src="${hero.src}" alt="${hero.caption}" />
                        <span class="teaser-hover-pill">Open Full Case ↗</span>
                      </div>
                      <div class="teaser-cap">
                        <span>${hero.caption}</span>
                        <small>${hero.tag}</small>
                      </div>
                    </div>

                    <div class="teaser-accent ${accOri}" data-open-exhibition="true" title="Open ${sp.heading} Full Exhibition">
                      ${PAPERCLIP_SVG}
                      <div class="teaser-media">
                        <img src="${accent.src}" alt="${accent.caption}" />
                      </div>
                      <div class="teaser-cap">
                        <span>${accent.caption}</span>
                        <small>${accent.tag}</small>
                      </div>
                    </div>

                    ${sp.exTheme === "social" ? "" : `<button type="button" class="contact-strip-trigger" data-open-exhibition="true" title="Open all ${totalPlates} plates in full exhibition window">
                      <span class="strip-frames" aria-hidden="true">
                        ${thumbsHtml}
                        <span class="strip-more-badge">+${extraCount}</span>
                      </span>
                      <span class="strip-cta">
                        <strong>View All 0${totalPlates} Plates ↗</strong>
                        <small>Open Exhibition Window</small>
                      </span>
                    </button>`}
                  </div>
                </div>
              </div>
            `;
          }

          // Creative Editorial Campaign Right Page (Gaming, Travel, Culture — 2 curated photos, zero empty/undefined slip!)
          if (sp.spreadStyle === "campaign-editorial") {
            const secSrc = sp.secondaryImg || (sp.gallery && sp.gallery[1] ? sp.gallery[1].src : sp.imgSrc);
            const secCap = sp.secondaryCaption || (sp.gallery && sp.gallery[1] ? sp.gallery[1].caption : sp.heading);
            const secTag = sp.secondaryTag || "CURATED PLATE";
            return `
              <div class="sheet-slot">
                <div class="under-sheet graph" aria-hidden="true"></div>
                <div class="under-sheet kraft" aria-hidden="true"></div>
                ${TOP_BINDER_SVG}
                <div class="paper-sheet visual-board-sheet">
                  <div class="teaser-stage">
                    <div class="right-sticky-wrap" style="top:2px;left:0;width:186px;">
                      ${PAPERCLIP_SVG}
                      <div class="right-sticky" style="min-height:132px;padding:24px 14px 14px 16px;">
                        <div class="sticky-l1">${sp.stickyTop || "Featured"}</div>
                        <div class="sticky-l2">${sp.stickySub || sp.heading}</div>
                        <div class="sticky-meta">${sp.stickyTag || "CAMPAIGN"}</div>
                      </div>
                    </div>

                    <div class="teaser-hero" style="top:6px;right:4px;width:274px;height:368px;transform:rotate(1.8deg);" data-open-exhibition="true" title="Open ${sp.heading} Exhibition">
                      <div class="masking-tape" aria-hidden="true"></div>
                      <div class="teaser-media">
                        <img src="${sp.imgSrc}" alt="${sp.heading}" />
                        <span class="teaser-hover-pill">Open Exhibition ↗</span>
                      </div>
                      <div class="teaser-cap">
                        <span>${sp.shortName || sp.heading}</span>
                        <small>${sp.polaroidSub || "ARCHIVE"}</small>
                      </div>
                    </div>

                    <div class="teaser-accent" style="left:4px;bottom:14px;width:224px;height:278px;transform:rotate(-2.6deg);z-index:10;" data-open-exhibition="true" title="Open ${sp.heading} Exhibition">
                      <div class="scotch-tape" style="top:-9px;left:50%;transform:translateX(-50%) rotate(-4deg);"></div>
                      <div class="teaser-media">
                        <img src="${secSrc}" alt="${secCap}" />
                      </div>
                      <div class="teaser-cap">
                        <span>${secCap}</span>
                        <small>${secTag}</small>
                      </div>
                    </div>

                    <div class="mini-specimen-card" style="right:4px;bottom:18px;width:182px;">
                      <div class="ms-k">Exhibition Scope</div>
                      <div class="ms-v">${sp.heading}</div>
                      <div class="ms-tags">
                        ${(sp.deliverables || []).map((t) => `<span class="ms-tag">${t}</span>`).join("")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }

          // Standard Cover or Legacy Project Layout
          const slipRowsHtml = (sp.slipRows || []).map(([num, desc, val]) => `
            <tr>
              <td class="s-idx">${num}</td>
              <td class="s-desc">${desc}</td>
              <td class="s-val">${val}</td>
            </tr>
          `).join("");

          const isCover = sp.type === "cover";
          const mediaW = isCover ? 960 : 960;
          const mediaH = isCover ? 1044 : 922;
          const mediaMarkup = sp.imgSrc
            ? `<img src="${sp.imgSrc}" alt="${sp.heading}" />`
            : `<canvas class="dossier-art-canvas" data-motif="${sp.artMotif}" width="${mediaW}" height="${mediaH}"></canvas>`;

          const coverMinisHtml = (isCover && sp.coverMinis)
            ? sp.coverMinis.map((m, i) => `
                <div class="cover-mini-print m${i + 1}" data-jump-spread="${m.jumpSpread}" title="Jump to ${m.label}">
                  <img src="${m.src}" alt="${m.label}" />
                </div>
              `).join("")
            : "";

          const stickyMarkup = isCover ? "" : `
            <div class="right-sticky-wrap">
              ${PAPERCLIP_SVG}
              <div class="right-sticky">
                <div class="sticky-l1">${sp.stickyTop}</div>
                <div class="sticky-l2">${sp.stickySub}</div>
                <div class="sticky-meta">${sp.stickyTag}</div>
              </div>
            </div>
          `;

          const miniCardMarkup = isCover ? "" : `
            <div class="mini-specimen-card">
              <div class="ms-k">Deliverables</div>
              <div class="ms-v">${sp.heading}</div>
              <div class="ms-tags">
                ${(sp.deliverables || []).map((t) => `<span class="ms-tag">${t}</span>`).join("")}
              </div>
            </div>
          `;

          return `
            <div class="sheet-slot">
              <div class="under-sheet graph" aria-hidden="true"></div>
              <div class="under-sheet kraft" aria-hidden="true"></div>
              ${TOP_BINDER_SVG}
              <div class="paper-sheet visual-board-sheet">
                <div class="visual-stage">
                  ${coverMinisHtml}
                  ${stickyMarkup}

                  <div class="right-polaroid-wrap ${isCover ? "is-cover-hero" : ""}" data-zoom-focus="true" title="Click to inspect artwork">
                    <div class="masking-tape" aria-hidden="true"></div>
                    <div class="right-polaroid">
                      <div class="right-polaroid-media">
                        ${mediaMarkup}
                      </div>
                      <div class="right-polaroid-caption">
                        <span>${sp.polaroidCaption}</span>
                        <small>${sp.polaroidSub}</small>
                      </div>
                    </div>
                  </div>

                  <div class="archival-slip" data-zoom-focus="true" title="Click to inspect slip">
                    <div class="slip-title">${sp.slipTitle}</div>
                    <div class="slip-subline">
                      <span>GRAPHIC WORLD</span>
                      <span>${sp.slipDate}</span>
                    </div>
                    <table class="slip-table">
                      <tbody>${slipRowsHtml}</tbody>
                    </table>
                    <div class="slip-footer">
                      <small>${sp.slipFooter}</small>
                      <span class="slip-sig">${sp.slipSig}</span>
                    </div>
                  </div>

                  ${miniCardMarkup}
                </div>
              </div>
            </div>
          `;
        }

        function hydrateCanvases(container) {
          container.querySelectorAll("canvas.dossier-art-canvas").forEach((c) => {
            drawDossierArtwork(c, c.dataset.motif || "brand-cover");
          });
        }

        // ====================================================================
        // AWWWARDS FLOATING EXHIBITION WINDOW + LAYER 2 CINEMA FOCUS LOUPE
        // ====================================================================
        const exBackdrop = document.getElementById("exhibition-backdrop");
        const exLogoBadge = document.getElementById("ex-logo-badge");
        const exLogoImg = document.getElementById("ex-logo-img");
        const exHeaderTitle = document.getElementById("ex-header-title");
        const exHeaderSub = document.getElementById("ex-header-sub");
        const exSwitcher = document.getElementById("ex-switcher");
        const exCloseBtn = document.getElementById("ex-close");
        const exScroll = document.getElementById("ex-scroll");
        const exBody = document.getElementById("ex-body");

        const loupeEl = document.getElementById("focus-loupe");
        const loupeCaption = document.getElementById("loupe-caption");
        const loupeImg = document.getElementById("loupe-img");
        const loupeClose = document.getElementById("loupe-close");
        const loupePrev = document.getElementById("loupe-prev");
        const loupeNext = document.getElementById("loupe-next");

        let exOpen = false;
        let exSpreadIdx = 1;
        let loupeOpen = false;
        let loupePlates = [];
        let loupeIdx = 0;

        function renderLoupe() {
          if (!loupePlates.length) return;
          const p = loupePlates[loupeIdx];
          loupeImg.src = p.src;
          loupeImg.alt = p.caption || "";
          loupeCaption.textContent = `${String(loupeIdx + 1).padStart(2, "0")} / ${String(loupePlates.length).padStart(2, "0")} · ${p.caption || ""}`;
        }

        function openLoupe(plates, idx) {
          if (!plates || !plates.length) return;
          loupePlates = plates;
          loupeIdx = clamp(idx, 0, plates.length - 1);
          renderLoupe();
          loupeOpen = true;
          loupeEl.classList.add("visible");
          loupeEl.setAttribute("aria-hidden", "false");
        }

        function closeLoupe() {
          if (!loupeOpen) return;
          loupeOpen = false;
          loupeEl.classList.remove("visible");
          loupeEl.setAttribute("aria-hidden", "true");
        }

        loupeClose.addEventListener("click", closeLoupe);
        loupePrev.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!loupePlates.length) return;
          loupeIdx = (loupeIdx - 1 + loupePlates.length) % loupePlates.length;
          renderLoupe();
        });
        loupeNext.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!loupePlates.length) return;
          loupeIdx = (loupeIdx + 1) % loupePlates.length;
          renderLoupe();
        });
        loupeEl.addEventListener("click", (e) => {
          if (e.target === loupeEl || e.target.classList.contains("loupe-stage")) closeLoupe();
        });

        const exWindowEl = document.getElementById("exhibition-window");
        const exProgressFill = document.getElementById("ex-progress-fill");
        let exRevealObserver = null;

        exScroll.addEventListener("scroll", () => {
          const maxScroll = exScroll.scrollHeight - exScroll.clientHeight;
          const pct = maxScroll > 0 ? clamp((exScroll.scrollTop / maxScroll) * 100, 0, 100) : 0;
          if (exProgressFill) exProgressFill.style.width = `${pct.toFixed(1)}%`;
        }, { passive: true });

        function setupExhibitionReveals() {
          if (exRevealObserver) {
            exRevealObserver.disconnect();
            exRevealObserver = null;
          }
          const targets = exBody.querySelectorAll(".ex-reveal");
          if (!targets.length) return;
          if ("IntersectionObserver" in window) {
            exRevealObserver = new IntersectionObserver((entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("in-view");
                  exRevealObserver.unobserve(entry.target);
                }
              });
            }, { root: exScroll, threshold: 0.06, rootMargin: "0px 0px -20px 0px" });
            targets.forEach((el) => exRevealObserver.observe(el));
          } else {
            targets.forEach((el) => el.classList.add("in-view"));
          }
        }

        function copyHexClipboard(hex) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(hex).catch(() => {});
          }
        }

        function bindCursorTiltCards(rootEl) {
          rootEl.querySelectorAll(".tilt-card").forEach((card) => {
            card.addEventListener("mousemove", (ev) => {
              const r = card.getBoundingClientRect();
              const nx = (ev.clientX - r.left) / r.width - 0.5;
              const ny = (ev.clientY - r.top) / r.height - 0.5;
              card.style.transform = `perspective(900px) rotateY(${(nx * 7).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener("mouseleave", () => {
              card.style.transform = "";
            });
          });
        }

        const HB35_MOCKUPS = [{"src":"assets/b9f2096a23.webp","caption":"Merchandise collection","tag":"BRAND OBJECTS","width":1448,"height":1086},{"src":"assets/ee68422203.webp","caption":"Social media analytics","tag":"DESKTOP DASHBOARD","width":1606,"height":979},{"src":"assets/6784cb8d67.webp","caption":"Identity in space","tag":"ARCHITECTURAL SIGNAGE","width":1448,"height":1086},{"src":"assets/77e2e30891.webp","caption":"Grow your brand online","tag":"TABLET CAMPAIGN","width":1536,"height":1024},{"src":"assets/fad36ff588.webp","caption":"Digital experience","tag":"WEBSITE CONCEPT","width":1448,"height":1086},{"src":"assets/d8f790ee16.webp","caption":"Story frame","tag":"SOCIAL STORY","width":941,"height":1672},{"src":"assets/eb7943cfdf.webp","caption":"Campaign compositions","tag":"CAMPAIGN ARTWORK","width":1448,"height":1086},{"src":"assets/0c1c4e8622.webp","caption":"Social profile identity","tag":"INSTAGRAM PROFILE","width":1086,"height":1448},{"src":"assets/1594f36bbf.webp","caption":"Social media identity","tag":"SOCIAL PLATFORM CONCEPT","width":1122,"height":1402},{"src":"assets/293741f41c.webp","caption":"Business card minimal","tag":"PRINT IDENTITY","width":1536,"height":1024}];

        function bindHb35Coverflow(root, plates, inspect) {
          if (!root) return;
          const stage = root.querySelector('.hb35-stage');
          const slides = Array.from(root.querySelectorAll('[data-hb35-slide]'));
          const markers = Array.from(root.querySelectorAll('[data-hb35-marker]'));
          const total = slides.length;
          if (!total) return;
          let active = 0, drag = null, suppressClick = false, wheelAt = 0;
          const wrap = n => ((n % total) + total) % total;
          const distance = (i,position) => ((i-position+total*2+total/2)%total)-total/2;
          function paint(position) {
            slides.forEach((slide,i)=>{
              const d=distance(i,position), a=Math.abs(d), sign=Math.sign(d);
              const x=sign*(Math.min(a,1)*30+Math.max(0,Math.min(a-1,1))*12+Math.max(0,a-2)*7);
              slide.style.setProperty('--hb35-x',x+'cqw');
              slide.style.setProperty('--hb35-rot',(-Math.max(-1,Math.min(1,d))*48)+'deg');
              slide.style.setProperty('--hb35-scale',String(Math.max(.52,1-.21*a)));
              slide.style.setProperty('--hb35-opacity',String(a>2.65?0:Math.max(.35,1-.24*a)));
              slide.style.setProperty('--hb35-z',String(100-Math.round(a*20)));
              slide.classList.toggle('is-visible',a<2.6);
            });
          }
          function select(i,focusCard=false) {
            active=wrap(i); paint(active);
            slides.forEach((slide,j)=>{
              const current=j===active;
              slide.classList.toggle('is-active',current);
              slide.tabIndex=current?0:-1;
              if(current) slide.setAttribute('aria-current','true'); else slide.removeAttribute('aria-current');
              slide.setAttribute('aria-hidden',Math.abs(distance(j,active))>2?'true':'false');
            });
            markers.forEach((marker,j)=>{if(j===active) marker.setAttribute('aria-current','true');else marker.removeAttribute('aria-current');});
            root.querySelector('[data-hb35-current]').textContent=String(active+1).padStart(2,'0');
            root.querySelector('[data-hb35-title]').textContent=plates[active].caption;
            root.querySelector('[data-hb35-tag]').textContent=plates[active].tag;
            if(focusCard) slides[active].focus({preventScroll:true});
          }
          root.querySelector('[data-hb35-prev]').addEventListener('click',()=>select(active-1));
          root.querySelector('[data-hb35-next]').addEventListener('click',()=>select(active+1));
          root.querySelector('[data-hb35-expand]').addEventListener('click',()=>inspect(plates,active));
          markers.forEach((m,i)=>m.addEventListener('click',()=>select(i)));
          slides.forEach((slide,i)=>slide.addEventListener('click',()=>{if(suppressClick)return;if(i===active)inspect(plates,i);else select(i);}));
          root.addEventListener('keydown',e=>{
            if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
            const move={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:total-1};
            if(!(e.key in move))return;
            e.preventDefault();e.stopPropagation();select(move[e.key],e.target.classList.contains('hb35-slide'));
          });
          stage.addEventListener('pointerdown',e=>{
            if(e.button!==0||!e.isPrimary)return;
            suppressClick=false;
            drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,moved:false};
          });
          stage.addEventListener('pointermove',e=>{
            if(!drag||drag.id!==e.pointerId)return;
            const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
            if(!drag.moved){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy))return;drag.moved=true;stage.setPointerCapture(e.pointerId);stage.classList.add('is-dragging');}
            drag.dx=dx;paint(active-Math.max(-1.4,Math.min(1.4,dx/Math.max(90,stage.clientWidth*.3))));
          });
          function finish(e,cancelled=false){
            if(!drag||drag.id!==e.pointerId)return;
            const was=drag;drag=null;stage.classList.remove('is-dragging');
            if(was.moved){suppressClick=true;const threshold=Math.max(26,stage.clientWidth*.055);select(active+(cancelled||Math.abs(was.dx)<threshold?0:was.dx<0?1:-1));setTimeout(()=>{suppressClick=false;},0);}
            if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
          }
          stage.addEventListener('pointerup',e=>finish(e));stage.addEventListener('pointercancel',e=>finish(e,true));
          stage.addEventListener('pointerleave',e=>{if(drag&&!drag.moved)finish(e,true);});
          stage.addEventListener('lostpointercapture',e=>finish(e,true));
          stage.addEventListener('wheel',e=>{
            const delta=e.shiftKey?e.deltaY||e.deltaX:e.deltaX;
            if(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
            if(Math.abs(delta)<3)return;e.preventDefault();const now=performance.now();if(now-wheelAt<240)return;wheelAt=now;select(active+(delta>0?1:-1));
          },{passive:false});
          select(0);
        }

        function renderExhibitionWindow(targetSpreadIdx) {
          const folderData = DOSSIER_SPREADS_DATA[currentFolderId];
          if (!folderData) return;
          const sp = folderData.spreads[targetSpreadIdx];
          if (!sp || !sp.gallery || !sp.gallery.length) return;

          exSpreadIdx = targetSpreadIdx;

          const themeKey = sp.exTheme || "editorial";
          exBackdrop.setAttribute("data-brand-theme", themeKey);
          exWindowEl.setAttribute("data-brand-theme", themeKey);
          exWindowEl.removeAttribute("data-hb-mode");

          if (sp.brandLogo) {
            exLogoBadge.style.display = "flex";
            exLogoBadge.classList.toggle("contain", !!sp.brandLogoContain);
            exLogoImg.src = sp.brandLogo;
            exLogoImg.alt = sp.heading;
          } else {
            exLogoBadge.style.display = "none";
          }
          exHeaderTitle.textContent = sp.heading;
          exHeaderSub.textContent = sp.refCode || folderData.title;

          const projectIndices = [];
          folderData.spreads.forEach((item, idx) => {
            if (item.type === "project" && item.gallery && item.gallery.length) projectIndices.push(idx);
          });

          exSwitcher.innerHTML = projectIndices.map((sIdx) => {
            const item = folderData.spreads[sIdx];
            const active = sIdx === exSpreadIdx;
            const dotColor = item.themeDot || (item.swatches && item.swatches[0]) || "#c89b54";
            return `
              <button type="button" class="ex-switch-btn ${active ? "active" : ""}" data-ex-switch="${sIdx}">
                <span class="ex-switch-dot" style="background:${dotColor}" aria-hidden="true"></span>
                <span>${item.shortName || item.tabLabel}</span>
              </button>
            `;
          }).join("");

          exSwitcher.querySelectorAll("[data-ex-switch]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const nextIdx = Number(btn.dataset.exSwitch);
              if (nextIdx !== exSpreadIdx) {
                renderExhibitionWindow(nextIdx);
                if (nextIdx !== currentSpreadIdx && !pageTurn) {
                  currentSpreadIdx = nextIdx;
                  renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, currentSpreadIdx));
                  renderHalf(spreadRightEl, buildRightPageHTML(folderData, currentSpreadIdx));
                  updateControlsUI(folderData);
                }
              }
            });
          });

          const g = sp.gallery;
          let customMainHtml = "";
          let footerExtraClass = "";

          const homaPackagingConcepts = [{"src":"assets/1bb4485eb0.webp","caption":"Packaging concept \u00b7 burgundy collection","tag":"CONCEPT MOCKUP"},{"src":"assets/fb1728d22d.webp","caption":"Unboxing concept \u00b7 patterned tissue","tag":"CONCEPT MOCKUP"},{"src":"assets/ad2e55dc18.webp","caption":"Material concept \u00b7 boxes, bags and hang tags","tag":"CONCEPT MOCKUP"},{"src":"assets/430ae0349d.webp","caption":"Packaging concept \u00b7 final still life","tag":"CONCEPT MOCKUP"}];

          const homaMaterials = [
            {
              name: "Crimson Oxblood",
              hex: "#4C1111",
              cmyk: "28 / 92 / 84 / 58",
              finish: "Rigid Box Linen & Foil Packaging",
              desc: "Anchors every rigid shoebox and hang-tag — deep, grounded, and timeless like hand-burnished leather.",
              fg: "#FAF3E8",
              rot: "-9deg",
              boxFill: "#4C1111",
              lidFill: "#320A0A",
              ribbon: "#D4B88C",
              monogram: "#FAF3E8"
            },
            {
              name: "Deep Espresso",
              hex: "#261D1D",
              cmyk: "64 / 68 / 66 / 82",
              finish: "Matte Laminated Retail Carry Bag",
              desc: "Near-black warm espresso used for heavy matte retail shopping bags, creating hushed contrast against crimson ribbons.",
              fg: "#F3ECE1",
              rot: "-3deg",
              boxFill: "#261D1D",
              lidFill: "#181111",
              ribbon: "#7A1E1E",
              monogram: "#F3ECE1"
            },
            {
              name: "Olive Sage",
              hex: "#6B6D5B",
              cmyk: "54 / 44 / 59 / 24",
              finish: "Jacquard Woven Apparel & Silk Tag",
              desc: "Muted botanical sage woven directly into apparel care labels and garment hangtags to soften the deep crimson palette.",
              fg: "#FAF8F3",
              rot: "4deg",
              boxFill: "#6B6D5B",
              lidFill: "#525445",
              ribbon: "#4C1111",
              monogram: "#FAF8F3"
            },
            {
              name: "Ivory Cotton",
              hex: "#F3ECE1",
              cmyk: "4 / 6 / 12 / 0",
              finish: "350gsm Uncoated Cotton Rag Manual",
              desc: "Warm archival cotton stock for the Brand Guidelines manual and dual-tone business cards — tactile and warm.",
              fg: "#381212",
              rot: "10deg",
              boxFill: "#F3ECE1",
              lidFill: "#E5DAC8",
              ribbon: "#4C1111",
              monogram: "#4C1111"
            }
          ];

          const aradPalettes = [
            { name: "SLATE STEEL", hex: "#596E79", pantone: "PMS 7545 C", finish: "Anodized Facade & Blind-Debossed Folders", usage: "Primary Ink", wall: "#596E79", roof: "#C7B198", trim: "#DFD3C3", angle: "-16deg" },
            { name: "WARM LIMESTONE", hex: "#C7B198", pantone: "PMS 7502 C", finish: "Honed Travertine & Foil Accents", usage: "Accent Structure", wall: "#C7B198", roof: "#596E79", trim: "#F0ECE3", angle: "-5deg" },
            { name: "TRAVERTINE MIST", hex: "#DFD3C3", pantone: "PMS 7527 C", finish: "Matte Investment Catalog Stock", usage: "Editorial Surface", wall: "#DFD3C3", roof: "#596E79", trim: "#C7B198", angle: "6deg" },
            { name: "DRAFTING CHALK", hex: "#F0ECE3", pantone: "PMS WARM GRAY 1", finish: "Uncoated Blueprint Paper", usage: "Negative Space", wall: "#F0ECE3", roof: "#43555E", trim: "#C7B198", angle: "17deg" }
          ];

          const honarbanInks = [
            { name: "Electric Cobalt", hex: "#2B34B0", role: "PRIMARY RISO INK", bg: "#2B34B0", fg: "#FFFFFF" },
            { name: "Lavender Mist",   hex: "#C0C0DC", role: "PLINTH & TINT",    bg: "#C0C0DC", fg: "#17193A" },
            { name: "Midnight Indigo", hex: "#191B3A", role: "MANIFESTO INK",    bg: "#191B3A", fg: "#F5F5FC" },
            { name: "Gallery Cotton",  hex: "#F2F2ED", role: "WALL STOCK",       bg: "#F2F2ED", fg: "#17193A" }
          ];

          const dubaiLandmarks = {
            wordmark: { kicker: "TARGET 01 · VERTICAL TYPOGRAPHIC MONOLITH", text: "Custom-condensed vertical letterforms of ‘DUBAI’ anchor the emblem with aviation authority — engineered to read crisply from hot-foil passport covers to urban highway banners.", x: "50%", y: "66%", deg: "0deg" },
            khalifa:  { kicker: "TARGET 02 · BURJ KHALIFA CENTRAL SPIRE",    text: "The stepped spire of Burj Khalifa rises seamlessly out of the central stroke of the wordmark, transforming the world’s tallest tower into an unmistakable typographic needle.", x: "50%", y: "30%", deg: "24deg" },
            arab:     { kicker: "TARGET 03 · BURJ AL ARAB MARITIME SAIL",    text: "The billowing sail silhouette of Burj Al Arab interlocks beside the spire, balancing geometric precision with Gulf hospitality and luxury destination warmth.", x: "66%", y: "52%", deg: "-28deg" }
          };

          if (themeKey === "homa") {
            footerExtraClass = "on-velvet";
            customMainHtml = `
              <div class="hm-shell">
                <div class="hm-silk-ribbon" aria-hidden="true"></div>

                <section class="hm-ivory-cover hm-sunlit-cover hm-reference-cover" aria-label="Homa Shoes exhibition opening">
                  <div class="hm-reference-scene" aria-hidden="true"><img src="assets/be5779afac.webp" alt=""/></div>
                  <div class="hm-reference-copy">
                    <div class="hm-ref-top"><span>01 — EXHIBITION ARCHIVE</span><span>HOMA SHOES</span><span>2022 / 2024</span></div>
                    <h2 class="hm-overlap-title">Homa</h2>
                    <div class="hm-ref-sub">SHOES · SANDALS · TEXTILES</div>
                    <p class="hm-ref-story">An artisanal footwear identity refined around sculptural leather craft and a quieter editorial tone — balancing the angular “H” monogram with oxblood packaging, calm ivory surfaces and olive-sage accents.</p>
                    <div class="hm-ref-meta">
                      <span><strong>Original</strong> 2022</span>
                      <span><strong>Redesign</strong> 2024</span>
                      <span><strong>Scope</strong> Logo · Packaging · Stationery</span>
                    </div>
                  </div>
                  
                  <button type="button" class="hm-unfold" data-hm-chapter=".hm-atelier-table">Unfold<br/>experience<span>↓</span></button>
                </section>

                <section class="hm-atelier-table ex-reveal">
                  <div class="hm-swatches-stage" aria-label="Interactive pinked fabric swatches">
                    ${homaMaterials.map((m, i) => `
                      <button type="button" class="hm-pinked-patch ${i === 0 ? "active" : ""}" data-hm-mat="${i}"
                        style="background-color:${m.hex};color:${m.fg};transform:rotate(${m.rot});z-index:${i + 1};"
                        title="Inspect & Live-Dye Shoebox with ${m.name} (${m.hex})">
                        <span class="hm-patch-eyelet" aria-hidden="true"></span>
                        <span class="hm-patch-hex">${m.hex}</span>
                      </button>
                    `).join("")}
                  </div>

                  <div class="hm-material-dossier">
                    <div>
                      <div class="hm-mat-kicker" id="hm-mat-kicker">SWATCH 01 · ${homaMaterials[0].finish}</div>
                      <h3 class="hm-mat-title" id="hm-mat-title">${homaMaterials[0].name}</h3>
                      <p class="hm-mat-desc" id="hm-mat-desc">${homaMaterials[0].desc}</p>
                      <div class="hm-mat-specs">
                        <div class="hm-mat-codes">
                          <span><strong>HEX</strong> <span id="hm-mat-hex">${homaMaterials[0].hex}</span></span>
                          <span><strong>CMYK</strong> <span id="hm-mat-cmyk">${homaMaterials[0].cmyk}</span></span>
                        </div>
                        <button type="button" class="hm-copy-pill" id="hm-mat-copy" data-hex="${homaMaterials[0].hex}">Copy HEX</button>
                      </div>
                    </div>

                    <div class="hm-box-preview" title="Live Shoebox Material Dye Preview">
                      <svg viewBox="0 0 120 112" width="114" height="106" aria-hidden="true">
                        <rect id="hm-svg-base" x="18" y="42" width="84" height="54" rx="2" fill="${homaMaterials[0].boxFill}" stroke="rgba(0,0,0,0.22)" />
                        <rect id="hm-svg-lid" x="14" y="28" width="92" height="18" rx="2" fill="${homaMaterials[0].lidFill}" stroke="rgba(0,0,0,0.25)" />
                        <rect id="hm-svg-rib" x="54" y="28" width="12" height="68" fill="${homaMaterials[0].ribbon}" />
                        <path id="hm-svg-bow" d="M60 28 C46 14, 34 22, 48 28 C34 32, 46 38, 60 28 C74 14, 86 22, 72 28 C86 32, 74 38, 60 28 Z" fill="${homaMaterials[0].ribbon}" />
                        <text id="hm-svg-mono" x="60" y="75" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-weight="700" font-size="16" fill="${homaMaterials[0].monogram}">H</text>
                      </svg>
                      <small>LIVE BOX DYE</small>
                    </div>
                  </div>
                </section>


                

                <section class="hm-brand-system-room hm-design-atelier ex-reveal" aria-label="Homa identity and concept studies">
                  <div class="hm-signature-spread">
                    <div class="hm-signature-guide">
                      <button type="button" class="hm-atelier-art hm-atelier-guide" data-hm-study="0" aria-label="Enlarge original brand guidelines"><img src="${g[2].src}" alt="Homa Shoes brand guidelines" /></button>
                    </div>
                    <div class="hm-signature-left">
                      <div class="hm-signature-heading"><h3 class="hm-signature-title">Form follows <em>craft.</em></h3>
                      <p class="hm-signature-intro">A sandal silhouette meets the letter H in a geometric signature.</p></div>
                      <div class="hm-signature-study">
                        <button type="button" class="hm-atelier-art hm-sketch-detail" data-hm-study="1" aria-label="Enlarge complete sketch board"><svg viewBox="480 210 385 169" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Selected H-form and sandal sketch detail"><defs><clipPath id="hm-selected-sketch-crop"><path d="M480 210H865V350H720V373H585V350H480Z"/></clipPath></defs><image href="${BRAND_ASSETS.homa_ideation_board}" width="1344" height="756" clip-path="url(#hm-selected-sketch-crop)"/></svg></button>
                        <div class="hm-study-caption"><strong>01 / Form study</strong>Exploring the relationship between footwear and letterform.</div>
                      </div>
                      <div class="hm-signature-concept">
                        <div class="hm-signature-label">02 / The logomark</div>
                        <button type="button" class="hm-atelier-art hm-atelier-concept" data-hm-study="2" aria-label="Enlarge original logomark concept"><svg viewBox="0 245 1344 300" role="img" aria-label="Sandal silhouette and letter H combined into the Homa logomark" xmlns="http://www.w3.org/2000/svg"><defs><image id="hm-spread-concept-image" href="${BRAND_ASSETS.homa_logo_concept_board}" width="1344" height="756"/><clipPath id="hm-equation-original"><path clip-rule="evenodd" d="M0 0H1344V756H0Z M452 362H526V434H452Z M816 373H890V424H816Z"/></clipPath><clipPath id="hm-equation-symbols"><rect x="452" y="362" width="74" height="72"/><rect x="816" y="373" width="74" height="51"/></clipPath><filter id="hm-symbol-grey" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feFlood flood-color="#838079" result="tone"/><feComposite in="tone" in2="SourceAlpha" operator="in"/></filter></defs><use href="#hm-spread-concept-image" clip-path="url(#hm-equation-original)"/><use href="#hm-spread-concept-image" clip-path="url(#hm-equation-symbols)" filter="url(#hm-symbol-grey)"/></svg></button>
                        <div class="hm-formula-captions"><div><strong>Sandal silhouette</strong><small>Artisanal footwear</small></div><div><strong>Letter H</strong><small>The Homa initial</small></div><div><strong>Integrated logomark</strong><small>The signature emblem</small></div></div>
                      </div>
                      
                    </div>
                  </div>
                </section>

                <section class="hm-card-compare-room ex-reveal" aria-label="Homa Shoes business card comparison">
                  <div class="hm-card-compare-head">
                    <div><span class="hm-card-overline">Stationery / 2022—2024</span><h3 class="hm-card-title">Two editions. <em>One identity.</em></h3></div>
                    <p class="hm-card-lead">From the bold red-and-black graphics of the original to the restrained burgundy-and-ivory palette of the redesign — a shift toward a more cohesive Homa identity.</p>
                  </div>
                  <div class="hm-card-compare-grid">
                    <figure class="hm-card-panel hm-card-old">
                      <div class="hm-card-edition"><span>2022 / Original</span><span>First edition</span></div>
                      <button type="button" class="hm-card-photo" data-loupe-idx="4" aria-label="Enlarge original business card"><img src="${g[4].src}" alt="${g[4].caption}" /></button>
                      <figcaption class="hm-card-caption"><span><strong>Bold expression</strong>High contrast, sweeping graphics and an expressive composition.</span><button type="button" class="hm-card-expand" data-loupe-idx="4">Inspect ↗</button></figcaption>
                    </figure>
                    <figure class="hm-card-panel hm-card-new">
                      <div class="hm-card-edition"><span>2024 / Redesign</span><span>Second edition</span></div>
                      <button type="button" class="hm-card-photo" data-loupe-idx="3" aria-label="Enlarge redesigned business card"><img src="${g[3].src}" alt="${g[3].caption}" /></button>
                      <figcaption class="hm-card-caption"><span><strong>Quiet refinement</strong>A calmer composition, clearer hierarchy and a cohesive color system.</span><button type="button" class="hm-card-expand" data-loupe-idx="3">Inspect ↗</button></figcaption>
                    </figure>
                  </div>
                  <div class="hm-card-credit"><span>Both editions designed by <strong>Zahra Qorbany</strong></span><span>Homa Shoes / Print identity</span></div>
                </section>

                <section class="hm-lookbook" aria-label="Homa Shoes packaging lookbook">
                  <div class="hm-lookbook-inner">
                    <header class="hm-lookbook-top"><span>Homa Shoes / Packaging</span><span>Final chapter · Concept mockups</span></header>
                    <div class="hm-lookbook-spread">
                      <div class="hm-lookbook-side">
                        <div class="hm-lookbook-heading"><h3 class="hm-lookbook-title">Beyond<span>the box.</span></h3><p class="hm-lookbook-copy">A final packaging presentation where the identity moves into physical form — premium materials, tactile details and a warmer luxury tone.</p></div>
                        <div class="hm-lookbook-details">
                          <figure><button type="button" class="hm-lookbook-image" data-hm-pack="1" aria-label="Enlarge unboxing concept"><img src="${homaPackagingConcepts[1].src}" alt="Open shoebox with patterned tissue paper" loading="lazy" /></button><figcaption><span>02 / Unboxing</span><span>↗</span></figcaption></figure>
                          <figure><button type="button" class="hm-lookbook-image" data-hm-pack="2" aria-label="Enlarge material concept"><img src="${homaPackagingConcepts[2].src}" alt="Burgundy and sage packaging with hang tags and tissue" loading="lazy" /></button><figcaption><span>03 / Details</span><span>↗</span></figcaption></figure>
                        </div>
                      </div>
                      <figure class="hm-lookbook-hero"><div class="hm-lookbook-hero-frame"><img src="assets/9a87a7057e.webp" alt="Homa Shoes packaging still life with burgundy bag, ivory box, product tag and sandal" loading="lazy" /></div><figcaption><span>01 / Hero still life</span><span>Selected mockup</span></figcaption></figure>
                    </div>
                    <div class="hm-lookbook-credit"><span>Identity &amp; packaging design / <strong>Zahra Qorbany</strong></span><div class="hm-lookbook-links"><span class="hm-lookbook-note">Selected original mockups from the packaging family, curated as hero and detail studies.</span></div></div>
                  </div>
                </section>


                
              


</div>
            `;
          }
          else if (themeKey === "arad") {
            customMainHtml = `
              <div class="ar-cad-shell" id="ar-cad-shell">
                <div class="ar-ruler-rail" aria-hidden="true"></div>

                <div class="ar-titleblock">
                  <div class="ar-tb-cell main">
                    <small>PROJECT MONOGRAPH · BI-02</small>
                    <strong>ARAD HOLDING</strong>
                  </div>
                  <div class="ar-tb-cell"><small>SECTOR</small><strong>REAL ESTATE</strong></div>
                  <div class="ar-tb-cell"><small>MOTTO</small><strong>NAME TO HOME</strong></div>
                  <div class="ar-tb-cell"><small>CAD CURSOR</small><strong id="ar-cad-coords">X:0480 · Y:0210</strong></div>
                  <div class="ar-tb-cell"><small>SEQUENCE</small><strong>05 SECTIONS</strong></div>
                </div>

                <section class="ar-xray-module ex-reveal" aria-label="Architectural X-ray study">
                  <header class="ar-section-intro ar-intro-xray">
                    <div class="ar-intro-index"><span>01</span><small>FIELD STUDY</small></div>
                    <div class="ar-intro-main">
                      <small class="ar-intro-kicker">ARCHITECTURAL X-RAY · ARAD HOLDING</small>
                      <h2>Structure, <em>revealed.</em></h2>
                      <p>A dialogue between the built façade and its architectural linework — one structure, two ways of seeing.</p>
                    </div>
                    <div class="ar-intro-side"><span>ARAD / 2020</span><i>PLATE 01—05</i></div>
                  </header>

                  <section class="ar-elevation-stage ar-xray-comparison" id="ar-elevation-stage">
                    <button type="button" class="ar-grid-toggle-btn" id="ar-grid-toggle">[ ↔ ] Sweep X-Ray Blueprint</button>

                    <figure class="ex-art-fig ar-xray-base" data-loupe-idx="0" title="Inspect the building photograph">
                      <img src="${g[0].src}" alt="${g[0].caption}" />
                      <span class="ex-fig-badge">PHOTOGRAPH · EXPAND ↗</span>
                    </figure>

                    <div class="ar-xray-layer" id="ar-xray-layer" aria-hidden="true">
                      <img class="ar-overlay-svg" src="${g[1].src}" alt="${g[1].caption}" />
                    </div>

                    <div class="ar-xray-divider" id="ar-xray-divider" title="Move across the image to compare drawing and photograph">
                      <span class="ar-xray-handle">⇄ X-RAY</span>
                    </div>

                    <div class="ar-hero-caption-box">
                      <small>LIVE COMPARISON · PHOTOGRAPH / LINEWORK</small>
                      <p>Move across the frame to shift from the original photograph to its architectural drawing.</p>
                    </div>
                  </section>
                </section>

                <section class="ar-pantone-section ex-reveal">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>02</span><small>COLOR STUDY</small></div>
                    <div class="ar-intro-main">
                      <small class="ar-intro-kicker">COLOR & MATERIAL SYSTEM</small>
                      <h2>A palette shaped <em>by place.</em></h2>
                      <p>Slate, limestone and chalk form a restrained material language drawn from the architectural world.</p>
                    </div>
                    <div class="ar-intro-side"><span>4 CORE TONES</span><i>SELECT A SWATCH</i></div>
                  </header>
                  <div class="ar-fan-stage" aria-label="Interactive pivoting Pantone swatch fan">
                    <div class="ar-fan-anchor">
                      ${aradPalettes.map((p, i) => `
                        <button type="button" class="ar-fan-blade ${i === 0 ? "active" : ""}" data-ar-blade="${i}"
                          style="transform:rotate(${p.angle});z-index:${i + 1};"
                          title="Fan out ${p.name} (${p.hex})">
                          <span class="ar-fan-rivet" aria-hidden="true"></span>
                          <span class="ar-blade-chip" style="background:${p.hex};"></span>
                          <span class="ar-blade-meta">
                            <small>${p.pantone}</small>
                            <strong>${p.name}</strong>
                            <span>${p.hex}</span>
                          </span>
                        </button>
                      `).join("")}
                    </div>
                  </div>

                  <div class="ar-cad-spec-panel">
                    <div>
                      <div class="ar-spec-head">
                        <span>PANTONE DECK · SELECT BLADE</span>
                        <span id="ar-spec-idx">CHIP 01 / 04</span>
                      </div>
                      <div class="ar-spec-title-row">
                        <span class="ar-spec-swatch-live" id="ar-spec-swatch" style="background:${aradPalettes[0].hex};"></span>
                        <h3 id="ar-spec-name">${aradPalettes[0].name}</h3>
                      </div>
                      <div class="ar-spec-grid">
                        <div class="ar-sg-item"><small>HEX</small><strong id="ar-spec-hex">${aradPalettes[0].hex}</strong></div>
                        <div class="ar-sg-item"><small>PANTONE</small><strong id="ar-spec-pms">${aradPalettes[0].pantone}</strong></div>
                        <div class="ar-sg-item"><small>ROLE</small><strong id="ar-spec-role">${aradPalettes[0].usage}</strong></div>
                      </div>
                      <button type="button" class="ar-copy-btn" id="ar-copy-hex" data-hex="${aradPalettes[0].hex}">[ Copy HEX Code ]</button>
                    </div>

                    <div class="ar-facade-box" title="Live Architectural Facade Materializer">
                      <svg viewBox="0 0 140 120" width="136" height="114" aria-hidden="true">
                        <polygon id="ar-svg-roof" points="20,46 70,16 120,46" fill="${aradPalettes[0].roof}" stroke="#DFD3C3" stroke-width="1"/>
                        <rect id="ar-svg-wall" x="26" y="46" width="88" height="58" fill="${aradPalettes[0].wall}" stroke="#DFD3C3" stroke-width="1"/>
                        <rect id="ar-svg-trim" x="40" y="56" width="22" height="30" fill="${aradPalettes[0].trim}" opacity="0.88"/>
                        <rect id="ar-svg-trim2" x="78" y="56" width="22" height="30" fill="${aradPalettes[0].trim}" opacity="0.88"/>
                        <rect x="18" y="104" width="104" height="6" fill="#C7B198"/>
                      </svg>
                      <small>FACADE MATERIALIZER</small>
                    </div>
                  </div>
                </section>

                <section class="ar-type-plate-only ex-reveal" aria-label="Typography and color reference">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>03</span><small>TYPE STUDY</small></div>
                    <div class="ar-intro-main">
                      <small class="ar-intro-kicker">TYPOGRAPHIC SYSTEM · GOOD TIMES</small>
                      <h2>Precision in <em>every letter.</em></h2>
                      <p>A geometric display face gives the identity its architectural character — measured, confident and unmistakable.</p>
                    </div>
                    <div class="ar-intro-side"><span>PRIMARY TYPEFACE</span><i>GOOD TIMES</i></div>
                  </header>
                  <figure class="ex-art-fig" data-loupe-idx="2" title="Typography and color reference">
                    <img src="${g[2].src}" alt="${g[2].caption}" />
                  </figure>
                </section>

                <section class="ar-editorial-section ar-logo-story ex-reveal" aria-label="Logo concept and signage">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>04</span><small>LOGOMARK</small></div>
                    <div class="ar-intro-main"><small class="ar-intro-kicker">IDENTITY CONSTRUCTION · FROM SKETCH TO SPACE</small><h2>A name, <em>built into form.</em></h2><p>The geometry of the Arad monogram connects the founder’s name with architectural form.</p></div>
                    <div class="ar-intro-side"><span>DESIGN STUDY</span><i>LOGO SYSTEM</i></div>
                  </header>
                  <div class="ar-logo-composition">
                    <div class="ar-logo-narrative">
                      <div class="ar-logo-equation"><div><small>01 / ORIGIN</small><strong>A + RAD</strong></div><span aria-hidden="true">→</span><div><small>02 / FORM</small><strong>ARAD</strong></div></div>
                      <figure class="ar-logo-board" data-loupe-idx="7" title="Inspect original logo concept"><img src="${g[7].src}" alt="Original Arad logo concept and construction board"/><figcaption><span>01 — CONCEPT &amp; CONSTRUCTION</span><span>INSPECT ↗</span></figcaption></figure>
                      <div class="ar-logo-principles"><div><small>01 / NAME</small><p>Personal origin.</p></div><div><small>02 / STRUCTURE</small><p>Architectural geometry.</p></div><div><small>03 / IDENTITY</small><p>A distinctive monogram.</p></div></div>
                    </div>
                    <figure class="ar-logo-sign" data-loupe-idx="8" title="Inspect original signage mockup"><img src="${g[8].src}" alt="Arad Holding illuminated logo on an architectural concrete wall"/><figcaption><span><small>02 / SPATIAL APPLICATION</small><strong>From mark to monument.</strong></span><span>↗</span></figcaption></figure>
                  </div>
                </section>

                <section class="ar-editorial-section ar-catalog-section ex-reveal">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>05</span><small>EDITORIAL</small></div>
                    <div class="ar-intro-main">
                      <small class="ar-intro-kicker">INVESTMENT PUBLICATION</small>
                      <h2>From vision <em>to portfolio.</em></h2>
                      <p>An editorial system that turns property, place and investment into a clear, considered publication.</p>
                    </div>
                    <div class="ar-intro-side"><span>PRINT EDITION</span><i>CATALOGUE</i></div>
                  </header>
                  <div class="ar-catalog-grid">
                    <figure class="ar-media-plate ar-catalog-interior" data-loupe-idx="3" title="Inspect catalog interior spreads">
                      <div class="ar-media-window">
                        <img src="${g[3].src}" alt="${g[3].caption}" />
                      </div>
                      <figcaption><strong>Interior spreads</strong><span>CATALOG · 01</span></figcaption>
                    </figure>
                    <figure class="ar-media-plate ar-catalog-cover" data-loupe-idx="4" title="Inspect catalog cover">
                      <div class="ar-media-window">
                        <img src="${g[4].src}" alt="${g[4].caption}" />
                      </div>
                      <figcaption><strong>Catalog cover</strong><span>CATALOG · 02</span></figcaption>
                    </figure>
                    <figure class="ar-media-plate ar-catalog-full" data-loupe-idx="5" title="Inspect the full publication set">
                      <div class="ar-media-window"><img src="${g[5].src}" alt="${g[5].caption}" /></div>
                      <figcaption><strong>Full publication set</strong><span>CATALOG · 03</span></figcaption>
                    </figure>
                  </div>
                  <p class="ar-credit-line">Architectural photography by an external photographer.</p>
                </section>

                <section class="ar-editorial-section ar-business-section ex-reveal">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>06</span><small>PRINT OBJECT</small></div>
                    <div class="ar-intro-main">
                      <small class="ar-intro-kicker">CORPORATE STATIONERY</small>
                      <h2>Identity, <em>made tangible.</em></h2>
                      <p>A tactile business-card application bringing the Arad mark and its quiet material palette into everyday use.</p>
                    </div>
                    <div class="ar-intro-side"><span>PRINT APPLICATION</span><i>BUSINESS CARDS</i></div>
                  </header>
                  <div class="ar-business-grid ar-business-grid-v27">
                    <iframe class="ar-mockups-original" title="Three interactive Arad business card concepts" sandbox="allow-scripts" srcdoc="${new TextDecoder().decode(Uint8Array.from(atob('PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0iZW4iPjxoZWFkPjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij48bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLGluaXRpYWwtc2NhbGU9MSI+PHN0eWxlPgpAZm9udC1mYWNle2ZvbnQtZmFtaWx5OiJHb29kIFRpbWVzIEFyYWQiO3NyYzp1cmwoZGF0YTpmb250L3dvZmYyO2Jhc2U2NCxkMDlHTWdBQkFBQUFBRS9NQUJFQUFBQUJEREFBQUU5cUFBUUFRZ0FBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBRzU4TUhJSmtCbUFBaVNnSUxnbVNheEVJQ29MRU1JS3NiZ0UyQWlRRGkxSVQ0QklMaFd3QUJDQUZqbFlIa0FvTWdSUWJXUHk1Ukp6czc3T3RyQUFDNWJiQlVKb1hjUCt2N29EV21aN0h6TjJxeXdza01jeEdWQzNqcEoyei8vLy8vLy8vLzFYTFlzajJkK3o3QjlpRzA0YXFtbXFhV1ZWaXpOMXBUSTQ1bHRUTFVHVE11Ujl5eldPU2tzZUZ4RkltV2ZhcmxVTTBxUElLczhHaVVhUHo1TXlOR3ZlUUdqYXFUdE02bThGbUswdlpRWkswbDFqSDNnNlFIQnBtY1JubE9DZEpzTnVqUjFZY2JDTmJjRGEzR3VuUm1JdVIxb3VUS3ZzVXNjRGdVZ3dTdkozUUxZcmhHZzJOSkdpdGtFaFNZS0VaSzVxY1dFVm5TKzVha3Q0SnR6ajdZSFJqTW9OeEl4TWFla2RuZnRGOFZkLzRlK0NGbjNXNDhsdG5VZEZkUG96ZUE4dEZ3NVZYOWJlQUdqaHFla3ltL1ZQL1UvK1gvbS85UC9wL1g0S0Q5dnJIbTNjeTZmcnYxcnBzWjFpYlBPUXVqMmM4eUtEdURHd2IyeWVaVEY0ZXZ2ejc3OWZ1SHRBOVVCQUREaklwbnZ0cUlsRHhSQUJTT0ZQdWp6TTh2ODMvY3dFUkMwVlJGQUV2R1pJaUNJcUNnWUcwT1R2blRGYk82VnlVaTNaL2Z4MnZsNjdTWmIvWTlyYTN2WnorOS94Y2RjNjFaejhKUVlQWkdHUGV3WlkxaWtxSEtUYjlZVVhaUUJTZE9IdjdDVWFnZ29VaTFTSUFSeEd0UVhiTlByQWlVcy8ySlRsVXBONHhKckUrUWtVbVVrVFJRY1RhYUljUUF4Q0xVSy82ZGZ6ei9BM1BmYjhnQUF3aGtZUURHdURBQjdNQmJYSE9qTkoySlBUc0NkenRIUXU3Y1laZzVkMzlYbFc5SXlUbnZmdUFFQTFyNXRLMzB2WU9FRExwcGtvNXZSSXJ1Q1o5c3Z1V3JTK3JTd0VFN0xQMjJ4NXRxNWhacy96Rk1wUkFxUjl4UDhIa3pLaW52OTJiaVNBTmhBTHp3UHVyT1Z3dnpYS3d3dXpRZHgwOEoySXJrY3JmVm1BTk5QRDUwWmtQVmd3dVZpdVd4VnB4dERpWVVvS0xzeFo4N1kzbi9hL2pvZzMvS1RlL2I4NkVseXFUbEh6THpMT2NzbEJ5bGhsbWlad2dSZk9sYUhTVjlBdGtVcTZTWHVkMXdMLzdQU3VXVzNTYU5Bc1hpdy84Z3U3ODliRnFFdHBvaGpkMVVoQ1B6ZUNoTHFrWnJZa2tFOHE4NnlWSVdJY1ArYUs1b3VtZUVvdldkUForTDBpYUFNc0JLb2ZiR2hjZHB5SmtHeENBUUdDSGY0TURKRW91QkxIUE42TzEwNFdUMjVTaDhQK3ZqYmJndlZpUUZ6NWlNNGl0REpaMVM5RE1XazFUY3RKVk40TWU3TTlmZWpCbjNLQnZoTkFoS09JMDFSU01TQ05PRis0Z3YzdVo5NjM5TWpuZ01tYXlCM25DRlBEZCtnSzZ2NTM1emhTRTFJMmhjS29tclo3aWxUaFpWbGlSbFZrUUR2VUhHSUVoV0oyZTlRa2FvU1g2R3J5SmxLVDA5NmFhN2Y5WWtBVElDOFJGeXBsT2tTcXFrT2lRUW1XM2NmZS9EM3pzZml3QUxnQVJYSWc2RVR6alJQSUNCSklLdUFUc1h5NGhVRGxRanBxckZDNEZob3M2SjkwNXBGeFVrbE9VNUJUTGEwcWVLMTNuMkYxUnVYTlR1Q2c2dDRWYjgwLzlQZE05TThrVFhMQnlheWE2bU9ESE1NZUMvL2Z2My9oa3BWUmFxV0RwZ2xYeDg3M2RRRGNGYW9yRk9qV1Btb2NET0lMRE5QN1hmcS8yN0EwUUNrbmU3QXR1ZVA4TEFhaE1YQ0lVd2ZpTWo5b2Y0TGJ2RlVrUnVyaktUaDJRTGxzVXB0cTBsclF1L0w5LzgvTTRhUHVnYlltZXk5Sld5c2wxRFMzNHIyYk5wdEtjRTRuRmlVdmh0bHFPdzlpOHFSclBhVHhDWmZ0ejczR3BEY0loc2ZEODU1NmwzZVJVbEtEZUlOUVh4aVZCa2VzV1YxUWxSTGpqNEFrUHhGcmJwNWtGNEFubng1L0t1WkVCRnNON2F0bTB1N1p2TDFEdGY4RUNCaUtXYXBxbHVSRUx5NWdrcUhFSTZVcDlIY1MzTDdVMEtISU9LYmVpZFNiS2hNS1lZSXdSd1MrRVVrMjV0UGZYeU5walcyb3RXMXBOeFNWZ2hKRkFBcGZKOStiKzl6ZDlVdU9kTWJhOWp4OXJZN2RVZ2xncFJDRDJMZ3RBRXhRQzBMSm5mUWtZS0lCK1lDNTkxWTVUUVBDL1lCUUVJUFBQaDNiZEJqWCtCQVZZN1JlZkExQUR5QjhLRm82Q2dVZENTY3NnUlNhN1hFVXExR2t4UlorWmhpd3dZclZSVyt4eXdERW40MXhjaVZ0eFA1N0c2L2d0UHVYdkFZZ0dDSDlFOElRUFpSakRHOGtvUnp1R1Nabk1zVS91RkUzRjFFM0xUSm0rbVRsRHMyQkdadldNenBiWk5RZm0yUHlZVHFjTDZWcTZuUjZtNStsdGVqK2Y1OThpa0Jna0ZvbGZ4QVV2MWhJczZZcFp1cFcwMHBabE9WZitLbGxWcTJHMXJhNDFkYzFhdzJ0a3JROGhaTThVdHBzdnV5QzRmYmlXTGt6OXcvSS9PRTI4UlhvckRVZ1hKS2ZrUElLeUFnblQ3N3VlaWdzc3RUR2wyZEJmZWxyZlR1dEFJMThRMTVSaG5aRGs3QU5sczZvcHZ0eDNxQ0V4RktDZTROalZtSnBGOEQ0TVl6aFUzc2o0OG1rL3B5WjhYd3JkZ0ZmdU5kZGJUbHp6MFV3aTliUHlEUXFEb0JqZW1nUnFqZGJHTmtrS21tRzVHS3FnTVhDQ3BQdHBnYVdWTmV0dElKVlJWRTAzVE10MjFQU2Zyek54QUJBRUpOVDZUYnpqTHdCV29DQ2lFZC9sQlZzOUQ5azd4YzY5REFnOXNYTVBmbmNQYUM4dURJMk0vV3hpNnZYdmQ4VFhod0FEM1JYeGZWUm1GcTNvZTkxZkpsZGFFMnBOTFRhMnNZSzJJQkFjYVZWRk1ad2dhWWJsZUtFWmJTREppcXJWTVV6TGRwVHluNjh6Y1FBUUJDVFU0cmI1Q1JZQ0wxVFlFclpud2tVZ2lrUkNSaEVGUmtWYit0YVlzY3pObElXZFpwb1djWFQwNGpkaGxPZlBzRWFZU2Nxazh0aW5DTDhEMXkxMklNSUEyRys2ZFJGUGhqVnNNWXgvWjdSOUpLblBDbDFZMisvalFGd1B0eUNoQ1B6Z0NNbVR0Q3B1OFZvUlc5YmRxa1UveDZxRWlOdFpYSlB1aFdHUlBMYkgzT3BMV3hLQkU2K0ljNW9XVkZVUjgzRHQ5MWJjMWVKWFlydEdid3puT1ZkTGlrSW82UGRPMTFLZ1dZeXRSbXo1U0M2RnVxTkZFZFhDVXNOR2ovelpEU2MyeXplZ0pQSFg0WHVXVmdoTnlkcmxMdlk4OFdjTVVTK0MrbkV6bVIvUnJqWlhtclVrUWVKZUkxY2ptcUcxVEZJblh0VGlSdUdDdVJGOENrcU12UDNpT2owU0dxd0l0QklTL0EyQklCd1NVU1F2akU1dkxERTQraEI4OGhWTnhvK0MrbURYWUlnazhVeUdTakZNK2plQ2JEYmhISEpFeXV1RXRVazE5Ky9SekxjWTNWS3JjT3kwazlodSswa2M5QzJGc3k2STgxOElrSkFmeEM0NUVYRmxhUmlxS0ZseURhVkpxN0ZNbVRXQm9PQVFSR2lEUUlLQ0FqVG1BNElWQkpHZFhzSkI2NDJPRDM3bC82NFZJRkVTU2k3QVJYM2tvNmtWWmFaTXkvV2FUbUd1eFRUcHR3WnJqRXExczdKV3h6bGZ5N3p4bDZvc1JtZGVsT2VlMXJhVW44Y2cyTk1FWC9pT3RUMHdHQ0tJNEdBMEdERVlRQ0FLdVVVVW9WNUVvb24xSmpGVXRCaFNmY2pFa090TG9SK2wvbFQzQURFVjdiRVlTR01RN1ExWDNTVUlCTWlCa29GZU1rWEwwcHZGVU5saVdQVmhFOE91TDRkK25QcHp0UUhjY21EbEdpalBJUG5CbFptUWhFaGxJTXlUaEFxbU1GdGFqQkVyQkZocGtGVkJTR2dnN0NLaFFpck1saGJqa0tNQ0hEUElOeUo4bTZEcUZHTHVMUzgvK3dUdEQzOEpyVlJoZnNzWCtJWWZGSlJmNElUbEh3UzBBb0tPRVRhWTJBV0ZReGhPbHVYWDQwc21NRXdsU2lva1JxYndRbjBOVG9yVThISWxlTjlxeWF3NzNuampEd1ovSUtBT1NkRTdNNGpBRFVJRlcydDhDUXBVNVVEMUpSQVVTTHp3VzZCN1l0Q0hVWVRVSUFpMnB2Z1NGS2lhZ2VwSUlDaVFlT0czaVFZVFRNc01Iek9DQVdZZWEwb1FFQkRJb0J0cStOZ29Cdmpmc2JJRUFRR0JERnAvUXZ2T2NUNU9HT001N2o0RUJLMURnWVJRQUVFZ0tKQjRiYUlKeEFzMEdMenh4eHQvbE83L01QekpNemhkdGxNSVNLaVpEcjBmUVB4VDdBTDhVaGtCNngzcURnU0FBRFlTSkNHVTVqcStnaE5vQVhSNGUvd3dxT0lRUHJEL3Aza0pFc3NrWDVYWDJic2c0ZUJUeWZHaE9vOFBTN1ZLcEJVVlZlYmVDR2hZM2RhSmE2UmFPbFRWN1ZnRWdvbURxK3VaL0tJOExlWEhLUzNuQjUrUjM5ZVdQQ2toaVBpR3JjbWFOR2ZuNE9UaWxoUEVTd2k4VUFRUklCQmZDSkJna1lDY1hzV0N2S0JDUUJCZ1M1YUs1UDhOcEtab0x3UndIVmNMbEVRVGJ6NWxjODd2QitJUlB1VksxS1l5bGw4NTJ3dUFqUURwVlJvSDlJSUUzaWZ5akZvY3B0MGdRVUQ4aG83N2dJN2VnS2haQ2ZJNDdFM0M4T0hMajc4QVdJRytGU2M0SHlCaGgxa2lwa25JS0tMQXFHZ0hwR0syYkJ4Y1BQeWZDWW1JU1VTVGtwRlRVRkkxOFh3c0RhMDRPbnJ4RWhnT1hHVWN5Vkp1cGpHYklYUE9JcHVWaloyRGs2dFYvN0ZjZWZJVktEUkpFYURPZERQTk1zOWlLNnkxeGpvYnJEZnFmLzV2azgyMjJHYXI3WGJZWlkvZDl0cHZuOE1PT2VKbzVocVVLbE5aUnExV3ExTmRSUzJxYW15R3BZQ1ZOV211M0pzU0JTN1JJZFlaQi9Vb2NZYXhJbUNwS1dWV3JOZFVpMEpDS0NoUmtoU3B6ZmQ3ZEFCd1BUYXJNaGJaQVdKS2JTVkxrNVhIZ0Q2ejlSc3l4N0JCQ3l3RTdMRE1jaU5laGxSTTlja3BLR3RQVFVVV0t0d0JzOFR6RW95Z3owYmJIY2diaWtUSEpxT1NJay9mUk02a25FRThRTElvL1pTUE1CNG13aFNZQnJOZ0NSd0xKOEZOY0NjOENPK2dFcWcwcXAxYVNBdW1wZENLYU9VVEU4RkJSN0QxTnRubFVMNFFCUXVQa2xxYXdnbWYwK2wyWnAyZCt2ajdmb1BEWWRLUXU5M2hiQ3ArMGM5djd1RjdKWDNlclZsWm1Kc2FHK3JyNm1ocjhrNStVaWZ6L1p2M1ZKT1FBQjlIRkFMc243M0tmNjc3MTlFci9PYlNzZVdWRkpqL2dpYy9Ka282QXVudjAveU45N0ZSRFdaV2IyNkFEbkJYUndZZTRtRnFvTmxwaS84MU9IMkM4K2ZvemJ1eUVaTzE2R2tuSjhvcnovSm42cUxML1FIaEZhZElwQmVwYVN2K08rbEk1Ym96L0RNbEw5TGNWNGk3cENLS01xZStsd09SVWx6TlFHRDZzckgzQjBKeUxTSXRvTExndkU5UTFhREF2SGtkVlBrVlpPdzA2TFF4ODUrbXFlTCt2aUZxdXMwczA1alhYTCtSb2lWZjJONk1wMVNYZVBKZEhNUkFZd0gxUURCSDFGeVBhUGhvZ0tLWEE2NzZXZ3VrRHQ2aWdTTHZRM2t2VHkzdFZXcUVWVlhMczZhTHI1Q1lvWTY5SXZCY3ZrYzdyd0lVcjZaTUhSdXNScFh0REJWVm9RRkVrOUJ4d1VGN2I3S1EwTyt3SjZZZjJxQ0YvclBzUHlnT3hWY3dNS3RZaWFFQ1UraFFzZERianRVWWgwQWxvSTEwUjBxRmh4eGsxV1grWlBvS2FOT2tTdkcxYUFVWGxhczdXS1ZtNXUxWTBwRGhmTFVoZnJkalFzZFo5TXpMWFBZbHVJY3F4RzVURU1IMVFLck1vVUdQaXZaZ0s0NHdzS0FNbFQrbVJSVUR1cUZzcTY0Vi9EMXl0MUtEQVJYRFdJTVJsUnUzY0lqQXBSVThra0JKQmlNRlBxa0lTRU5JK2xKRW4vOWIvWXZMWWhaWkVnZFNJc2hvaFp3a0ZDU2pKQVVWcWFoSlF4cnVKdTN1WjJRUGxERlZtalNvMm0rSzdsaVBwbTdjYWRqcWE4STlDQTFlNEFrOHN3WWZwRm50eDluV2p4b3JYY2F2YU80NkVmLyt2QmMzOGMxaUcwOHo0SUZzeFY5dkQwS3ZHaVVhQWlFTnRRTUl4S2VEaDgzZkVBRDlkelphZ3hyNnNDRU1kWnE5OFNTZ2swOVhLSUwyVXRjUXRiUkIzSzh1R0VNVjRycWoxa0lidlozQzU4dDFaTFBXNzBFV2hxaENHK2NmYWh4djI0VDlBWmFoVWVWSGh5VnBVbGZLWnFKRVRPMUZVdkJlNG1DSzdZL0dndTMxK0VzY240QmRYQ0NkSUtZUVRMUlR4ZWU0c00xa21GejJ0emppSjg4UWd2bkFVTmdmT0dYVTFEdXQ1UjlFWll1ODJTT05sR3ltSDNXR2xqTlZrMThRSnBHMTBBelZSbG91V0tmMEh1bW5IQ0dKY1EvczlieURkK1pUc0hScVNPYWlhcEdRaWFSMW8ydFNxZzJ0aFhKd0JoS2FsSmluN3pwU2RGR1ljK0lsdHVyTU96SDVpMUVxOTUzcUV6Ny9JM29HNVgzYms0eC9iMnAyejlFek54Um1NYlhjNTJkeDJlL3h6aXhNYmRaRHpteEVkYW10WHNVL1dxdktUYkltNVptajJINTZEV0JEQk1hQXFzODUxeEtlbGFhbXZuQURGZW80UjBTaHBocDdvY0txNDVIU1hIZVBCMGpCNDN1WG9vZHFFdnpvMHZ3aVNFUnhIM2ZDV1ZVcGg1Z0xab3ZYNHFWWGl1cEt1UlN0cTBud3hxV1IwbjFTU2xTeXMwMmRuRDU2bTF4UHVPUjZ4aVg4QWlNMGtlamlYVWJWdGp6SWV5bk8zcWZKSFNVL1RYYnNiTlQ1KzFmQ3AwUmRIVngyZFhFWjkyQ0UraElaN2NmaWJLTGx0VW9sQW52Zk5jQVYxeEJYWENOY2NZM3htYXVhOFBaMEpUWmFidGNVVjEwelhNVnpHS0dGUkZxTDgwNmJXczBVWHlsdzhMVVFTZDRLN2UyekpySW42UjNuMEllQlRYQWVmVVpTanRvWEFQcDJwL2oyRXVmUkxwSitoZmJ1TkQ5QTRFY0k2RlNWUVdkM2h2OUE0TDhRb24rUFU2Nm1wcHJNZURCMzVjK1BFRUNnYXNJSUlOWUhTTjhCVDRDbUd3SXQvd1hhZlFGb09DR3crSVlBa042KzdNaHFnb0RLSVFZZDZRcHJxMHZReFI1dWhPMjNTN3RhTU04SVNOaWZ3UXpReHNJSmxnTWp3aXlSakVuR1JUdkx2SG9qRHVONGFtc0p3NHQzSmUyanYvT3BXMGtJSVFTS3ZaVVFUQkJDYVlpbENCdkxsUHloUHBFQWNkVWxRV0NOc3pFN0ErODdBb1FxZHhmTjJmTHNmVzNwOERYTURSK21EN0U2SjJpd0ZZQkVrNmNZY3kzbEtwV0paaFFJZ1FNT3ViaWFnTDhuVld0bnJXcUVHSFJjeG1qdGhHSGcxckh1ODgwZERGc0doLzRsa3VuOWtJQWwzZ1M1YjBGcm9XenJUbWxvV0VsdDM5cmtwS0RzM1RlSEtDTmhPeklhZUkwV0kwbUMxOGI3aUVFaGMwbkNLSE1qQW1HNlFFOFA5ekpCbk5Rd2F1QnFTTlR5L0RrZmtvUm13NUk4S1JpdlpaL0JJQkRZNG9JTHdTRnVaSXdTQ1JXU0JDQXlUUEtzUFk3KzJLK0ZxcmZua1d3R0todWZ2WnBJY29ETEtBdjAvSjdkakdMbnkwOUIyTy83SEwwSWRsM2loS3JjblEvNUtjK2djTUw1SVF0SDd2UUt2ZEkwcXhZb3ArNThCOU4rOHI2WjNNc3o3Z2FRSmIrTW5yVW55VEcrdll5QnhwS2pva1hDZDZCcFRWdUhZdFBvR0RYU2JPYXFlVVJwWEVoMGdpeEl5RGZERmR5ZVMwMTBmbDR0YXRtTjZxRkNWcHRzRkxMaXBNTTI5clhtNmloTEhlM1VyY1NrMThPUTN1eUVqRGswMlhVQjV4ekNIYzFXdGw3YStFTHVGRWovYmpNYkp3K1ZaK1lrR1dDQ2phbzE0UTdRMUZBdzNZenFWQkhaREJMbEFMRno5cDRub29vZ0xNMzRLazNTUll2Qi9USDVmSVR4T09jQkxmV3BaRXNQMlZMZzRZRHZmVG9FQjVsVmdnVEtLYUYwVkZPUis2Z1YraU1XK3U5TnlEbzVUaitsREUwUWhWNS9tcnE1RGlpbWN1ZkhNVGVIZWN0b1d4Q2dmMmJIczZjdmh6THorL2tIaGlYWWdBSms3bUFJOVkwdnVuSGoyL3VNbEwzb0RHMUxuV1Jwd29hK1duUzkwdHByaENSSVMzWlB4VGtLclU3YllnRHNnSWkzNUpDZGJDNWhYSzZwTUJvZlhEZUVvVzdSKzNwQXFmazFoQ3l1Y2ZPWU43LzRzd3VXYWJNbGJaaGFkck1ldFpEZUtLMXZkMkRZV3lLbThHR3JoS1FydE1TNVpQZnFuK3NBVXN0dWovckg4UCtQbGRwMk5kYXBhNnF3elNGUGJLN1JDY2pxc3RUWkxOQ08wZHhzYXdZdTlRTFp6dUZPK1dkQTNXQjN6aUtXNzJEcWdheWovQWZ1NjBQcTFud2J5NkZZUkw2UDhKVGZqVVpTVFREMlc5eW9keU1Ea1JJTlZaUzhqN1VqUS80QVNPcUJ6QklzZTBaYkdETlYwWlB5QzFrK2hsbXp4QzNwRFh2eXlVSVY5NnA1OHo2cWFETW9DVkI5VXJteEN0V1BYTXRlWnp3M3o4aHh2V2J6RERsS1BJSE0wV3U3VmJTK0E2c1o5R1RiRWNJcVppMXU1eHE0MFJyNGtzSEx1SEp3QWhXZ2trVWdaRFFkVlZybklHa3hveXBkOHlBVHpKWVlLU3EvRklXWENwa25OMGd0SkhPODRRbDJ3Q0pYaEJja09WSDdGM3g5UVk0cFF4dHZhaDhiR01Fb0RYOEpPVlBMSmRMZzJEMFdqY0hRb21sSjZwZnp2VDhJSitCVWZHUlFsY3NWNUVDaitSdk9teTAzTWRZTXlYbktQL2dUWXdxSVFrU2g1S3dzTXp3WTd1YnQyVEFla1pDRVZBeDlVSG5qRFJ1NlUxUEN1SWlGb2lCY0t6Y3pIS2pmbHBZb0tBYXptU201YTlBUTdPV3V3dUFoRWpPMXovSzU3MHg2WWc3SW5EL2szTjhBbFhjL2VscElCNk5FY2s3dmtrNkdEM2JNd2xCeHRmNkVESGNjWkRJZTVPNW15Ry81Y01ONWs3enUwUGtRYzVtKzZEbW5kOHJpNXQxMVlxTGZ3UHFUbzQwWVJ0bnlvTFBMOXlwcEdNOXJnakRpdWQzSE5HRFF2WFY2UjhBQ3k5VGJOeEFvalorb1NJVjlNMG9PYkJNRTMyTTJwQ1V5K296Rzc1aVNJbWkvVUZGSUZubE9iUzB3SmZnSFVsOUwrTmY3cllnWUlLUzRJZXgyYmJ6Snh5UlIrR1RBcTV0K2s1N08xaEQxNHVJaG96bGVYczRicnB3OFVGbXVOMW40bjB4U3RKa3hJcUhuQWZjaXFGMDVFdHpyc3lrOVpQS3krL2JnTGgzY1BPZThxYW95RU5RazJSS29PMTZCckZUb2ViWEt1djZwNHkvSElSdVY4SlMwUlQ4dmpVUlZYd2cvVk9BR05iK2l5UkVKU0x1QXBUZDQ2UytCcWthSWQ3SWxwNmVHT1pJUXBUdkQwendCU2FLenkzSkxCMlNjR2V2UFZ5bU1UMjljNVRmdGRJTm9uOTM4RmpLb1BoekxtV2M0b0I2U3I1T2szY2t4OXhFRmNaNVFDbXRQNXlzcTE5aEdaMHJabm5zSTBwazk3M2Z0WENZM2pEcTNZK1NKVDhFU0pmc2VBTEVHZTBNdk1ZSFVUZ2MvV201S2N0V2lBajhnVnZvUVJTRmpxam1KYnl5MzJDMGNNb2Yxa2dXUUJ3d1BIR0V1UTBwTEJpSktNMUdPYkZleGs1d2s0QU5JeDNzMnlhaEdkK1ZvMkUrem1XaElqM3pHdWp2cWlSc0ZtZVQ1RURZcjI1U1duRDJhblp4bXltYk9wN0pHV2RRME9DcGh0dnZOYjFOK1UvOU9Mbzg2N1VpbU9NaFJEbjdZVlFKcVdoZ0tHNllhNkxHeEo1ZXlSWTc2Wks2alRiWXJ6OTZ1T3ByWFlRbHl0WWsybDQ3MldvRm9iT25KMkZMVEVsTnlUREtwaXJTOGhac1FmbStZUWErOW15eUM1cFY3OWQrS2YrY2YzUG5aTG1iQnhjUUlVUlZ2R1oyOWlWdTZYTlhWVEhmQ3RIWnFzL2xLcE5KSk9RcG5TL1h4dHNEaDJCU2pDRFk5ZEJJVVEzM3pLbk41Y2NxWk5jN3ZaM2dnN2Y5MUJyWkNuQkFkdDBYdk5IT2ZFVkRoNTl6cVh1bkR4a2JaWFVWUGZteS8rbjU1aGVLaHZwK3NjK3Y2RlE4cktsUjNZMmZsS25ya2R4c2JwUS9WdldUVnZJeTY5THBuNXRvdUpxR0xPVlU3dFp0SjZHYW0xNUZFemcvdjNmdjMvdjI3MExzUC9NUjIxTlJvSkpsa2NyeDNrRTlyeUpQSlpPZmpTVTBPOW5IY3NsbHVoWTlpTElPeFpSWHFRWXRGM1Y5V05LaXdaQmxaWHBTMWFjRmdlVVZac2JWZER1ZE01RWNhcllxY2dIUGtpZ1o5UWg1VE94Yk14UE8vRHZ2a0cyV00xT1F4TmJUM05MK2g2Ry9XTkZjMmVQUElQQjZXLzhUelJHbWw5SlBTQkVLS2VWWTJSWTZwS3B4azhJaEVudXRhczFnaTlDZ1RhbU9VS29rc2thVWY2M3VpY0JBZXdpYVJNVFpsT0Vwdmk1ZkNsakZubEVLZWZselkydDNZS2ZEdzlVVnE0U3JQcXVxdTZ1TWN2WWNxcy9IRmhUTHFxa2VlL0wxckcxb3FhMFNSR1ZOc1VXcFJXMGFuMEpFbm1GTlFJT2gzT0R1NUdSczhHMXhsVnIvOGJWVnR4ZFUxN1MyVjJ6UStKZVU1T2JlVTB5VzVqVEhTOTY0dm5sSytJUUk3NThtN1FncFo0YVNjaFMzU2VMMHRLb0J3ckM5UU9BbVhxQ1lSL2VPQnNjSzQwejNycENnTUd1VlVvU1JkcFBYVnBvc2t3cWxLRWtsdllNa2tLcVhBTFJnK3pxUWVUNzIxTkJWcjMxZmFVTllzSVZuck1taVNYOU83aFBZODRaeUNBdUVzdTdPTGt4NzNpOXdpR1VYWGxwY1UzSlk0SllFcTRKUGJvM0NjNEtyc0lFMlBYMW9vRGdUbFhjOC9GRnp6NGlMRDV6QWNOdUl6N2tIZW1iMW45dWVpZFJmdGNyc3M0RmtoMHBYbUxuaEI1SldQNW5NRUZoZjJHUjFweER6T0ZINWlkcWJqanlCNVBmWThwbllpajVkTlNveW16NzNXNVpaK2FWRytjcm9sU3pWUVhOcXZ5cXdKNllKVDA5UHBORTErRFBYa1A2NEtQMzBwMjJSaWxHaTFqQkpqY2hsYlg1T1BPWlhMMnMxakhXZmtHaFIxaDl5YWlrY2JBbE9GQ3pjY0hyMFpHbnBxZFBTd1dUZU9WemdKRC8xNTV5VnJhbU9WS2duWk9yMmZYbjYzaWJaaXBEUlMyS1NNbTVNK05hYXdSRDZRWlpIUEtNeWZLazBmOGd4RlcybmZVUjF5R2RYMXZaVWVQZVJoNjhjM1pVeVRGUlRJcDJkbHlRY0tTcWJGWkhnMlJOSXZVVjJ5S002TFZsbzArdzcvbVRubzhidmo3OW1scVYxY3E5Q1BWM3QrZHVjTEdwc2F4YzFmUmRWM0tiVmptMlVEQ0cxRGM0UFFjM2ZzcnVldTBEVHVHUThQOS9oNkdvdHJoajNEVzNkditKNHlNcUwzbngySU82cWJ5ajV4citSdGE4UkZjdlhQVDduN2pZY3lOdlQxWXZELzF3U2gvc0x0b2ErOXg3YWZrT0taTXg5Qmp5QWlYL1RzNlBibUF5SDR6aVYwRGdXNzZnSDRWenRYTXRpa3FHMXF5N3J2elpvdUt5aVF1Y2tLSXpJOVV0c2lOcHAwcjkxdmNJS0lzOTJNeERTelRwK1dtampOM1RjK29TOWhKQnJvazdRYWVsR2lzWVNsNTBRU2JjNHd5ZDVXSGdlTGZOYUgyWDlFL3BaWnpWR3NQTlh4NWRvYjlVWDM5UERab0NheDBaaVduSnlTWkJoMjk0Mzc2b29aaVVuMDRyaTh6QzRUOGU1OVNReWo5SndhWkpreUsyVVd4U3dVa05MNmJSU2xyOGRYOEpYSEMrQmxORVkxc3h2a3VQR2V6UjY4R3g2NzFUTmk1L2NVWkM5aDExUVBQUEdzdEkvTUdGRVJNMzRxRHpPYjVTTC9STXhRU1FOdXJVb1ZwNGdYalI0ZXZZa1B2VGthM2ZsNzA0Mk5JWGlCcStQSWNxYW8vdFMzVlN2Q1JXelJ2THZSalhROFBtU2poaWpoQ0RtYitqdXI4M2ZqL1lQOE42a3pIT3hrenNkUE83NmRtQm1aT1RyOU9KN1dSRjRQazFZOGZmbXBzNGUwNTh6WTM1M3NFdmZpN1RiM08zYzJPODl5eTI2L0ZhNHorOS8xem1YYnZwaTlnajh0WlVhS1k5dkN4bXhjNE1MR3pRdmhEWnIvYWNoSW15WnJJbjJFTnNleCtRcXhUQmhPNFZLYTFRS09UaUtDcGRFYUpvMzkxQzIvSHhNV2tQZWo4Y2M4L3dqMUE3bklKRUJIL2s3emRuVytvTDduRERCTTJnYjNZdk5pY3B6YnhCamd2S2UrNkhSNTAzNlBSQXRNSXZrRGRZUi9wWk1NQ0l1NUwxZTE1cHhMSTNBWkJyd2hJaEhQNUdaU08vTzNwaEw1REorYThLc3JQNHZoRUpwUGxUMFRLYnBLZ1RtTFd4ZWZ3SzAycDFWeWRDbmRUK0RieW0rN3ZxMzYrR1NjYllnRXhDMlBTMHhDR0NMWktVcXlKMmRNV2lqTkV4RXpxMnl3K29Ibm5EbytXbWsrVjNodWJMZEhmakkxYlVyYUplY2w5eVhuS3ZUczVZL3liK2N2aFdhUE9tKzRiempqam00MGo1aFIreGZQTTg5amU4WTZLd1J2aEt6TDNEL3lIVFlqanhSLzlVQzBNNFpETkNhbWs2VmRuZVhDTDNnOTRueTJadUs5Tzc1UmJvdmhFcFAxS3JLWEpGNFh6RGdtdVBBNmtHL3kyVzhKUFJOS2VQQW9DTWdqZUtXSGhYM1RsSkswMWlkaklMYXNQSFlnSThOV2xKVU5xRDJIazZLZVFpM0t5Nm8wcXFsVG5wY243emFabE16THp3V201RzdsbEMrRFRPUnhoOFJ2NGlRU3NUOHdXZC83SnhJNFhlSXUwb2RvSFNreUR2NmQzQ1hxZk1MWGxIM3YzZTFlZWxDYTlhSXY5Mi8vNE5UTFBtdHNqaTgyeU5kM25mNU96NTFlamRkNm4wQm41NmZDK1B5VnBsdC90ZElsa2tFOCtCQVNjYlU5RUw4eU1JdERTWllaS1J5T0Vva0lqZ295SmhySmtpempJclZ4Y1FvNGdVRVBvdUZxbDlPUHphTWxSUkd5MkNNbXBFMFFDMkp0bldOd2VIQnc2RGtnWnNocTQ4N2lXY3pMajlTNkNwRTJsSG9pL1JMOXN1d1h6eStXRDBsWnJqeXoyZVhPS3RGeVRsZm1tZ2VMc0t2ZnNBS3IvOHpubVNoS1VxcEFRRXFSbWlKNUpmeGtFbzJVd2hlUVVwWEpGSjRwOGhra0pwTkVpS2VSSlpISElUR0pIQVZkajVTSWptanU5TjdwMGZ1dUl3WUZSZ1N1LzNGdC9kYjU0QUo5TVBkZlQwQ3Z6ZFk3cldiNnZyMXBjVlgrdWg4Y3J2bHp0KysvRmFyMFBMbnp6Tk92cWEydVRaUnF0ZGJrcUNnbEwwNHJxNVZKcE55dWtBb1hZMm0rWTE4MDdLWFVhcXBGbVdyUkllWnMyN3BseTdHdFcyUEt0MVp1MmE3NTdKRG9PYnkwb0NpajFhSkxTNWJZTjFRSTJrRkVWcHpFWkxQRW01TkVHY3VLR2JRdDNZeXZ3Ti8yU3RiV2Fha2tUcjBSaWFyS2dMcGRYK0NVMk5naU16Y2l0d3R0TkdjYURPWTBZK25IdnZHKzhsSjlHU01waVZHc2pXT1VKcG5LV0hxQjBkVmhIVXEwTVYyaC93UUw1RlZWVTZhb0ZweVZxMmlFWXQrYzJNSkNxYzdWYnY3T053SzIyaW9yUmFLM2d4Z01KcE5HWXpKWkxBa0pyV042R1ZrRkxYbkRqcnRRdFl0clUxSWFlbVJtNnZVNlhiNXE2V3VJYldqUFdmMVZLaTVYSm12VXJrOGE5NHhyOHZVQmpIQWVUeTVuTWo4Y2hVS2g5NjlERW01eUE2NWoweHNQbTUyUWtKcGFYRnc0NWlrcWJKUlYvdmFoVUQzeVJHVlpzYUVmenVMeDR1S1NrOVBTU3RaeUNqMi8zWG5ucVhkOUtCa0dQOXdWYWlmWDZuUXFsVVpqTmlzVWFuVnFLcCtmdTNGQW0yOURjdjh4SU5zZDdXRFZ5OHZUMHdzS0tpdHpjMCtaUHIxVUNUNFRIR0NrWjhSTWEwMjF0SW16MFJabDUzcGFMTlhWOGZGeVh5clVhajQvQ0luU0ZXRWVnY2JjL2p3RkUvT1IvK28zNmtvd25UVGxqYy9FTnhFVnRYckZkN2lrZ0laN1ZseDRrUFdiekFBamJ1ZUsxVkVjeVVubUdVRVFneWpoa0VBNFN5Z1RqZ2dGSzRWTXNweEVrcEpsQXovWE04aVNMbDluYWM0TkpvZllWSFY4M0wySFArUHc4cm1hblZGNDNDOFA3MldyaWpYQ2dNUUFVWS9MMG5NakZtZjNjQ016eGRCYnNkdTVYSksrakZCR0Z2Q0dObDJMUnZhandoT3ZEUWN6d3NmOWhhWnIwcFZVemxKYmV1ckFLYzhPN2R0eUwwN01ZOTY2MkhYRDZ1RUpYMXhyckhIbXhjNWJHN3QyT0hhWXMvSWFySlVYdEpETEppc3BaR1dGblV5eFZTakpGT1hrVWdMeEYyR2JnT1llU2ZTVFI0Y2F1Q0VtQitlaktTekY0aXJSTitVOHduS1N5TUVrSTV0RE1nUWxFZC80SU9DUEJnNmJaS1NWT3RxUEtlS1R0Rm9SaXNTTXYzQmphcFBQcDdLTXJxZXJkcW8veGQycHFXNmFpVitHRHgwSS9hRC9vSnd0Rkc2Vno1U0xKVlM5TzBmL2h1SW1pRlhyRmFzVkFtSXcvRnovUWZGVlRMK3VHUGdMbHY2c25DVDNLVjZtSHRlTzZKZkNtOG5MTHVvdkt1SVV4Wlk3ZWh4eFJaaFlqcnZZcEJmbFhHNnFGdFdxM1dNK21jN2N3Z0tYUGVPSy9vb2dvdUNtZklGQ3NVVjJjMDJDUUZpcmtncFZwWjFmK1Avb284T0NBcnpqcG53UnhhMzJVYjZWd1g4TkZLN1R4VjhWSThxdll2cXpYVjV5MlZ2bCtqVXg0dkJLU2ovRkZTNVd6WnNiRlV3VUtFWVVBaUlDYms3MzBSL2llWFhla1JhckphcjQ2TWtacnROM3cyNTcrdG8vaUp2RHJ6SmhjUjNoV083WitDYTJPMFZYZHM5K1VjK085RVg1bUM4WkwraEtjb3pOeklRNTFyNlkxRnB6V1B6TzM5WVRDZjRFWnVXRG1MQ0VXb3ZaNmpGbnVUdlFpMENid3hpQXFmMk1IL3lZMGMrVlI2TWwzeWpuN0h3MEpCeWtpUWVIK0YrNENic051emxmS2k4WStRZjVTUmNNN3lZQ0ZwZFBrQ2FnWDdKZGJpZWJJd3puRUMzMkF3dVBtdXl6ZHo5MlBCNm15NzVpd1ZHZXZlNHNRanRUc2NpVzZUR1pjeFFkTjFrU3c1WTlPWUEzV3RxdUFGQ1NHenFtcFdDSTZ2QU9zZW9JUkVNbzExZkFZYzFEQURFZ09oQU5BR0tVa3B0aWNFVk1ibVZXWm5kT2lNd1ZqOXZpYzd3TFBMcVFMa0ppcm5kSktqbTZTKzFaSmpuWHBPQndWa3JGb1I0emtwcWppdVdnTkZ5UzlyZkhBRVpBaG1odTMxN0tUMERsei9XQi95LzBUNG5TTVd6NWdhampEUkJBMUptR2xRc21Vbm1YekZaZUpadVNpZDhML2ZYS3dmbXJJTlJXL1RDZHEzQ2s5K244RG1yUmlQSFdDb1Q4ZTBOZ0tITHN0dVRLUTFMUmJneDFGbFRGNjM4LytsUnpvUFppR1p1aEp3OE10cmd0bm1jaGFkK2ZneXFIUDlVVW5lRnB6eHQvVzh2UFBncEovL0xZcUhxMUFEbHVOckV1SlROY0hZTmxWTUJZRlRCeEJTeXFpcDlTZlA5R095MHh3U1lxWUgvV0pzRHZTTnVBUnZFUGhhSk5BVkYwaWpZaURRMEMwU0FUVFJHTGRyOU9PWE5HdDcxVHBDUjc3TDBpS0cxRVZockVwVUZpRUFndEdUQllIWi92NVNaZGU5RkozVXR2UUx0djF0emVURGwzTnRHanFadmhoQkY1U2hDcEJxbHFFT3hVaVJxNFUvOHl5SzBVeTN2N2pPTXhjMm1mcHo3MlJoaVJ1Z1RCYTVDOU9nd1E2SksydlRWemxSdDVHVmIwUzZjKzliMHkxbzVaU0U0TUlUTi9FalVOYStxcWsvSUtuWVVVV2dvYVZ5WUV4UFFGdGRFMUJhQ2txbGR4eHg2cGQxcDNpbmJNUXZLK0xXaGNoUkFJbWVlNnJ5dnJlMVJZUk9OT3lrVWFGN1NqcjlBREdqZVdHOEtVdnp4WXRidU5mN1ArblF3WU9CMTNCc24vUEs1blFMdG5qbWRUMEQxSWNVWk4ydzM4SVJvQ1FmeldTWkVUVm5LMmxLcmdVa3A3MGtTYkxaOVZNaUFLZVNpNmlEWVJXanY2cGo2QjVyYWlGLy9UZnhvQVlaejVzWi9UNkVhdTQwN1JqbGtvVm5KQjQ4cjZBaUV6LytuMDlEd1RWNTBVcVZIZk1pbGE0NnJGUThST3lJY1hsTXdDcWs2SzFLaHZKMUcweHBYMUN0VERHcEl3YWxWSmtZNm9iOU1vV3VQS29FQThuQ0xzUm44ckFPM295dG9HRWR1RnBtV3F5UmplcGtKSjVZUDZRSk9GNVAxWDBQaEszcUJ4MWNJaElxaGVlOGpVSTFMZnFxVElDUVhhUXF2cUZBM1RqK0VEVjdUVDR1K2tGTy9RTVFzcGNJdlN1TExPQWtpSnZ0Mm9wYWZSeGMwQ1E1dkxXRHY2TFQwRGpWL1ZRZEMxR0RHWUlDbEJ6MmpBdkVKQjA5KzdqRDhBcit1RUI0NHpWYXpRY2xEZ3U4cnZ5MTE1NUFpQ2o1R1dTWExCNUdPblkvS0ZrbWp5a3lURzVJc2s1dVNMSlk1VUlnZ2hsVHB5UktPeXdIWDFoUHp0SFYzOUpIWDVDaWEwVDJHa0VzRnhqNHFEZXFPRDlBdU5WaldwYWlORitwWFNXcHlRY2x2Ulg5VGh6Y2ZiTTZ5S0RJWUdSYVlFM2d6ZmN5ZCtIM0Y4dzd0L1BqcmRBOS9hZC8rODg2N0pQL21qOXVPNXh5dnFEMzhEQnU5M1hiV1FBQXZrbCtrSkhaQW56emdla05zbnJKZkduUWpTRS8yaXpUVnEzUDZuM3NqazlRQ0g2enQ5S2hiZ0MwT0g3MmN6eldQYS9hSkNBVi85cElzK0laUitmeGZ2MStXaGcrSEZ0Wlh2WnpXR1RiZEx4MTVzR0pDZkM3QnJPQ2Y5R050Zjc5SmorcjA0clRNc3Z3OEw1eWtXbHZpdVVLU25QWkE3R2dVcWh2QzluaVFndlUwUFM3STZlWWlLam9yZTRHVXlxMnBvcVpRV0c1cjMvczFjNnJjcFlrYWp2M2kzcjdnbC9oTHNVS01sT21wMXlOalFqRkJ2YVJURVdnRTBRY2JUNEpLek9kVmpnZnB0eDBSdXBpOVFTMGR6bFBHQ2c4ZW0zcjIwVkRBNWc2VHdjRkFzcDNJVjI0bUdqRXJWQ3JRRkZHV2hxM290YlZoZk1nNldJOEJLSmxWUXhLVXJ3TE1xVWFtaDlheFZaUy9VQ0J2OHNCWkYzcGxvaUt6QXU3MWdheFZnbmpDVnlxbFdWZ1FVM1YwdUg0R2t0SHpkcUVUd0JUK1FNdDdNZU53QktvWFNJYmlxVnpEczJLZzB5bFdvcVI2YVVlOTdyd0VGQ25MQkk0RElCajJwU05IU01peHRDQSs5aXlrUG9BaWpxTGV0YkhVd3VZckpEVlZkRm1pa0N2UkllY28wS0d0Q3ZUMXpKUjJDbWF4c2dweXRjMlF4N1crcmVpMVR5dFh2bi9iSTFGN3NQWC9tTXRKaXpieWFYclRiT2s5N09kNk5HWGdMWW5yMXFaeFVjc2dFQ3M5VitZSzNZbDdGYm4xVVNSdUJqaElJcGZUejB6WXg1LzhJRVlFSTV5RGJOYWhpYmdBZGJpaWJ2bWM3UTJQMTdrSmtFaVJtQUxaNUQyVHVpSFJ5NHdab3hVWStna0xIU2poM2VySTJQWHZiQXRCNFl3YXdaQ2w4OVpka2pUdnhZUlZUdHcralNiUVRBUldMVEVTNzlteEZkcndCRHF1eWdGM1l6ZExrLzJDUDBQdXZrWEFSQndUcm1MS2xma0J1Vk1uYWowYVJZUkZDMk1POVhRUFE0ZWE4Qi94d09leVdkYjhkdG5BS0o1eFNPai8vaVhyaDh2VlJQejVCRzR5MmJIajRHN1FTU2RFaklaZVVueUVhc3BTWWQwUjBjYk43Q1BOSm1ydFBpRkw2eXNYWGEwSDBOczlFbEllcjIxS0p1NWRuQ01hQmM4TGQ3ZXoxdUIrZXhpZmU4NzVyNnpLTnJaSHJaTGZMSXFZYXByd0NEWnFyOVpiUHErS09lUTV3OHVPQkgwb1dlWForR3dHanJoemdvKzR2aEV3Q1RRSUFJY09yRmdOUXd2Yy9hcHdKQkc4QkRERFlYREdQN29TdTFYOWpNTndBN3dCb3VKbWczdGNNaEM3M0NvMXdZZ0VSbjhWU2MvMVVRd3YyS3RXbGVaRmw0aFVhZXh5YUk2SDdXVXZpaFpDUlRKeGNwT3VneldTUTkrUmxpVGxnRFRmMUdoT0FUVUtyTktCMnZsL0huUlF2UkFtQUdyUUhLWE9JdEdzd2M4ajB6amZMTzRBRDlzVDd5MVhEVm9FSXIwQ0Fzbk9yMmh4bTdjOEUrTnc4ZzlOQWExdzFpQ1hFaVVnOUswR2x1T29Fc0FaUjB0bjVYRnV0NkRJUTFxQWhNMldwSG1vTE5qbWwrOWtEVFhSVDd6M2dNWFBIeitaSmdqTGhTVk5tekhOOEs5akNySG5DUlEvTjB0U1VPSy9BRTBWZCtveVpmOTF4aTc4N0R6M0tyNC96NStWanUrNVB3NUc1Y29xdmRJelVYTGlIdTh5eGpsUHRkSWpUcGlwZ0d5YjMxcUVaNmJ1QVVLWHY5V0R2UEZJeXFvQXpKS2ovV0tuS1BVUjA1cWpvYmVlSmJ0U05ob1BrYUd6UlhmelBkRHdEOFhMRFNBRVhHdGI4SmwrOGtoeWlydy92OFFrU0lBTDhPeVFSRklUV0UrSE9NM2RGdXRHYXhPdEo1d3RvVlVuRnZaWnpOZnZVYzhaa2lqMjhmTlMyQU1WWVMvN3RoSVFKV0FFL2V5TGNKWi95eldGWlQwUEpyRHdLWTkwbitHMjhuOTh5VkY1OWZad2VuMEFHQWtKOGdHcTdsbzJFVmQwdFpaUzZYQkZRdCs0RktBRkdHSjB5U3BXMGlMR0ZvNW9nQ2t1dEttb0FUSWk4bjhrYklXQmpFNjQ3M2xSSkJPdXd4clVvOUp0cWJtTlRKVm1OaHN6V0lidHFHUVkwNWR2TmFkQ2hIWmVjRzJxREpicVlMMURJb0EvOUNNcktQWkJicUtzRktUaldoallqaFFnb2trSU5mK0g3ellvT2lCSWxKemg4VE5WNElacmdNSFZiV0Y0WkpYdGcxKzNqZ3pxaUtJQ0FFZ3NEMDYrWGFrTk5zY2xaSWJPZDdRQ1pKOTl4ZFkzbkp3WUVyd2lhSkR2RFRXdm5nWFFQV215aTFPRUY3a25LZTlveGhadjcra2dlbi81cFJpRzh5ajh3K1Y4TERXQzNKZ1NKVWQwTTdkSW5MQzRpQlQxK0RZdGZtaEFCeE50TTNyeWc1MEczWUd0by9UN254eEFCa1lqem1iUWl1L2oxT2Y4VEdvdGRnN2R5WG42NzlZN0d0NXJQQUhyYVU0dzQwYTNJWlovVTBSSnZMRGR1QTNjbFB3WTRUV0F5Z1pUZ25NT3BYeGdWVFlpODE4bTVJRllucU9CeUJXb1NxYjZxZ09ydWpzZFFjcklYNEp2OTJPVVpiTVAyMHdVVlppM0diZ1RDM0FxUnVFNHBWdTV5QUV4ZzBoS1V1V0xXbnVMOEljL2g3TXJuYTNlYkFIQm1SRUtpS1Q5bWtFeURFT0pEVDJHQm0xRjJCU01LS3A4V3YxWGN2UHdPRzRNbnBlV2JJT0NBT0lXV1AvRjdVeUtRTjI3OVZuKzZWVzgxWHdnODFBSURMOW9aTFdKS0lGUXh4dGdIaTRnVytwdmpzMDVlM0gwQ3d4bHBmeVlrN1VIU2VFZGJaVXkycWx1dlZjRjJDRkJpa2huNVFsUWtLclJXWWpIQ2lqdm1GQmpqY3ZCYUl3QllYTElpdUd3UER0cEF5RjRFaEJwZ2NvalpHR3BqcGJiczlRYXkwUlYrYXFqdG9jbzE3SDhyZUxaOEt5TDhJSkFybUh4TXVhYlpqbTVHL1BCdEx0R21iM21keG5qZzNtcFZSWVg2TjZFYnVzb2Rjc3BGdFl3aW03NFZuZE05TWJBN1VhcktLZ05adWxEWEtyUE1VOCswTXlzNU1sWHFTbWE4WVdPbU5tVUsreWZVK3JvRDhxZ0tEMjJhVXF4ZVhrS2pyYTRxck81b2E2M1VtS0taTlFqa1lDWFV1WkhkSnJlVnF1S2tZMGlpNmdSV0ZIeU1LZlVna0JPc3RZTnlQWjVObmtvbVhUK0RKekhodEltM3lXS1AzQ1NIVWc3QUVMWGdhNVhMZXlrZjUyMXlrK1RidzlRWE9aNTRQbDNWMWsxTDhtQ0UyOWllTnFiZUQwYjRFWDQ4NVZhOUV3UXpTSFpRMVZMcG1sNHJIMTJkejkvWUtuMjlmRDhuczNjQi9BWTdmTDU4S25XQnlpSXNMTGZWazVyS0VzYWVPWmcwVjhrcUZwMmpCSkU1YWdvbXh5blFKKzJkZ0QvZ0RzVUNqanZLWWNYMlllZWlDUnpocytxbmVxSHU1SmZVaHBYVTdnSzVDei8wM09qd093QkhjRWhEWHBUYjNDSzJsRXJUSVpRYVRPakRoQXdoRjRxNzA2R2JRVkJZSStxZWtPWjJ2WDhFL0t2S2wxMUFLZG92aTc2QVA3c2x1K29yU3VJTHJOeXFqb1JrZW9qM2hhaEppR2d2c084aUN2aWVlUW9UbU5COUZoM210b2lXandmelVNSXNWb1pWQWZLc2tIT1g5NHlQYmRpbTFPZER6TmhMZ01mOFpsVXNVOFgwUTBGYWxSb0lsUXRhYTRoTjJBd0RTaG01TjZ3am9EVEhDTEttWVdidVk2NVNUMzFhMWl4aEh5Tkpyc0FLSTFuMFNDQVNleURUNFU5eGRLTjY4ODBSOFBQdCtINTZnNi9neTFOd1M5UllNUFVWSjU0SHpTZm1Bb2k3eVJ1RFBUY0RSeVJ2ZG1lVkpzbDZrWkgwY0taNitYZ3pyWUI5R2dSUDIzOGdldk1Dem5vT0E1U2JxL3YxY3BwL3lYOXh5MkFLcHhsL3FUa3Zjc1dtYkNUeGlyS3lxaUpaaFN1RzVUMUl2QWVJMzBrdkFZWVlUby9xdnYzUjBIVzJpUFcwVno1OFk1Qmtha2xma1JHZW80ZkRrdHNDQ2lpZU1sbFNiajdwZysrbWc5T09oNTliMHB0SFJBeWc2YWRQMjVZUGxVdEhlMTc4SkR3TUZvaVU0aDRSYVZaSWtXNHpGTG04SVdiY3k5Zkg3dkVKeks5RDJURy9CZDM4dDg1UGhyV0kzNE1ZUWNiZDd0VWhlZWEzTDBERDRkbGcxN3o5WHI3VFF3Q1lzWWFqNmREeG11dmVNTFJqdlNjUWRIRzZIKzhRSDNuSHU5YjhIeEY1WG8rSitldVVwLzRmMm9QaXVLbWdtak9lRWhJMFF3MEhqZ09vajY2VFZNUTdBUDZ4Z3FFTVpEaFZIZ2N5MHZKQ3l0K1c3SGt2UUVBMnFvdFFxNjBCUGNMNUhRSGs0VVc1S2NHZHhOTDcyeGtOY25aTjNtdHZCNjlERUpCNEhXRE4zZ3FwMGx2eVo4ME1hRmZublExcHJXdnZCQU4xS0FNdHVxVG5ZRUczMm1MRXNHZVpTQzN1ODFzVTdmYmxHU0xQc3p5NTBubGR5eHNWNytsWkhQbDBJVXJMQTduMHVhUXhiaWpWcHRjT1ZTWHZYM2lLWnpoeThkdy8zZlZCS1hVMm9OYXVIZ1lhTWpOa0NWTE11aGJGakM1VGE3blBqRktmc2lJSXJzTUJ6TlBRVmtXZWh1d1RPY1h0Zkw5bUVCYkxGWFREOU5hWXY3c1J2Y0Q3ampwZ0h0YjhyQmE2WHBOU2hyTXh4bUUzZk5yU0NRZUxuaUhtWkVHL3htTEp1R2VOVW9mbFBwY2plZWdQTCszN3BrSE9IdjNqZnJ0ZXpxZmpmdGxNUTlNMVhjdjdJV0pNUStZTktIWStpRUtldFYzSzNmK2M4YzQrTG9KQUVLOUVCSTFRVjRUenJsclhhODMyRUZOMjR6NjU5VUtJWGxaZHNnT2ZVVWxQcGFzeHg2OVk5anVVcWRGTHVIcm9LeEk4a2k4NFYrbWxPZEZ1S2wzNVgyeC9Uc1F6aDFKa0hLbHBKY3l1ak13UkJUY1ZwRSs3bE5pNGh3clY0d2Jmb0VlR2EzWWJuK2tNMVBkbFgwa0ZONUFySWVkZFU2MC9CSzVlem5oeXpSMU1Yais2UmxHVlFSR1JxQkN5MnZGNjVXbm9vMUZTQ09RVXVXL2pGbEpiaFZVV0FtSkJvZStLMWRTTUloLzM5YlpaMG9oV3JDd2NXYU1JcU9UR3dsenFCMFh0d2luUSs1NnFzK3Jra3F3MUg3QVdoYm93Z05VVXBkMmJHZHF5R3lXYWQyQ1VlNU4xSzEzV0JiSTZWcTdHSTgrTkE4TlVEdTlITnBtRGtTTXZFU21XM1NBSmFRbHJBQk85ZDFkakVGSnpzRzUzckEwOU40Smh1OEVHSjJVR0Z1MzVUSDVHVHBkNXlzczhEcWw3d3BaaGFhdFRxOFowVWQrM2M3R09LaEdOS29wWEdFUk5Ga1J1WlFTM3BIZmV0U3JCQUFQV0RpU1ZVYU5BcFNjMFNBTnRkME5KUkZoVmgvNVNTeElZc1RDQWVNemNPWGRNQVdOT1g2WWZiQkV3V0lIUk1hWEdmQ0g0VFUxY0hBVEVlS09BS3NQbjJCQnc2eWE3bDJCTTFzdjBaZjFMQWhrL0I0aTNvZXNXK2g3dDZXclRQQjcyTzRtcHZPODhQdDlOVFNQQzNKYlZpZE9YbE5LanBMdXo4Y1V1VFgxeDNVMDlLeHoyWExCNTRPZnJJWEh4MDQ0WWw2dm50Q2xKRUxCZDMxNi92ZHd1eHhNMjBoTVZyOWJGZGtaWXQzMXRqOXZwZ0dML1UrYWpIL1pXWmtUeCs4dG1wU1ZVb0hvVitJU3BiQVR2UUVSQXg2citJZnY1Z25KeDM5NjZ4ck5sSDIvRlgveFUrMFV1eVZUWDBGOU05SFA0VUhQaUJuTzhJbDZiQ2x1d0QrQVJXQUVtZ2IzNllHdE1TaVBvby9YSGtDbGdEQkZraVhiQkVpcEt2UGZheEllMDBuQ2l2eUJHNmMwelROVVlrVnp6Y3prUWRJSDN4b0ZUdG1GaU91MjJJckJFUXFNZzNmS3NGQmhGQWZENVlPcFVXZlJ1ZkR3aEgvOHIvZHF1NW0rdno2ZjlabFllL2RPT2M4OUxzdFlEWkQwT2RWR0lHMFYzL2pMck1jbGFaY2hxaTNMTkxrTWZGMHh5WnhnenpzUVE3YTAwTG95S0lCMWN3TTBVOUdRVTJKVGJYWXU0bWEzaUU4VWZyc3RLUzdMM0dHOFlQSmFLL1M5Q3Z0Z1NQbi9zN2oybkRnZmtRU2tKcUY2MWhzQ0VGVzdOalRSRkozMjZ3clQvcmxUUGNWUmxTY0FjRDQyMFlobjY4ampnbWFFZUtvb3E5Zkw3b01GUXZtSkYwdXRma3VSWXFKWkErdTJ2Q0RXeWIwaUtKUlFDb1JTSHFRVnNUcmlhZHBwejJsWjViRSthMlhRSE5ZdXNGV1E0aC9NcVJuaFpzRzVaMEozOUF5SVJnU2Q3Mm9URW0vWnVXdURxeTh2MEhCR3BnYklJamJ0eHdadkdJVDV0Rkl5UjhScFNNc0VOd25TUzh0eVFaZkdJUEd0RmVDbkRyQ25UalF2T0VvSmRBZUpVOVlQT3U3ckVid1RWWENqSXQ1Y05MMHowdEdCaVdYbzNKOGhJVklkZXdOejRSdVVhVlJlWWZZZWtTMW01a3J3b1o3WWUyT3p2ck45bUdQMUhaNjRyY2NjNFZtMUZyeVJsVUZFRlZzZUtkMGVHQ1VCVzRiN0ZjbG9pZHd4a1RSY2Z3aHpnWVpYRlByUGZuVGVvSTgxT3RMbW1GNk12RDBoTzF1cTNaVzVRRzF0MlNNbUJLRXdtNkhrOUU0NG55MmRxNjJUTWNLQ1d6TUU4OU1yU0tIRENBRFZ1QzR1eGxyWWNSTloyU3RndVJMNmVHSWR1bWhOUyswNzRmT3plblk0RnFTeEsxMUUxNXhpRENwL1dQbXFZZGpaTXVldjM0YWdtZkhQY3JvZSt2amUzelZQWUdrTkEyclFoWU5yaDRjNjdJWHc2ZFp5MmtmVnZrZ25IN2gwRTR1MVltVlp5Vko4YVY5TzdMenFZcHlBM0Y0R2tuZEpkVmg5WldlMXE0NTgxTkJZYThlcTl6RGtURUtkQ1ZGazlzVFFqdTZJYUs4NWdxVTA3dCtrU2xxZ3MxTm8zRTViY2lwZzdWZDlUTHZ4RzBHS0oyVDk3cWhHS3B4NEpwTzJVVmE4amc2T0dzbWxxckE1aGpacUdPTTFnZVpBUENqMThwY1FrR2l6YnN2bnJucTRBMm5VK0tJeHJ1ZlJZa2VldTVYVHBxVVNobHFVZzk4MDZpRnlvNG9vbWg3cGNicFdteTJSN3B3VWx0Ym1HcWIyaEV4ajdrZWpvTzFEUnQ3VFM0am1sMDAzV2lnWjhHbWJLenRhR1QwY3h0ZFN3N2FKbDFvT00zYWtRVFQ5RmkveWJrSzJTVjFiMDR3cktockpGVlEwZ1lVbmV0Ykp1Nk15V1MyS2EzYW9TVTh2TC9xYXVJRStOMEx6N3hRVURveFY5V2dIVGYxaENHSC9zK0pjaDM0bVZGV3JZZXF0RUdkTUtxSngzVGdDWkJIYnZnN2t4S2ZXNS80WHJqOG5CRUttbktBcXZBRTZEUFNtalVUYUFDV3dGMjFxNGt2UmpSMVd3VUZVcnZOM2NmV2xnbVU3emhXWkhVcVVJcklPdDdMaGJBOE42LzFIK2tHMVFQSHlKcURTR1pvbC9TWDhBMXg4dmo4dDU5M3Y5Tng2UzJlaUU5cFZ4cithcSt1SXNQK0xmbko1bTlqZlgwOVVMbnVuSXNYSStlWWZFdWpKRDQrWE91UWNWeWdHdjVJNVU3dFA1NDBWZHNJTEo4SXhaaHpYaHNBM3lsU3kxZ3g1a0ZuR1hNVmtNdXRHWnZGOXNEY2xNN1ozN2g4WTk1TVc4QjZ0MVhxVTI3MlpwSTJydVEyQldqQm8yQVhXRjBYTW5RM1o0Smw5R2NqNUhrSlZjN2RxYjlUeEphbW81N2p4RnJMOFdHSFliZVdWcS9tUktHMDByM1FrSGl4MWFxVkpqWjNBZmR0aHRsODNhMEhuRVdGeGltVG5Ya1RSZ2UxOHBKMnBKa2VJWVhybWg3cVFRdTNBUmFwWVZ2Y01Wb2Y2ak8xY3B3eUNTRTBwUUQxU3JucDVTbDI2OEswUGpuelhSTjBLNm1Zd2ltSGJPUnYyUHhNVjV2dDBCTkc4V0ZoNFNyRTNxWlp6TElzUDZQZDZHYmh6elY2QTh1V0ZySElRUjJoZEUxRE9XWEtMMDFRY3JvMFV3ZjJucW5ZUzlpUXhsakFLd3lzZHk5bmtLV2ZXWGtZVWkzMjNuZ1RmNXVUaHgvb3ZYcjJST0NJNWtNcWt2cE1LdEd3SUNTN1IzWmJNdTh0TitmZC9jdWlhZmkra2FkeVFqU2RzS3R2UzFWYVc2Y1VuOG5aVHIydENYS3F0ZHlSaTdvTzA2ZUNpYVNGZTJib0lleFliSy9ySXEvRElvb0h3NkZYa1V1TEVrZklhL3FvZktJM3cybDBVY09rN3VBUy9JbjFxOGlneFB0ek5Gak5BaTFjclBTSGpleXZNb0NWelNCMnVUb2pUd1FmcHJNWjZ1RXA2dGNSMUNyUk5UcU9FVkRqWFh4VnBYVmgzSk9nNTBwS2JyWFVqdlQxYm4xOWdNVVc3VTNXSkpUUjJzSENVRUV3VVdsbGtoc0p0aytJMmdGcTFKWUdGTXhjaXo1cmV1Wlg3a2x3TG14alp1WHpPbXNUay9PVndDU1F2Qk53Z2c5eERCREJCNEluc0Qwb0lsVkMzdkFVNWJpTVVZRHhTdm9CQjhUMHB3eUtPc1Vuc01qL1NCWmJFclRCKzhWenlqT1BLbTcxenVxVmtNMk1YQWhJMmRxVUFSL3JXNDZrZlZmcThGZ0J1eC9DZXhrTy9FYUpDVGJJU2xpNjZJVEtWU0hmWXdQNmRJQ0NCeFg2TGdlN3NLTUhpSGxWOVBzK0NHSWhLNVlhdEtUSjBxLy93ekM0YmtrR1pwajJuRm9lamZsa053bEh6ditRRDNGNmMvSjg1WWRqcUQxVTloaHdTUmxNVC82enVudmtiVzZ2TjVwM3JBb21GRXBrUzdsajJ0c200dEdRMGFIWElUekVRaEpkbE9ERXJwU2tBaStyTXE4eGcvcWovcDA2cXM1VS9kUExlMXMzMXJwenpFNTVJR0ZTUDNzTE9ST3FZVDlZYk5jYnV4a1ZhcDFKdDBKT0poU2JsV3hJUUZnblVWMHRMdm1mVS90K2szNGYvKzgvNTZkYkY5MmozRjdrTHNqUC9wbG1meGc2aHJ2clpzSnlYL2FBTzBKQzVJQkRWNmM2NjNLL1M3eXdENjhLTFgxTnR3UFVheEVDUlRkN09JR2tkcXhENFJ3WmxDdG9kVzdZOUJFcncvUy80ZGk1bHFmcFRiRjJBZzEzRVBOZFhhYWc5UXBhYU5FZlAwbFdaK1I5Q01tcWljTDNiVkJFalB4Z0hSanhJck1OVUZXUkQyekJNRkRDY0QyRVBzS3MwZWZtZ2xEQWtiWlZoa3NSdTRtdVhnT3RtMDRybnBtcmx2Nnp0Mnh5ejFFNlRvVnBSSHhBNXlsWUpHNVJRRXUxTHRpa0psTnRocFBSYXJwNHI0YlRUbXFjZ0pYeTdUZVQ2MWRUNFdnK3U1UTVwZXlyaFdvUUdyQnQwUmpmUEJVSTBxVnA5Q0VSczl5RytrbktQWDF1SVQ4eEpKakd5VzJLZFdSZXg4bXBNb09Cb2R4OE9zbXlRZFRlMDd3bDZIQUJYMXVKVWk1UUNXeHpBTG4rYUlRekgxZmllbzlxd3VVdUxuTFhCclpObzFSenlLSDB5QUE5aFh1YUtRQTZrZFpjMmo2MGxXZ2R2ODl5am9Ld3c1MHBXQXE3cEs0WDRndTYrd0tHL085S1hETXdoUTFvc2dUeVBIMTV3Y2E3aHFWZTllMlA4c0NCWW5jN1FmK0RTZzAxUFkwc0tocnZSaFRHT2VvWHl4R1UvVGtWZlprUGZPaEcyc3VoZXlkV2Rod2VVYzZVczVndjBzaVFRZHVzYWdpeHpDTE9CRld5V2JCbTlWanNQcHJXSGVQVVUyNWJONUhIcTAwa3ZQaUlKbG9wWW40c3dGL3RrM2VMWW1SSlljSXQ4aWcrMDZnM05ZTnBaSVJyaVV6ZUxWOEpWTkE1UUlDRFhlM1BiSjYveml0SE9NdUNLRXJPNWlvUnNxZ2tqa3Vzc3N0TXdNem1QMHhlakFIenZCelNBQUcwOE9RM1RvVmlsalpscStaM2FKVjk3ZHFGU1dCeXJJcVdUcU8xcUVucDE3bll1WUdiSUdBVmEyYzVCT1pvWS9VSy92OVE2WmUyOFh2VTYreVg2bFB0M2Y0OEdob2hVU05NSURObTRkb2lHOU0xK2dRNnRkZTBaRnliWEkwOWVUODJDK2dtSFFEUjY1RkVBRUk2RWRzR0tJZFNDMjlKbkJJRDlrY2lRaTBHSjExa2pJNFh2OWRqNGVkaHRQZDFCc05aZEZUQWRFei9ycE5va1RRMlFxZUJTdXdQNDl4WWlsUm5sR0hUTGxtdXJkbDdQVGNZK2lnY2JzREFsZ2lwblhxbGhRWnR6elEyWmtmK2h1eGVPK2JHajlEM241Y3Y5bElGcjd6VzI1WHJmejFuUnVBOGk3VGtFMlJIN2FrSEVnajkrK3FZUUpmNUljR2pyWWYyOG9xK2dIcFh2R1lJeGpHOVJ3a0YydDVmbEtrSmVBR0VwWE1PelYxVWU0WXBCMUl2WWNNam0zaDh4b1dTemRhbDhuaTQ4aEJzQmg5TnY3ay92VHUrMXEvby9GMzl1SC9uMTRTNUcvczUvdElSa0hGRXFWWUpzbWcvbWxMVlFwZ3FuU0dlUThCekg2RklqRjlaS2xZWWo4OFc3eFR6aU9INWVQNi92VXArZnNGQ1poRWtkelgwQi9MZjFXaDJtMHhmUllOSGg2YkJkRzdaQjM5ZnI0ZGZoTCsrQzh1cE82b0J1MjNwaTBSY2ZNazdzUDhhRTVFQmRuS1RFK3NaVktSd0hOazFjU1cwb2grSzExSnFzREhvR3BMU3NGNVcwNTJ3WHdQa25xZTVRQmNmdkZBOHZSalR1bTkybDBmZ0RROWhGVjAvVUI0eXNucmY3ZFFsN0dwM2VBQVBVWXZzN1JvNU9zOW0rSldLOEJubTFTRXdENE1tMzM1YStYNnQ2M0xnTWFRd0FJSUgrcFZFQ0R6KzJwNGpsdmlDcDZNMHFzc3l0RldJSDM3LzNnYkoyVU5FY1R6R3ZxbnNLYkw2Sk5nT3VVVlZocHFyOUpQL3MrWDBpUUZDZHkwRUNmYi9QSnBuaVpWbmpWNmF0SjFJd2tiVS9mcW5qemlhRFRrN1VnbnF1SkJ2SCtBUjE2RjFQN25SQ3ZEMkJ6ZDdyRzVScnh4VTlObVdZNjh1Z0hUSE5TZUd2bnhQdmtxYXM2YmNmVWxMNjJWc2pVc0NuNVhJRnZKd20zei9VK3dlYlh3cnEyZ0V5TGs0eEsreTVmV3ZRakh2NTlyQTdFa2hTeGM3UFRoVnVqeXN6KzRzcys0aHlJTjZlUUcxS0lMYnE4U0djd1JTcHpUWDZzYVpkZ0tpVE5wbFJudkMvM1dLSjhFMnVzMUdxRlFZL2lIcjZISXNkQ0M2OFhCblRBYzd6YWl3R2tIRVY0NmllUU9KQnpvYXFMMzhRYkQyQjZKNzZlK1VYcjg4VUNTSWUzRGlUdlFnMTBtTlBmajlVWWpqM1ZldGlLb1hIRjc0OXZUSy84U0FLazFFZEFNaUpBUm40cGhielZVUlAvSFEwd0x0TlI2ektSbWw5dU9sRk50UjdLWWhNb21aRHFLNXpLVndSSVdnVElYQWlVM0NsSWl4QUFnTGFLRU11NDdlbE9BZW9MUWs2NHh2ZFdpSnpSZk5JT0VGcnduc1hLU3BtUlc4SzRJSUZlU3ZKZG9wZVNqcjlHajlaNEwwbzlMVjRhVWRNK09QcS8rd2tqSjdGem15alg4dmpMWStZUlRpNG9aZEtPckZYdHVMUzNMWXI4TzhJVDlyQ2NjUjIvZDlwWHZaaERwK1JOZWtabTltMHYrMmU3S3VBOWh1TDlHdmtBcUJHUUFFMEI5ZGpxUG5Ib1V1UmU4ZkQrWlFrVXZFWlFEQ2NwbW1HYmkwS1R4K1F4RVJFUkVSRjlqOTBEUE02N1VRVTRnSXI0K1c2U3laV241ejdWQUh6dHYwNWRvZ3BKUlV3U3JWQ2VudHVVU0VVSXdlUHhCSS9INC9HRUVOOXpQazFkQ25PanhSSXBGQXlDWWpoSjBRemIzRFhJQndFZ0ZJbGxjb1VTZ2hFVXcxVWtSVE1zMTdwYzlmZldDMFQzN290dGw3RjlJZ0NFSXJGTXJsQkNNSUppdUlxa2FJYmxkTDIvVGRlOWU2ekhHWXd5eE1qWXp5YW1YdGM3VVFVOG9DS1pmTlJtV1dDVjc2NHl1ZEthVUd2U1ltTnJaKy9nNk9Uczd2UkIvKzR0VkRTcVlRTys5c2YxWWVibVI4ek0vT09uQllKUmJGZUdtWm1adWJsaW51cng2QVd2ZkJCRE1JSmllQ29Qa3FJWmxqdWQwM3RSdHQzMTdDVlRBMkpvWk94bkUxT3ZmVFN6c01wZmdmSTNXVU9vTlZvYld6dDdCOGVjY081Mzl6MVZ6VFJmcTN2WTQ3d2MxVHUyQWhSQVJmTDVicExKbFR0cDY5K3ExNytUZWtiNHM4Ym1QVGErOXI5dWVBbEFSWUprUTNKU2prN1BiY3BVWGhPNVFnbkJDSXJoS3BLaUdaYlQ5ZjQyWlJQWmhNZlBwVW1jWklDQ0ZZSmllRlhDU0tLZ0daWTduZE5UY0RaYjNoS2ZTZ0FJUldLWlhLR0VZQVRGY0JWSjBRekw2WHIvTEZEN3ZBUmVYVERsQytxU1RUeElvR0FRRk1PclFwRkVRVE1zZHpxbi93dkJ0cnV5RjVoWEYzSTFBRU1qNC9LcC9Ld3pJWmNldVFtUktWNG5kdkxSVENLMXNJS0NOd2lLNFZWSjdlNHVwWlJTZmpLcG94VE5zRnk2Y0hiMkRvNU96djN1dmFLQ2Jic0g2QVZ2Rnc0QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFmOWxDN2ZBRHdEWHRKcUFFWUdobjcyY1RVYXgvTkxLenlWNkQ4VGRZUWFvM1d4dGJPM3NGeDUyRzMyNmVvYXRKOFZTL29lc25FRytwQ2R1ZWtKa2JHNVV2dmc1K2E1TksxYmhSTXZVN3M1S09aUkdwaHRROHdhaExrRWJ4QlVBeXZpc282M0M2UVVrcXBDVW5SRE12cDdPd2RISjJjKzkzemNLdVVtckZDMjdiQlRERUJBQUFBQUNDYzFscHJyYlhXV2s4UUZNTlZKRVV6TEtkNzlWU256M2dCcjN3UVF6Q0NZdmllYUJwampESEdHT04yQUFBQUFBQUFBQUFnSG9JZ0NJSWdDSUlnQ0lJZ0NJSWdDRXFsVXFsVUtwWFdnajhSQUVLUldDWlhLQ0VZUVRGY1JWSTB3M0s2M3Q4K1N5Rk9lUHhjbXNSSkJpaFlJU2lHNzhtb3BhV2xwYVdscGFXbEpSWUFBQUFBQUFBUUNnQUFBQUFBVUZWVlZWVlZWVlZWVlZWVjlUUDJRMVd3YmZjZzcvSUJBQUFBQUFBQWhPT1VWRlZWVlZWVlZWV1ZLWUNZZWdMRWRCTWdEaTNFRkJNQWlPa2pBQkFIU0NDbWhwQTVubTJNTWNhWTVCaTJpSWlJaUdUaldHdXR0VFkzYlhXNWFhaHpic1k4SnE4UDU4LzQ1M1RRT1plR1ZsVlZWVlZOcGFOcEhGVlZaSWpHQUFBaUxRU2lZWUNwOHQxVkpsZGFFMnBOV214Mjh3QUFVUUlBUUZWVlJWVlZWRlZWVlZWVkZRd0FBQUFBQUdBQUFBQUFBTWhUU0V4ekNZSWdDSUlnQ0lJZ0NJSWdDSUlnQ0lJZ2lFL04zd2dBb1Vnc2t5dVVFSXlnR0s0aUtacGhPVjN2bjJscEpnSkFLQkxMNUFvbEJDTW9ocXRJaW1aWWJxUFJhQ2NDUUNnU3krUUtKUVFqS0lhclNJcG1XRzZqMWRwTUJJQlFKSmJKRlVvSVJsQU1WNUVVemJEY3hzYkdkaUlBaENLeFRLNVFRakNDWXJpS3BHaUc1VGEydG5sMWVoVUFBQUFBQUFBQUFBQUFrQ1ZRVlZWVlZWVlZWVlZWVmRFQkFBQUFBQUFBQUFBQUFGUlZWVlZWVlZWVlZWVlZ3UUFBQUFBQVFBd2lid0FBQUFBQUFBQUFBQ0FQWGFxcXFxcXFxa1l1MGdJQUFBQUFBQUFBQUFCSmtpUkpraVJKa2lRcElpSWlJaUlpSWlJaUlpSWk0cHRSb1ZTcE5WcWQzbUEwbVMxV205M2hkTGs5M28zUDV6OVJLRlZxalZhbk54aE5ab3ZWWm5jNFhlNU5zSTdrZ1VDQUpFa2lTWkxTbjBDTzlvSCtXNFVZTlg3VWlyVWpLeGdhOWZFdTBLaUZ5V0xVSWxON1hwUFl5VWN6aWRUQ0tuOUZ6dDhxeUNNWUJNWHdxcWlzZFlSM2FxWFIydGhHUXRFeHNGeTZjSGIyRG81T3p2MXVGM2VKV2l4NHNiQ2IwOGM0eHg1NzdMSEhYdEw3emJ0ZG1abVorY3dmb1I1bm5ISEdXUXBHVUF3bktacGhtd3VoQVFBQUFBREFOOTBEUEQ3dlJ2dFk4cGd4WXhheTVEcWw2ZlRjcHhxQUQ5U0sxQUVBQUlBVVdwSWtTWklrbmN0eHYyM2JkdmJJRDZCSGZlcW1BZ0d4UGdPa2NoZ0lMSEkxZ0QxSGJXZ1FvRmRtL2JXd2NXb09ncThORW0vYlpSVDcxQlBpaXZvQ1BHdURVdDVyU0Jxa1J2eEMwY1lrWGhPY21EVkRUR3ViazdsdFFRNXF4VGNldkZ2empsZVFvSG8rQU1Rb3Z6MEJJVllDQVp2VElHbnJoc0xxa25xMTVsalJraHU4bGEyL1lZU2R3dnBJMnZpeWJFUDh5YzlkQVN3N2RtQ1hueUQ0YTllRmc2MS9mR0RwNmx4SmJPRXBVaC83TWt2aVZUQUw4cytNYysvT1NTMzlQZnh2bVdWMTVwbjhzOWxtanlEMWNxblJPdUZVbjU4bk9CWGxTRnM0TFZxUVUySVduc21HeVA0eHFScW1aSEVTRThyY3JGcnBiRjJQd2xudXcrTlc0ajl6YmpsWGtVUVNyWmwxblhZejAwVWkzajBYZmVrL3FXNjRsdkRxTERpNTViejRmRHFRYytVaExzWXNxN3ZjdHNKUC9sT1h0c29WL2djL2hBNzd6YTVMUDNtTEVaUnRXT0FveFFXTHBnNW54QkNTemdMdm93K3o2OVNrVVpseUxlcFZLd1V6YWRTZ1RTdFlxZ2FsUkdBMjVkVERpcldweFFXMWFxcVdPVjdubzVZMzZhM1dWS1VXUjE1dmtPR2lJQU5YbUZPdzZpaThmaXM3dGJxQUsvbmtDMTV0SGFndHhVakZVaFZOMU1ZQ2g1ZHFTNUxxZVhsWTNxQ3hLSld1R042ZUFDK1B1SENKVHJCRVZYVFVLbGJiUnBkcWkxZExDdlhsa2pXU0xMRmRyL2Rxc2FvY2VIa29YdWZhSlNjaUthdXFzZlBuc01paThXUkxXSllSNG9RRGQrYU9XaUh2VWpoYTMzMkZXYkRTOCtJU0szOHdySGk5cTY4V0xGVTRJaExWS21VN3kyZkh3S3RrMU5Fa2xqZzRVR0ZWWEEvVWJsR3g3SndQZFh1UGJ4OWh2YXdxR2tONDg1S3Fibmovd21OOUlPYVVXRjlzaDQxZC9VYThubG1pT3NmL3Y4TldReUhCREl2OTdxTzVab2NDRDMydzFqWi8rT1N6VVR1ZGRjWXVKVW90VU9hOGNtUE91ZXlDaXk1NW84SjFWMXkxVzZYM0ZycmxocHVxL094WGcycFVxMVd2VG9QMUdqVnIwcUpWdXphVGRYaHJpaTZkdXZYcWNjUUdIbjJtbXVZWHZ6bjJwKzUwT0hvR1J2bDlQZUZGQzBSbVVwcjFCOFBSZURLZCtkTmZyOFZ5dGQ3azI5MytjRHdaSDc2K3VkemUzVDg4UGoyL2VPcGovdTM5NDlQbkwxKy9mZi94czVoZUo3VEgzZ3dTSlRFeVNaWWl0WC84NjdrWGtjWXNYWVpNV1N5eVdkbG1VdmtmV0s0OCtRb1VtdFEzRlNsV29yU1hYa1daY2hVcXUrMkplKzU3NExFN0hrV1ZhalZxMWFuWG9GRlQrK3gzeUdFbkhYRFFLZE1kTjJDNzA3NzNnMjlyMXFKVm0zYVRkWmlpVTVkdVBYcjE4WmhxbXVsbU5OeE0vV1laTU50ZzcydzIzeEpMSVdMSW5OM3RuK2tvaVZhaDYvOVJUVVAyL0xsMS82VEo0eXpoYTNGV3ZHM0ZoT2YvWm1BeExGN0lGZTNMU1k2ampLbzVldUxMcW04aDEyeldTeitsTWVtRnUrSmxINVhKajBqYnl1MUwxc3dZV3N2RnlPV09iZ3dWbGErWk1hS1VaKzJWNW5KSFR5YXEzSmpKNTRPMS9zeFc3dFNVNS9kSnJYcVdSWGhHU3hOWWRScVMybGJucWFsYUhhWE95S24zNWVyM3B2bmIyOW9SMDlOOTZFT3NXM2htdWd2V1ZYZUM2eEkxZlZMcm5pdk05SlVHeUlRR3llU0dEOFg0T1ZiS2h6WEwyci9hS0ZuY2VMT3kzZzcxckhWbUtISjM2SzNHblJWYVkwb0xXS0ZGck55eVFwdUh0SUlkMnNUT2JRdlYvajBJMnI3UjhaUHlJTVQyajJ2bVNGemJ4Y0h0cWViNFRndXRmZU5iaml5Z2ZjMGMzemxwOXczWG96amIvR01adVViSFlITk01d3B6OCtFdVI4KzlmNWt1c05uVzhsNFZTNk9ycldjd0N2RHJlclR2VHlGMnZHaGRNYmpqWDdoZVV2aElrRzlFeCtzVjVseUpuSGRxelp6TGUyQ205WnA1aXV3Rm41MzBiZ3lEeHE3d1BIQnJidkRzQW1iN3pxNXhjc083RXNMS1V4NFJOUnBYMmREYzl0c0xicDJJTzdsZzBlbExDdEVNR0JpZ0dXVE5DTHhJcXNaZklIdE0xaTNSS296QUROOVZjWUpmbWpveEI4OVlZdDRHT2hpZGNhTit1Qm5ILzFMVHpzMStweW42MlVkempnOG1sOXRLLy9nYm0rWCtCVFR2eWQ5R0FLTjBhUVhabEZEc0I0NHNMV0o2WEVUMS9DbVMzeVA4bVk5VWxuRStnRkZFWS80djNhRGRpbC82NVkzWHVybFFHbmh5MXJneHRVU25iNlNxZEY3OU9uc1JhZi9jVEZEVEZUVC9zenh0MFhucVIvcFAvLzN3MzFGS0h3PT0pIGZvcm1hdCgid29mZjIiKTtmb250LXdlaWdodDo0MDA7Zm9udC1zdHlsZTpub3JtYWw7Zm9udC1kaXNwbGF5OnN3YXA7fQpAZm9udC1mYWNle2ZvbnQtZmFtaWx5OiJHb29kIFRpbWVzIEFyYWQiO3NyYzp1cmwoZGF0YTpmb250L3dvZmYyO2Jhc2U2NCxkMDlHTWdBQkFBQUFBRGVjQUJJQUFBQUFuQndBQURjeUFBUUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBUDBaR1ZFMGNHbHdibm1ZY2dtNEdZQUNHWmdnY0NZSnpFUWdLZ2ROY2diNUJBVFlDSkFPTUhBdUdFQUFFSUFXT01nZVJBUXlDQWhzMGpTZkUzWGVKQXRzRjBLV0piMy9tSXdQQnhnRVk4cklqc3dOMVM4amV2dXovLzA5S09zYW9nYldCcWxWV2Z3OTZCRDBKTW1JZzVGQ1VRMUhJR2paSWhPUTBvWTk1eUdTZXpjdkV3RFY3eFRSNVoxRjFhSmFRR0hJcTBjeEJtdWZOeDRuUE5uT3BoU0dpSUR5Q3hRMXJIV1YxZjMzL0hSOWZTNGhPSThneTdXQVVWcVQrREJHZ0RFMVFvRWxRdERJc3FLZnpjNzhON3BKejY3ZmZrK2I2UFFzMUIrcm1yOCtpTWR5ek5OeWt5ejBNTE8rWVh1amZpODBYZ1kzTEdNbEt0MTZlZi9JdjZ0eDYzV012K0plT1NFY1RiaVpFVUNZaFVpelhEN1ROZjNlRVJGckJEaEN3WVlvQ1orRVVGS09uTUZkTU1XWWtVNWR1TTc0czJoVnVyc3E1eG5YK1hyUXUwbVc0Ly92OXRrUGI2aGRMS2tERHE4VW5xSlJNNktwMmhYK29pNzIvZThXQkpKWWVCQktmV09LUjU4MWtJVGRUVk1PMk9iMlhzRHBSY01OVjhnS0dzWGJsTnpYcG5FaWgzaWVGaWc0M0V0a0Z3UDg2OWY4S1haVkdGU0FKZzNIc2tQQmlVdHAvK1hWcnc5S0dwWjI5NzMyY2ZnTUNFQWhVcHdzWUt0aXJ6S01HQnNMdUhQOC9XSWFEZjArc00rVDA1cEFrWElkYzU4RjVJZVpaTnduSmkzWU9LQy84RUtRQ2VzWXJXUDl4YXY1dnhSMy9TVkhEd01FZWdKMlc1ZGkzbk9Xa2UxcFVvaDFqb01JZXdRc01QQ25BQXhub0hoOExhc2wxQUxmMS82SzBNYy9SMjZDSDZIQ0VXQ0FEYThLSlVZZVMxMWJndFZHWDluZFhsZDZQMG90dVFmQW1hN2JuaC9oQXNhSGkzT2pwVVBtRFZBQUl6OWV5U3Rwdi9sYlh6c24rYURsWE1YSVdzTFZjSWNCRVdFM1c3ODdMeXM2cU5iN1B1VGx2dTJwMk8yWjdSeGFkWS9JV09RY1ZRcFlMZW1RTlU0aFNpVElGRjBCVS83ZFdhYXUycHhZT1NkMitsdzd3cXRpYXpha0F1Z2dab2FwLzEweDFkM1h2OU13QzNSendiR2dSZStITjhXeDRMNGdPU00wZTdoM1BCWmlGekFrWDVPZGpJMldFem9zNzY2SmNuSXlNL1RkdGxtU3lpbDYreE5qRkhjSkZZaXg3OCs1ZlcyclZLSVMrb1VlQlF5SXMvcElwN3lOMmpZZ3RjaGhqeFBIbmdNY040K1VsdTQ3K1hXVXIwa2tveFJVUkNVNmtTQy9acktFblpoVXNvbVF0d1AraVRnUHY0QVQ2SUVTcUkxdm9iTmZNMU5VQlBWTVZsTTBoamR0dm93Mzh6NEFBM2w3bnJoSEFLM2VQTXdDOGY1cVVBUUxNQUE0RWFPZ0lTaUhLbEVHVnE0Q29WQWxWWlJMRVpGT2hwbFVQU1VNYW9HbE1JeVFUTXcyYXByUkNFSUVHQkppQ0p3Qnk1bkYxRlVCQkJQUkJBWExHU1RVVlFBRUNCQkVLRkVhOW5UZ2VVaXdnQXBmNDZtdFFoSUtnYjA0SzRuTUxRWFJTSHR5Q09teFhHeVc1UStaVFlsOVJ0RDdTUGJCTXJydmkrK0tEV3JTVDA2MmFLbnJZVjc1VGxITS95NjF2Z0hEc2Q1RnhlejhIZmtQSGZpa2plbjlHRFl5VkZZOStsa3V5VVo1TGkyVGRNMWtWdTk2SlFSYzc5YjlUQnc4TFhnUVBId0tRRS9ibFZYME92UGNKNzJVaWVDT3F4MG9vaFdTUVRVNHcrSXdnajVHTXBvMkZMR0p4V0FJNldGWXMvL2Rad1Vxc29YTXBtOWpOSHZheWovM1k2T1VnaHpqTWtYQU00U3c0eDNrdWNKRkw0VEs0d2gzdWNvLzdQT0FoZllQKzFkQ2d3NEFKQ3pZY3VBWFc1NFNQQUNIZWlBcHg3NHNFSDN6eHc1OEFBZ2xDaW95aFJYQXZTMGdoNzdFSkpheUk3bjlISFZKTElRMmtrMEVtV1NIYkQ4TlI2SHRuRE9RTlJ0NENTb2k3VnpCWEVVN2ZEdVhPQTRFWEhoSkpwWFo4bGNKZnFhVGZqa1l1REoxU0JKYW9TaDNFcXlPZE9rbFNaMm5memtXMkhLNzBSdkl3dWxKTXZmTE4vOGtRV0tpRDBES3IrT2pSUTJxMy9XUnNqZ2wxMVY4aWZmUkpURFNFRGJHNUpveXU2QXhUWEdxR0sydEU5U3gxalhvV2M4YnZ5UVJJVlNBQ0kvYVpuSTVzTjRKVHY4c0RlTUhiRVBjNFBoSUNjRTlwbnl5NGQ1SmJDTU9Hc2cvUWVpU1FUQnFaWkpPRG5xWXdIY3hnSnMyMGhEYUVoV0FSaTFsQ0I4dENGOElhc0paMXJHZEQyQVIyaHoxZ0wvdllqeTBjUnpnQlRuS0swNXdKWjhHNWNCNWM0Q0tYdU13VjduQ1hlOXpuQVEvcG8vOUZIL3VWUGgwSURRZERCd3lZc0dERGdWdTQ5b0c0NFk0SG5uakJZMGlJOW9NYUlRYURZYWM3VWdLcFNGN0lLNUJIM24vNjhzYkg5NG9nY3VUT1V6MzJWckM1WTZTclFXZjhzenNCWU0vZlhQdDc5V1Y4NzJlRjlTVmh4b04ydjcwMndHaEpTZUU2RGY3dWxhTTljV3hjelpLNHJKczhQV0Z3ZHY4K3pLRjJJTmh1Uzc2ZitseDVDcFRaczF6WHoxY3lSNTJyRm14ZTB2NTA1bVZMMHVUUGRybzhmRUVjUEhodGFEbmtyNUxMNVgxWnVLTFRDYTQ3cXM2T2FtaWV1WXVwbnl0bFhyOWNOM2R6VW9iRzhmS3hybjNRVmE5M01XR085K0VmSm1BdWNkd2xPK2Z5OWxOLzQ4bCtOdjdXdHQ0L29reHNWcHZKcVdOMmVPbVNISEgvWXBXWEZkamZKck9yNXJMZEtlbk9meGRmZzBjcVVXUyt2dFd6NmxWU1M2TzFWcVVoeWx0WXBCREpoSjVFOTFEbVFibEhGWjYwOWF6U2l5cXZLbjJnMm5zMTN0U3FQUEFaVS9nTkhpS2hiRkhLRWExYzhZclFLU3BKQ2RLVUtGMUpNcFFzVSsxa3FaTnNwUml1VkRsS2thczBlcVV6S01PSU4yVEtNeExMS0dVYnJSeGpsS3RDSFV4U0IvTVZ0U0E2VFFoUVNyd2h4WEpXVEozS3NVcFJQWXJhRlowbUJ5Z2wzcENpMTJGTVI1VGpxS0tPUmM1RUllaXZDdEZuWDVCOERRTGtvQWdabkVKRDJFQ0pmVnpRNHBvaDZNRWl3b2c0UXpFVG5CQ3N5Qk9HRTBVaWNCTWROVXBpTWd3OXFjbkNTbmFHNHlRbnVSeWlqNEhqZkhKYisrUmxKTWNwUmV5dnM0ZkthQUd4RXp0aENFVVlnZ2h5RWlHT1N1V2pxSUNJRWxtK0MwMDRFWEU4SWw0TFc0aENFSkxRTTNMUVJxVktVRlJ5Uklrc2Y0VW1uSWc0R3hGUGhTMUVJUWhKNkx1U2hYSlBpaVl0cUZxak1yV1pDa2NRUVlSd1Q3SXVHMUJ0aERKdE1wZUZJNGdnUW9oaytYSmt4NTFCZGRZVlhIaEh2OWVSSmNKNVZTU2NjS0hDRnFJUWhKU1JyNHRNRktZSUltd2hDVmtvWWljTXNSTUdEUEVTQUprNVFKMFZrcEN4UStJNlhPZ3c3aHVOU1NzZXJ3OEZnejhiUTFCVkNSSDViVVBOMXlGOG1vN0Q2blpTcHdla2pjN0lHUlE4TjJRb2Z0VkoyU2ZDZExiUFJ1bkpOaDEvWUw5cGJ6a3JvMThhS0FMaXllY2I4OEg5ekpJaUkyQVhsRlFVZ3ZnQ2MxVXRCQUFCQ0FRSUZBZ0NJaHA3N2dTSVFHRHJhQVVrdThqZnYxOGRFZzZjMWtqRnA3NUtKaU53NUpXSmpGeE5PZUlpRnR6b1FtSW14VytISW1QRmZHTXZVMjBUcjN6YWJVbWN1WENkWlQ0K0loaUNjaWtOUlNpV3lxQVF5aklmRWx5aE1LOGpSdzk5U3MxNDRPMC9sNVpDaldyVlZaVGlsR1I4U2xObTMzM1VQclREU09CMXUyWUJybDkvREhsRnNPK2dUYVdRVUlBR3VRdHNDQVFBZTU0ell4Q015NStEOWQwWGdHTXVXQWZhWjdHNnlTRk1QaytYeFcrVEl4RWc0WDhEWXRUQW50UklHTUJDVTYyenpkNFVTY2pVREtMK2RxN2RMZkdLTGJ3UG1DUG1qdkV3QVNiR1pCaU94V0ZWV0NQV2ptM251L0FGL0d6K2FJRzlJRUV3Vm1ENjJuc0hDMkc2Yk5CdGY2b2s1bWR6YldmYmpSS3YyTVI3anpsZ3JwZ25oaVVTMWRQcnNLYW5ad2tlQWluL3IweDViYWVocnFxaTdLZ1l2dC85Sy8rU3ZxdDk0OFJTaXhZbFhEQS8vRC8vNGRjUExqMHducnRrZmhXcEVpVDV5bFppbWZGUHFva2Vua3RrL0xvclpBZ0krZEVaVHBBVXpiQ2NYS0ZVcVRXOHRqRmpmSjdManBycjNwc2RYRGc2dVJ3ZCtEcm5PemZPTm1qd253VENoTEpwWHRadFA4N3JmbDRBRWFab2h1VjRRWlJrUmRWMHc3UnN4L1g4SUl6aUpNM3lnb0JtZ21JVXZjRnFzVG5zVHJmWDQvTUhBNkZ3TkI1THBKSzViTDdRWjI2MGFvV0tqRytzQ1ZhclZGWWpzOUptYUxVTU9MK1phVlpzZWZyT01oRzRtODAwSmdDNURqamJwSXdLTkpscFNaeHdoL1Q4NUdYazI3MkJBOEJ6aGNXVSt1U25BSkJqMURjaW96TE9EQmJUemZLSE9lYWFaN1pGRnRkaW9SVldXdTVkTkVsU1ZYd1NvdE5RY2hLajVjaW0wU3hXR2tVbTZWWFB5cGZKL0FmQWVudllnTHJ2b2JzUVpPNWhObVN3NVhHSU8vWUNGZUdZb3dOdGdLeTNNcVlwaWV0QnhxNXZBM1M5eHdGWlo1VkFHeERXVzFuYlF4RHRuS2tYR2pBTFp0RVZXREF0Vm13czZDR0tWbTEwRUpQRklNVjZJR3NydVRiTTN2Zzlhb1BIbjJZbWd3RVB0QUV4aFVKMExRWVVZdU5QSytPMXV2S3ZRQnVRMXRzRHUwb1E3NnZQMFBjMHhYbjBxT01NSG53K3B1azVydXJad0JZMkdCYUV5RmxxRXAxUzRwb3Z0Z3VUMTZsdFNnTGpnTDJocmhlQTRXWUo1Z2o1UFUyMnlNTWlOSHhla3cyT3Z6NUtCSWc2M3diSmFoSkVPOW1RcG4zL2JqVEI4bEQyWmdmWDRORWtpd3UwQVhXOVBiTDBtcmlFN2I3WmdRRFNCeFVneXdFMUE4RHJZT3FKWU1aUFlPYTNZT0xiWU8xZC96dGxlem4xaEQ2b1FaYUZiZzdoS1AvYzliZFFjVUxzZXZxeXF2c3JjVElFR1FjS0tJTDg5RGlrdjFrK21tYWwyaDRLN2hLc3pyNzBjWnJ6U1l1ZnozS2xkN2dhSy9melYxd1VMZE1UVS9qTHBWUFVnMjVibGYvMHpDMlFLaVZnZ2RhaVJkemhTYW9MaFhsZUpDbFk5TjdNbHo0RVpaZGNKMk1YSUxONU85cFZsVzJWbkVPSmZKTER0NGxGbnBxdUN6SEZSU2JiVzFWTGxCYnhnSWNRM2E1SHZNdXQ5YjRydGZhK1JTbXhzTFRMalcyd3F1ek91alNIZjdjWkhTdDA1U3Bsc0hsZWJTbW11REFQK1VZR3ZUVmg5RGk4c3NucFJwMTl6RW4wSEFpU2ExTkN4RHd3RXJ5bjdVQVM0WDAvUmZRS1dSR3ZNRnh6dWdRWGZUVXF6ZE9ObDBLR000YWpHRTVpTnFlM3dKU0VOUnVXcUs3Mk1PeGZhd2FEUUVKSUV1eGNDT0owam9HRWFva3JZSlZob3ZwVEdIVHBpN1d0T1RHL1Z4ZzBnUzdLTHRrTUtxVEZqK3BvYWxUdW9HVXlHM3NDU05NZGFreFhGdmJsL1JOR1Z4YW5mT2tkZzd3cjNKU0ZUVmM0aGFyWk5hdS9vS0FxODBVc0gvYml5VEtwRkRJYXcwazJONEw2VXhURnovanVyOHliNjMvTktwQndBT0ZoVVJJMjZSckRGV251dE9rd21ObVVkTHlBTENIUCs5N0RoQi9HbjJmTWJLdzQvbmR6TFI4cUZDcGtBV3B2UFQwRmJCVldHU3BMUTlyQWIrS01iYlVNNlNpTW5TVzAyTDliVUY2Qmk1cnRKRjNVUkh3WnkrNTBXNHU3d2srMmtpWGxnTzh3SXRxMnl3b2VReXlnTXhaZzVad0RSYktwUy9yaUM3N29KcXM1MVUvSExvYjEyRlhhYWFsaFM5ZllrdWZwaEM5L1h3VXI0UzVDa3NZalEveXM5THFFamdiMkc2elFld2xCOWFVQUFYc21zQ21TVkVhbDlpaVhjdkh0T2FkVDd3cTUvUzQ4dzlkenMvQ05kSGJubFdJeDlkY3poTndrd1dJb1NJUkhFcDExYk9oYWJrbUxEWjJ0MkVBSllLTTB1NnhlU3hRR3czeVBvVWRjaDhIMkJObkZuekVNNDZrT3MvbUpROGtNamZ6cTFRbkZNNStVeWZaWGZ5TGp4cTlHaFp0TkpubTQxMnFMa2JuQ0lQcnhTYzNMaDhPZHk3cnhsRTM2eC9CSFYxTitQcUtqTzFybjVZaUtXMURsYnNEOVBXYmVUUzY3clNVakZSdXVwS1V1Uzcyb29wYUc1QllGWHBacmp0dnN1OGp3cUtjaklqL0oxL3BiNHpaV0Y3Rk1RZVJxOGRhaDZBSld2c2JtdGlGczcweTZCWnpIYkc1VWx6bHVtbVdJWHhoU0hUN1E1ek1UbnhseVIwRXlBSmtMV0RsR0xvd2pYVjFKODNhZDA2cDNUUC8xRDk2U2kzK293bEtVbDVkbEMvOE1paXRRdnhIK3ZnbXlCYU1NZXNSeFdrY08yN0VmVzI5cmpTSFFiNVYrTVVJTEN6TC9oMjcrQ2dURXBEek82L3dDTjFaS0tFVjZoVWhHTXZCaTg1ZUxIYkI3K2NyYmdNTWdacHdWRDNDd3NBSWgzOUJnZnNpcXd6UXJiSmhBalNqY1U4Z2NDNVFVS2hlbWRpTS93WkJPUTE0ZEZaeXRMYng3NUdHZlRLYUFubmp6SzlUaHJDZ3NWMWcxMWhDZXdLSmhMN0crS0JyZ2N0anlCQm5VbGVKUlZ0SzhYT2EwNkJ4M1B6REVwbFE0dXZJaGJ6clNDU2JBQ01zcjQrT0lzWDZxVnhKNHR5N2x4RDM3TU15ajdVQnNWcExzWGpJeHNMelZsTnBjQnFLaU1JRE5FWjY2WERtTXhsQWM1TWRtSU44WGlUL2dsejM3a3R2bm84NCs3RDdYQndZY0ZyV0hFcG1SSXduQUMyMTRZWVlTakFzdnlKeEI1c3JLb3F4VWNPNmEyRXRZZDRqR1JvcE9tcjJLdDMrUXJMQzY3ZCswWlBaOGthZU0xQU1CdXJ6a0lEUFdmYkJmMlhiTUN3ZTZ4VGRQSFdUUVpXZklXc0ZkWUxYT1RCWS9jWGJLYzJvMEMzWXhnR2FacDRJTXRlYjc1eFlNcEY5MmJrUkUrdEVOdnBDbWJIWEVXM1JydDFxV2ZacjBBVjdNTXd4SEhwWXJFQmRPR01ObTh3L2oyZFlVb2g4ZFhXV2s5ZkZ4R3ppeGNRSmU1b2YvOEo4WGNGbnFoLzViZ2FTQjFVY3d1QkJHZDU4ZGpCdEx6OE5UUEhId09xZkZHS2R6OTBQWEZBYW9sTEFsb0ZHT0dsbWpVRG16TTBmL3hIRGNHNEJBMEhvZ0N4L2RHUWwxL2M3RkM4MW9aNlhYeTkwbUpIUUczRTN0UE1TOUtTMmlSdmdyejBYcDMrUWxTbVpyTm1QRFlaOWpFaUZURXFlaVpZVU54L2ZONVlUVmlsRVpNbElTdUN5bXRTVk1sRFNOSXgyS2RGSVhuZ1Qreml6ZlgycUxyRFd6UUkxVk1PS29XczNianIzWWF0dFZqMVVtdm9DUkI5YURMK2pwT241SGlpVlh2Q3QwMG83V0J3SFRDNnBTVUVJWUdndmhmbmNuNStzckxwcmtUWlYrQmJ4WDYxKzk3aE9KaWpZeEdES2FpUXFpV2NlRmxDUmNSU0trcDZ1TWhLWmJGb3ZlaVpyTkdFTzYwd3BuV1Q2SVphc2JXTzJrMXFyaHlYclRDcE0rR1RkeDVyTzVLN2pzWk5iclFiRDBZeDhQTEJyUWZoQzg0Z2lmZ2Q0WElkRkZYc0JKcXYzaW82bENaU0FnTUVKeHNCbG95aEJHVjBrNGFYS1dZdHVtUm0xcnF0QVVscmhsa3FIcktwdDRpTURSNWlDeXFlaHZ1RDVSVDUxQnJac28wbzc1MWltQ0c3NXAzSkR4dDNmbjF5ay9hdklLTGNZOGJzbHpyYnQwQmhoTGk4WHo2N1NwNDRIbmdPZHpvUGk4UjFnTzR5bDdPS2FVbXhZOHVGNzdGMThLNHFOakYzbnI0QncvTzhodUZMYTZVL3JyeUNCMHBmUU9YL1F4YVAzMFRDc2ZqTmM1UFQ0TnZWRlNLYnVDVFM2TmFWRmRzNW5rMStQYnRNcWNsbld1STM5UVZkMVdnalZFWFpuZTFSdktLU25DaFhpUnJxZzkwVklDQld0S3dHcERkU2taV21iNUlKa2MwN05YUmE5ZUZyMDhwL29xT3J5S3Nsamg3K1VTNlhwWHhMd2RMM2dCQ1c2QTFTNEtYOERFeFA5TmNjUDA0SmdLbzZyTjVleFFtVXprT3AxbUdOUHNKbWRSUjFSSmxLc0lTY2hjQ1MyOTFjeFNLSUxScXZNazRWVGlSNXJ5dndzaWQrdlZzYms2VWxmdG5sTjdWWWhmbVdKMlZmeUVIU0JvWTk4bCsxVTV6TFgwVkVUQ1ROMWpabUMvK0IzZ3BLQ2tVMEErRElyblFHdEZPcmZLak91THJxeDhwTkNIamdvK0QyZi91K0w2ay9sS2t4SURNNy9rRHNIczZoTWhqYk1xRzJBU2l0b3JDNTQ1MkdUcWNad3c0aVJIZUJZU25SV0tWajZ6Sm5VMjFsYTdwb1RUMGdleVdkSGpLZ2sza3BXUGRCUVdJazFaV1c0QnNaN2Nvc3VPOTA3c21GaHBuVHlscW54Q0grcVpub01UbHcxcFNibnh5TDlVMThsUjJFRTZaVnZJdnhLNWRDeWI4UlRNeGxUNVE5Vk1uanpYT3Q5dHBQcDVtTC9tOGpBZEt0d0hjWEFKSDhuaVFQdUV3ai9IeE9NWjRneGNiMWxaTzFpcE15djhZcGE1eXB3VkVYVHozSFF3OG9WbHVQbmo4d25lWFdFdnYrbVBFWHJDOUQvSmVlZmtsQUNDNTRhdW81dkpYOGJlYmhSZWd3WFhJTzlyWUJOWnlwdlFCOHV6S21meUtJUTg2SDhsdll0N3U4cURsY2VkVWM2WXY0cWlYS0ZLMjVTTUZZeks4cjNoamFZRTVmT0NBWlRQNFhUelV2TEdGci9JemI1M3lEN1ZjTHdtMGFLbXo1dXpjcm1wTmRKYWdNMDJwaXRhckxZV3ViRXlzSkdkTkRrVkFsTUtjdGhubitqVVAwWEdVRUljTzE4dVp4Y2thTVp4WWlwTDJYdHdWaGJNY2pIeE5RekhSaFN2WGRWNFgwYmNaZTMrMzg4ZEVBNUxSemZsU0tnaU56UStQSTFTa1duODVNVkJVVGVjZ1FzYlVPZnljclNiRCs4VlR1MGtaaXNzMXFpV2RHUFVIRXZCN0VoaUlia2dJSW1SeFVoRkVIcEtWakpEUEVnMVNEV3lLWFVPYWltTW1wMmVIdFZpc2M1UkVLUTRlUVpLR2NaSS9hS2tMRFdIbys3WjdocDBwTnY2YmZWM3EzODRxOUhTYUdhTlZGZ3ZoWXNNdklSZ1Arcis1ODZjc3A5bHc1bzFFSG41MzV2V215a3hJOWJyWGc2a3J6bC9iRUVuT1h2TG5qVW5oTTEyVkhxWUV2dzlQNDM2ZUd2KzRYTFVkeVY0KytzZVBreDZIS2krY0dMRjdVZ3ZXdUhROFJYbUM4dDNkZjJPY05tdzcvcVY2MWMyandoVCt2WjA2UzcwUDFyYzdMOEFwbHowdTMzKzBaSlpnVnNoOExyTHRicTdqSTJvcFZBV2FzNUdSVHFKcERDYzlCSjZxbFBQQnRubCtQZkY0dkNUZld6Vnp4RDVWOVg0Nk1FUmt0b0U2N1J3c1ZvTkYrdHdCemZlNk4rVHhDbllaV0MzWkhQKzAxWUdpWTVNTE56RVNKRks2R211Rk9aeGpKbk5TSlAwbjhic1pLWjRtZSt1dnhhYzZqblQxK0t1L0tjS0gxS2Fvd2RIT0dvYlI2ZURiYkg1YVRXSndPVXJFMGlMUmg3WmlGQ0htUmw3bUtrU2hKNjZOb3VwOUxXeStGa2dhR1BwSzJwb2pOZnZ1ZzJJOXJMdXR0TERoYnVHbDNWa2l4b3NwajdlcEVtOVBCbEMzR0R1WGQ0aEM5SFdGd1RvY1RicWIzdEwwcGkvL2o4cS9TT0l2TWZhL1QvdUJnaUh3NmJkTHpoNnVkVTFhbHZaMWdOTTBwaHRPd3dIdjVOeTBzNmFyWmM3WElIcXk2Ry83SjE5blMrNkd5MEZJNSsrdmY5MmNmVEk2WFdCYy82YWVQV3ZYK3BmNnJPVHJsTGNKa0U0bnoxcTIvMXpTUU9ZellPLzIzYmRXZXhTbU5PMXhaUTBwTXNQVDA0Y0x0UU4wMVY2bTJFb3diUzVLMlM2YUlxMFJPcGEybDZ6T29qeXZzYmE3clpjdjFYdlE4anl0L3lxMW5qZDBNdnI1QlNmU1QzbWJXNXZGMVdkVEc0QkQ0WGRZL3ZrVGd4bDNXSjg0bzNKblpEVGxkOFZyTWl4TU43ekhyQmNKdWJ5MmZmQ0RvTVdPZHFtRFBVZTlDVDRjQlZ0YUdGTjJ0a2tSeUdzRGRDRzZBSzRRaVBUTVhWdFVnakNTUXpRQkZOMUxrS3diS0tMYzFrSzJyZ0o0dFIwNGVUNEJPR0UxT1FKL0RodDlaRS9NUDFBNm9FWjN5L0dldS9iT0ZzRWQyNndlV3RuamlIek5xRTJORk5DSldyTkxOVnQ4cEJyejJoandpN2JyazJkMXF6L3FtTVdKWndwUGh0L3RxVHQzWlNEcHhJT0cvYSttREpud2xEOHBlTHFVNnZ5QnZOLzM3T29JNitYNHo2M3VKWjFITUpRNXN1aUVabDZYa2hDVjQwNEF4TlNEZlowUmxSRFR6bDcyMFFtNDFYakxQMVl6NkpBRXliYVAyME9JMTEyalNLQTZFd2I1eEFZU1dmYU9XYzgvMGwzbzRZQm9yQXhJaUNNdWo4MGpBcUVmV1BENUZUTGdFZEttOHJ1VUxXa3BmSCs3UFlXWlZvYUUxT1pJdVV1TzFwVXlUeGREWnFiaDlicWRHaGRibTZOVEtldmxjR05ySU1iV1Z0NlVXclIrS1Y4TGVCN1RNUTk0aDNyd3E5WDFNc1M0ekZVRTRmVnkwZi9FdjZLY2V1NUNYbUcrclhVNGp1Tmt5UytyS2hKdEdXM1ZITjBRRkMwVDZkMTdYblpmTGsrbnIvbUIyS011V1MrbEV4Qy9MYVJNUE4xcGxBbVkrT3VHaklha1hYWGVJM0dPeVdlc1lKWUw0a2tUQmQ0eFVyRWpMQ242eWtvUFFuMS9tLzhveEZEZUx3aEJRdDlEODRSWkdNdWFTNHRnOThxYXcwdFVUdjk0NEh4VDFjYkZ5ckh4YmJQYm0rMzdENnBRWFZsalRTbFBvYis3TVRiMWJlTjczYkswT2NsSmVuMUdRMFJrYmVMNi95RDNGcVd0SnorSlo1Sitlc1pPRDFKTEtZYk5IcXF5Q1kyMERRMGcwZzhiSUliR0tJczlBYmEzUC84aUJkb3lJdUlkZkFPL1ZEOUpYT3lkOWVTSm9wOStCOXJ2bit0VzNxb3RLUE5rbzNyL2ZSMWQxdzNKNnUyemwvM2Y3aDdESGx0OVQzcmpCQzN3NTJtbE1uY012NG1vcEdSVWVPVithUDlsSXVxblg5Tm1qQWFscDV1Z29IZERSc09ETHhoeWM0Y090TVNhVnJpTEI2YkxNMVk3aFNralJjYVFIM0dTTFJPRTU2OHFJajlGc25SYXBiZzFZbFRGUDNsNkNTR3YrRXFhZjU2UTBPcHY4Y0NhVjdQVzVVNkZzUGlWVXBpZU9YMWxTWWkzZ25yRWpuRjZoaU9UWWM3dWZFNUN0WjVOQkVLY3FxSnlPcTVhNk5wR05XSCtwS3BMZERXbk92a0dDdUsyRjFyeWJkSk05d1ZsZUowbXdiWDFGZUw0akV0N1JkbmoxaXZ0M1gxcW1TTy85ZVN0bVlQdEE5YmhhNXpWbjJtWFpCMjBsWUg3bjQ4T3FFWWI0TXlDeS8yZ0oyOHZicmYra2VJZTVLNzZJK252Ti9pb2RQOVUwMVIrVFVKTmU5bythZVVNdzVjUFVmTUkwOFIzVUJ2ZjBmSGdyV2JtQnFaZlpYei9XcUp3UWFQWmtwR1J0UFVKSDZVbWNUTWxveklmSS9LTlp2N2o0U1dUOFMyRHh6aGp2VWFhWXZ3NWJLNHk5UmUyZHpEQTl1SE1LazdCZ0NvOFBJQ3dCNTdpSUh0Q05LTW9FZ3ZnZ3dnWW1EVVBZeTZQNFdOdXFhWHdHQkNZM3hDdXZPbkJBcnNraDRXQjFHdVBQL09kVVFIZGZsaXl0YzdMN2xPS0NueXlXZjZUNTVnYnJoTjVaa05kSWhYY1ZHVnNFcDhnQlRKYWs0cnVVc0R2TUpQQjNTZUhLK0ZjR24yYWRXSXBkL3BDeXlaSGtDMmR1QStkenJGTnU4ZmVPSHpmTTJDQWUzQWZNMzh6OUVYKzNjaDJpK1R4a1AwbDdqS21kVURMaWJUVlZmTjFMUzZHd3hVZXltemhXQlp3UVI2eG9PRE5ZS1RlSkZnSmU3VjFTMmg2MENjemhmbzZKRTBIWTlQMDBoMWdJQ1BBeXk2aGhCSjNVcGxoL1RscjNMUTVQRmE1ZzhSa0NvMlFmMGM2WjB5c1hJbURFSHc2OVIzcWtPSTVESTJYY1RqQUVTWGdIZzNWTXdWclloWkxJUmc2Zk8wOTRvWWlaUzk4S0hpUEQwc1FZM05FbnNZWjhYRUsrSVdFUXVwR1VESHNaVGpJWWxvY2ZGK0lrRE00WWtEL2wyZHlzVlBxUFpnMGs3MWpIUFVWRVBldU1KY00vRy8xSDlGeHpLSHdwb3diTDFzYUVDM25UY1o0WEdRNHFSSG5xOElLZUR3cFdSWUh2RzVwSWY2SGRQUHlaOHU1RXNUSlBKdXVVWWlaUy9YdkhzckJwek1GRzVFZCtpS1FJbzV1R2VPRklZRXZUYmVnOWVKMUpTRGlUNlhReGFxSXBRSmFBMlJvL04zd0dsZHIvMzhUb2czQ1NjS1cvNGVVODNMeGVPc1QvUlBvbWxrSnNYUkx1VlovTzJvc2ZtSjViQm1vV05RRkpPdkxPMDN0QmtDZzhBc2pHNHJWTWRsa3luendwUHpGOWVubGEybE16VHMyTVpHRE5qNFVkanBVTm1oc01IYmQ5OC94RFVTbitxYWtDL1M2SzQ0NHJkYjBKZXEwOE5DRG9URW5EYXBJb3VpaXBnKzI1Ly9VVmhrYTFxaktyUjAzMnAyM0JJTE81dlc4SXFxenYySW50YkRrZnRuTHhQbTlJamo3RWdqem9DVUkyYTZUQU5TWDdNRU1XV2NHNXE0bGJ3SGM5WUVNWmcxQVVnYkxhRjlhRi9hai9hbkEraEFPb2lXMGpKNktCMU1oOUJ5T3BRT294VzBrbGJST0IxT1I5Q1JkRlI2OUNabWJRamtSTFViejR0anpsQVRrU2J3LzduMkVxUVM1TG9VQ09jNjVGYmxWNUUyQzV1d3hNNXphSGpDYjI1MVBnQnJmR1YrVGFpQ2p1eGI3RUxCYlhYenpIU3ZkOUhRNjZYNEwyanlETXljWGgzUlpLZ2xCVmVEMG9UcmlDNFI4SmxQU1dUcFZ3ZU5UV2JXcjR1VTQ4Ty9TM1czeWpmTmM1czJmNVlSemZ1elVQbzZnNURjeGcxbWVVbmdCamxTZ2h6aUlJYzB5T0dhOGJ6eHZNTEhFd1VjdndPT3R6bnFVRnJaZlA4UG9LeGFVSE1NYXMvS0MxaC9BVjBRMEFzQkhYR2FXcnQ2T0hqa1V2clJLUUg5RXRBMUFiMXppcURlbXI5QjlTbjVLRWh1Q3BLblRqSGZCd0ZMYnpVSWVmSmE3ZW00Z0w0TDZMNmczUUxPT05MMDVPRHE4TVMrSEF2RzUyVW5nS2RXVVhzMmpJQnRJMkR6T0RucVhCelZ2TXFhTFkwcXVubTVLbnd3Qk1xc0lmR1JFYWZwZElPa05qNk1WUXhLKzRnNFZJVWx4SXdvdm1yUDc5UU9mYmwwVGpIbzl0RGIwSzhhbDg0b0JtWFdrSGdIaWNJU1FnZmlOTjg0YUZxSFVad2NVSzlEa1dDUXBzWEhHMUZZUXFZaUNrdEpPdUlnOEZIakVkWGdORDY1dngrUXBDKzJZazFsdEVCVlFyQ014TCtYY0pvSExoaFBXTEVUcTJZOVR3UnBlQUVHTVZPa2lrSWJwTEVXc3B4aVFwWlV6aDhYNXZkV3JEbHFwTE9YZmdjWXBHbUcwSUVvdGhOOCtGOW8wK0VuQW9PT3ZYZm9wUmlVMXBDVTZJakN0RDRqZmxsTXlmTGhBV21ReDlJZy95UlNxc0tTazRqNFpURW5LOG9ETVNoaVlsQjgwaXRWWVZwUEVTY3JMempFQklPU0dxSUpnU2dzSlVwRVlkcFFnRGhRUGFaNEJ3YUphVzNXeGhrZEFjQWZrMkluR0pUc2dpb2lxQ0h4ZmhLRjZVSUZvckRrc0lGNHhyRU1FWSthSEtNYW5CeGxIcm9LQmtXNis5b01vblhaN0R1R2taazlKU3NTWEtrSzA3cUFPTVBXQ3k3SENLa0c1MkRacE9raUp4QnZtYmZzdlMzZUFPczRCdEZXQnNvMGMwOFFoWlcyQzFHVjduUkdHUlZETERUTGRwaU9wclVBc0lhUjNxT1R6TUdwZUpESGRXeDVOV2lwMTdOb1dkWGtWcE5iYlc1MXVabnhoRjQvczhaWE5idG9aZitlTTluclZGallzNGRuVjlUOERPT2kvQTdWcENaZFRpUEs0TVE2M3N0YUIzK0t4UEsxSDhpditRMHdTMmIxbkNOUTd2T3JYMzNWWUpVL2VyL212Ly9PREpveGZvaGY2NmY4citodEFWaWpINmxGUlFBcXFDL2FReXJKUHFCZEo4SXJZRnpaZXlLMDk1eUhyTFRkcC9iZnhjcU9BYjdCRHZnR2pEdG5IY1VQTm5ib24wZlo3UUVGWlZhb2Z0YTUvd2plRjBMeUhyNExTL0h1SnB2d0MwZ2FyaFNZVk5nMzE2elJKNU1ML0JtbTRGdXpoYUQxMUZLQm4xb2Z2SGUzaGpaZlFPcXpKSmhDd3N1UWE2YTlldW00Q3lBTDhZWGFicUI5MXg3VTVOeVVCVEtSTkJ2WHNLZ3JwbGV0emsxWnBHcHpmd3Y4bXNZQ1FEWUNKcUdsV2YyTHNiYkhhelNpSm1yb1hnVjJjMjAwZEs4TVhBR0d6QW5QOUcxSjJWUXdYdjBQVVpwRGFxaytMYkV5enJjMXRIMXBWcis2YWlnbGcrSXRkQkVsTGF0MHBTejVYZEVMV0dTdVFMMlE5R1p2QytOeGV5TksxaEUxWEZZcDNyWHNSR1pYZEZONzNvdTlrNHhtOEJBbkFxS0hRYnFJUm9oMVpabFRFOGtveFVRb01jaVp2SzV3ZHhRVXpHWjRXRlFQRXh3UlJXVUJTb0pSSWNUMEpmeGdFQ2daYnhjY2U4QmJLOTZDVkl3ZVFVOHMzbXJMS3BVWnRoU05maDVkSUxyOHNLd2t1b3greTBiY2FZdDU0K20xQnV4cU5IclpDVXJ5ZEVmbk82dUo3S2wwVDVaZHJ2WHJRREVad1dYcXRaSitwczBqdVV4N3hNZjZMUnMxYzJxOTd1bXZTVjhOZkU1bm9zUG0vcHh2amZjdlk3bmxkOEhxMk8zYjgxT1ROZTBwNzlSblIrc1RRT3lCejNZRXpFRFVIb3JaM2NKcXhObmVaSlBVSzlsQjFuK3BjRnRIUXhzVnJvWXlkbWZJYWpZWDNqeEo1aW1aMUVGNlh6cGVqc2NBNEI5dzhnUGZ6d3JLZ1pPQzFGbmZoWmlpL0U5Nk5ZU24xYStTWVFNb2IxSmNWZ1c2OUxvOWpvd2VyS0xXMTVEQjBuN2tZQ1VyYUZDMDdPa2hSTlNoM2F5NzdwN2lGRjVIR05sSG1QSjRwWm9NVGtZRGFWc1ZodzlyOWRUb2FucTJwSGN0Ni9PZVYrWHVkZTZaYnY5NjJiNitYM2hEcENyMEt1R21aNXk0aHFZYjcraXBlU1loV0FueDdNWGFRbU5oQ2x4VXhsbFlmb2hKelBKNy9pN0pjYTlBUDdmcTgvUTlmWVdoQ2VLTEhXRjB2VWVqWFZobmIrem5LTWN2bHIxRGNHZkZ0WnBGZFdQUlVic1ZYcG5QK1pydi81WEZPY3pQanorMTdMQjUvM1gzRmYrNC9FZnZjUW9LRlltVk43N2lPMzY2Vmh4MTdwZmZjYUt3dlNBRVhVNDlRYnFDZHRzVVFKYWFZeTV5blRrM0ltWU8wR0EwUlRKbHpBT3MwMnVJSXlBQ3NrUkZxZ1p3eW9FN3VoRkE0MWtEZ0hXL1VCRHREcnZNNndLcEtrQThmaFpNSnRjSDlmajhaa3lWTWlZbWM3aGVzODFSR0VXS0xxQUJpK2FLUFFCMzU1eGY0ZHdFN3B4VEU4L01CU1J5ZllNam9HdHhlV3JjQ1VSMTVFSVQ2b051UmdIeWFEYVJFY0dzb0JjWCtwV3d5Z0F1T2pnWE8wNWZYdGtiUnVwRmFVNm9wY0FnWFIrVmpBc0NEK0JoaDFnWkRuMEV5dHNXN0QrU3ovS21oZGNSMTdoZ0lYUGlBemxVYlhRQ2pJQ3FWWGVURFppdzYxVEsxVWZHcTdnbDBRdU1XQ2tzUG9YblRKVXFKaVlMcEw0WXVyZUJVc0o0VWtFaGp2NFRDU0VNUDJMTlYxbXp0VExMUi9HanZXdWpqd1JDZmM4eVQ1aURTK1ByaDR0RS9abHIrWmxhbm5uUDRzem80bjBaWkxSOGNjbGt1VnBQNTVPNk1TWC80UzJlVFlJOVNSSytYWTU4RXcvTmh6M0pNQ0xPQVNKeU1mYkVkQU5mMWtMRnBHeVRtejlxWHZXd1hTekREK2tHcVJxdkdBRUdlbTZ3YmlCUVo3L0hhV0RGcHBXRnBvaENMTllxdHZhMDJ6QTcyZ1lzeUVMZnZKT0JaU05lQ29tZ1J1SExBTVFMNjhJRFZSN1hiYXo2Z3lEcmpaYVNVc1pCRHRqRFY2c0liR3hzYkJnUGpkdHRRUDNrMk5vaUE4R29ER3NKWitsNWQ5STBlM292c0dKY2ZCMjQ4NHhKQU5GRTVCQmpiRnprb21nUTlVWHhQcUdvaFFlSExzTXpEQm5KcnVnSXJidlZWdWNNVVRjc0Z0VFVnUyszSDVVdWx5UnFFckFEcUtXbUZoRkEyK2pReXJCN1RIMm9LSEFNVTBGNEV1V0Y2R3ZuaXFpblJVWU5kekhnYkU0c3FidkJHZkxqNk5xajd5K2grblZGaWdxeFFFS3hSZGpVQjVudGxCV0RxSjMwd2tTNWZTNi9PVzNvN0xWS1lmT0xreVFuWTUxTWpaWEhTd2dFRk5pdlk1R1FlU3NHWEFTOGVSMFdLMGhMQjV0dHF6bGRBb1FYQkpPWG1xdmM1SFVXWFVwbzBHMnpDRDhWbVJzODM2R2oreE8xSEJsNGNJMmZvekN4WEhUZWRnQWxydU1sV29selp1QU1tN0tpWTVDQlFVb1lTM2R0ZWRKeVU3MU44dTQzekhNMXNLL211UnB3eU15MWg2ZHIzdzd0Z3I3dGRaQlVCY21BSjZadXpUTzhyRTlzTmh1NG1LcmliVjVnN2F0cjZYR3Z6UkFyenkrN1E5RjBoSk1aQ1hmQ1kzeGNpaEYzQ01UWndob2lMcmdiMW5nbCtRLzd4eVQxSzVDTDBxWEF6Q0I2RHRvM3JVZWtuNlUvcGl6azVFMzBrVWkwOU9yTVZUS1dFN3kwVzhmbHhSWUI4QXpJWm1Zd21YQldoS0pFSDB0WiswMGtFOUlNUHVId2pjQUpBSTF5WGxNSnFxMklaQ2dFeHFaMFIwaTA2aU56SG5WSUlHWVkzVVcyR1EyTnVYNjFsUlZ3SXlVKzJSRmpKNmNROG1pMmxDeUNiRWlGMkRLSnRLM1ZqQVZxSEFnUmdBMXhtUkFpaUxFc0VPYmJGN28yMEFRRDFNTG5HQTBERG1WU0Q5aGZGM2IzYjdkQUdKUlBWbEFSS0F6SmN1dG5zemJTQ0NQbzFpbEtqTlpuWWp1ZENPdE5ZNjhKVTlPVjdMSTNDcVNVTlNYUThzQktuSmdYQnVVZHhGczVzQnYzRktYUlBmUTZQTnNyOHlkbGI0RGI2K3dic0srSzBWN2dJanBTbTRZY1Q2U0xKMmxkcVkydUh4RGpITHVoZzVNODhVbXR6eHNQQ09ydGg2cTVQUkVIWWMwUSs4TERtbkgwajVDdWxNQnliUktJZC8xSGhFR244ajdXbmEwQldBUmlVWFlzV2NrU2JuWnlkQzZjdEhsalJyekpXOEc4T2ZWalRyWFlqR2xrVUZvYm5RUXcrMUJxV241cUdDUnJzTVNqY2RnbG55SVNRYUsreXR5R21UczM2dFB2ekNxOVdxS3hCTmdHNG4xOUFBb0ZBV0F6V25XUnBWUlhxN1lQU29HSzdTcGVlR1RZYjBpWFVpVVE5cGhJc25YbDRNWG5iY2RubGNHWFVhSERRQW1OdExPY0xmUnlnWnM4NTl0N2gzTlVqRk1ETmMzWUJwbVFNeUVtREMwNUZES0JWanJZeUg3TzhqOVArT3lhaGRTdVVSSnNZTjhVN1JvbFNwUW9VYUpFaVJJbFNwUW9VYUpFS2NxRlZKTVNKY3JaNDhCV2xWMHpFbHJrbFNGY3hZY1E1SnVwQkNINU5BSTdVU1BQbWgwcVVyclFxaDBRVUNaYkRqZFdNaG9nQVVNQUFBQUFBQUFBUUZoSUE1TVNFUkVSRVJFUkVjV0ZsSk1Tc1pvNURTTWlJaUlpSWlJaWFURlZNY0dlMlFqRm41dWpRYVYzVytaOXdWelRudUhCQy9jenIxbWVHK0V4cnAxVDh5UzVWUk1FaGdBQUFBQUFBQUFBQUFBQXdXTHFFaGRic2k1VExOV0dneUFJUWdnaENJSWdoRkM0a0FZbUpRaGVMT1FMNm9xT2NOSGtLYnZGUEUyYjR5VnRZV1VZdmJGV1l2N1NsQ1FTK2xGek9PS2RBcEp4T2hnclh1NVVYak9meE5OSFhOZkVxSWN5KzlTWnhUS1h6TUlybi9NMTM0KzlEWDZaS2Jtc1FDaUEyYnF6ZS94Nk5NYjI4VjUwaG84czZhZ2VHUHJZaVJVT0N2bEFUMmh5TXBHekhoY1RMZ2hjUUFLaEtYcVZCQWtFTVVMUWFmTEE2Mk1vYmQwM1BCdEZ6TEUxY0xwM2F1REl1YjNoaFczcmkvN25WRzB0SjA1ZHBjb21HeHVkK2J4MHBXWVA0eXdNbE9yc1p3T2F5ZlY0T2xWWlBWRTQvVHByZVpLdnRiUEdLN3RLOG1EUlBYNGowbExIVEtKOUlwak1XS2tQL1dpU0lJRDArWGlEbFZIWXc4NTUwKzdXeWNTQWRpUTZhU05lWE95MjJwN3FjYXJhdHNtZ0lhYk5QY0MxU0FpeGdJby83N3haWTEyMmNDU1dsL29QczFLSm1wTzNieTR4ekR5enpvSklIV3NrUVpmcUFyS25wbTNRcE9LRnQ1cUhxYkZjVndxdW90R3U4YmhOZEo1c2pSQ0xnb2dlS2tZOGQxUm0walJwSjJQVjE5eHV4ckh4YU9HU3lwZEpJR1V0RE5hMld4QVlOY054Wm1CNFY1elpLS09tc293TGVXTzVxRXR1WHphS1F2UjRwdkJPVGdxT0FwUFJKRGhERXR5RjkycjlUUUsyYVNma2FqcTZ4bllzR2ZJbHRtRmVyYmczbkQyWkFxYjAvUklpeFVjY25Sd2lHRHhWMG1VNzZtd1hQZ21CcklKT2FUcW1HbFpVVkZSVUZFVlJWRlJVVkJSRlNTMm1BZGNjcXNJS21CdHBDdmNFQW9GQTB6Uk5JQkFJTkUxTEw2U2VsQVFKalE3NHB3OVlFSW8zSUkwa1NuRkJmVG5tYlg1TDFmemZmREZEay9pY2FwZUdqbnk4bzRnSjNNanNnSFpqOGJ3MzB2dk9XeEZuY09kL083Q1l6NDVZMnpKWlhKakF2akFYZ2Q3dkFrbWFDRWsvMWZsWWUxSjI1bmtMMnJzb3VHVjRmZWhGaUgvZHFoNDN6d3YxNVlsbHJxZ05yL2pURnc0bFpnR3QyVHBmSXplSjNwQklKQkpDUXlGSndNcUJVUmhGNzhXRUdiTFczUktWYzg0WkFUNE1OaDlpeU9Gd09Kd2dpRGxIdU9WVU1oQ1ZkaU9QblVmbnZtS01pbDFTaHJRTnBESlRTQzFURFlJY0dnd0dneUZKeWRhd1c0Y1ZOYUtsbjNyU21STktjU2k0YS8zNE9aVzkzclBkRDd0dkRBL2lFU0txdWNJaGdpQUlRZ2pOREJYYkltTmUwczRTSlZxY0xTN2xNS0ZoSXBGSUpJUkVUYm1NZVk4UTJkcXpiaXNoYVFCYmZlRElnMEhsb2tiUU16SXlNaktadzhrMDkydkVxV3JVck9HUkkwZU9IRmtzV2ZGSTJyQ1VEeTI3eGxFWGNjT0tlbld2dE5WYmJ1bnF4MER6UFZhdXVDRTVlelM1S1RWckpnbVR6cURZd3lEcHRHQ1RQRUxWRXREUTBOQXdHTVBCb0xFSXNtVGNaYXhFT3NIdVg0L29DUjFtV0ZTWXZBUVZPL0l3Q1pJamJObWxPY2ZqdjZGUE5wMExuRzI0c2JHeHNXR01NUnNiR3h2R1dMeVlCcEt1OXVrVFh1U2VWYTVkcDVIaEFsUGhXS1BmSThVWmdxWE9JL0FabnlPdVNFcGgySEJFN0FsTjhjN3FFWTl1MG40NlY0KzRuQnBDRGtOaVFBb3RYc1g2RlJCZ0JEYlpmaUZ0ek15STN5aEQ2aG5nNDYzOU5BSDhlTmxwKy8yaUwvc2pkUTJDQWdVSStEOFNkOElQVzNJeS8zOCtFR0twa2VYcEZ2cTc3VjdBNlNEcmZuL28yMGp0aFlqV1M5S2VrNWVOcUgzakh5NDhsUXhWU3ZZRmVOdjlTam1JaUlCcm5PSHBSU3dkVVpvNVZEaThJdmxXT3Y5cWdGY3BVZnRNVXEwQ2F5elJVZWw4WG1pNGFON2c4VVRWajFwVHFVcHRaZzN3VjN6Q25KU2loQnpoaVJsbk9MQVNPaFVlRllSWUdVVmRDYWhRWC9HcXc5ZVN0cit3YXpLays5ZkdhQkFtMXdCdXJVTXBNV0cwUm5jUUtScDQ0OFBiSnBDemhWNWRQWkVxVXVObFVkc3R2TzVySFh1SjJsbXU1WXhsaFNjWk1hdlFDaW5GeGhDMmFXUkVFK1FaemhqRHU2c2ZFcEREaFB0NXJabFBYZGRxZ0w4SFhGdVc0T1BoT2dQekFPT0JjaHE0bGRnZG1lTVVLRnN2V1FqZzlyZklFb0JJOWZxWHFrYkNDOGhIbG14UWRoY0YvcHhUNFJPZWtGNDl3N2krZGcvWG5uOGZYd1BYQ09DNTlRcmVPajJFdDFVWFRpazhMRUlrdkxRWUJvQzNZN0FsQTIzcCtPb000MUMvbnNQcjZjM3dzUWR2YzI5NDYvY1EzaGVlaUY3cEs2Q25BRUJ3c21KQ2FDdEFsT0NWeC93MENSVTBNNnhQOFBqeWwrejd6T2dpNkNkK2xiZUlxeXUxRks1VmlNSTRqRVpnN0J1NEVqSCtKaHl0elJwWDdCTkZsUEVwK1AvM0lpZnhjNVozYmduSVA1WnpPVUVlRXVXcVZvWitGcjNla3lQenE1SGJxSWc1OHFuVEZMdEpYSGZGdk1mbWZVTVhBaVBYQ0tmQ2ZsM0s4ZmpmQTJOQm52aHlVUWdLMkVFQXBnQ3I1RE1TQkZpU3FQc2srbnd6UkExdUsxSWJ1OWF1RnQvMldCMXhLSVU2eGlpVE9nRzNPdFNKZk91bk9nbDlGSVVuazNIcUZFazdzanFWeDlpeS9XbmN4cmNRSUNNcVFLNEZtNG9RdEZnVnhXcU5La0htV0tBU2lZdXRrcmhXa2tvbXFCclZUdWJjckZJNGo4U1lTaEpWbW82bFFxVUxHMmUrOXhtQ3h4djV5T2NMTTVTS2lsS2dZREl5S3BoTVJvMHd5WXhxR0kxVHdpUUlKb3VKQ2Nhb1RoMmpmTVZNQ21ES2xNaG5VcUhXTEM5U2MxQ1dSOHk2L2RoQ2xVeVVjamdRTFZHaHNqeWRXV0t5NG85YXBPNS9ocG9hd3lXTEtTUnJLOEdIckwwdExSS1FLUk5rQ2JXc2Z4b1lwTXhtMklIdVdLMGcrWWd2dDhJMDBrRXhabFVLdUIvbUJJbldxTFhFeEs2NE1GcW4ySUlnbVJNVUg3QkRtcjJWcGl3NUxuSXl0bWgyS2FOU3owak9nN1ZPOEJXZ1pnV2laMnc0MDlpSUpSdHJqT05LVEVIWXV2QjVRZndHc0lBRmlsZTNnR2VWZFlXWVpuaHl6SWhUSzM1WWwva01XQVIyR1MyZ0RGaTFNNDRzTkZhSUQvTENYV01iWU0xREJRYlFuSEdOV0d4cFVhbXh0TkxFR01BdUttUE5BdGxLbExzdGM3dlAyZ0lOVTZsTUFZQ1AxT1ZFenN1VnlRSUJMTWNDN0EraDRnMVVMc0ZVUjdZREhhN0ZOV3pGemdrNzU5aTU4RTY4RlFKYTQxWlV3dWJYRHl0WWk0ZityUUVhemdVRWp3WndjRmVaeVFWVlNTRFY1SDBnRDVMSlFyVzVVWjRKd1VpeDdoUUxPT2FDbGtyNzZ1a3h1T09BNnlqUmlJYm1zQTg3blhBYlVMMGIxQVZreHdON2Y2cE5ISjc3bmtXZU1hZEIxTS95a08zSHFwaTRzRlBlNWpQYkdMMjhvUHB5YlFxNFBSeDR4V3BOcG9Ia2VydnI0eDN2Sit3NW5OMkloWEdxdkNRZjFuVjgzMmdIMHd6ZzFIUzRVUVVualF0SlF3bGdSbm9HNkJuUW5hUE84ODJwenE0ejJZOUErTUp1RmR3NXNCemtuK2hBZ3lJRUlDQ09SVGcvSXF3Ny9kKzB3ek90NXBxbDB4WVd0OHkwS0JKQ2hqbitjTXE5N0dDVnJUNzU2TE8xZHJqZ25HN2o1SnV2d0NVbTUxMTB6V1ZYWFBWY29YLzg2Uzg3RlhscmdmLzk2ei9GWG5xdDNYZ2xTcFVyVTZGTHBXcFZhdFF5cXpOQnZSY2FUTlJva2lrbXMxbGptcW1hVFBmS2dJTy9IV21ZbHUzMG4zKzU2OUVhbEpyQnhQdHNEcGZIRndoRllvbTByMTRkWkhLRlVxWFdhSFY2Z3hFQW9iNGJLRVJRekdTMldHMTJoOVBscnErTlNpOEFRakFLamNIaThBUmlrWFpKWkFxVlJtY3dXZXcrdnJidDJGd2VYeUFVaVNWU21WeWhWS2xIUHYwYnpwdk1GbXY3RGhBQUNNRUlpdUhkc0RJeE5iTTBza2lRRk0yd0hDOFVFNWVTMXBDUTFJU3FvZmkxbEpRVmlwS3NxTlFhclU1dk1Kck1GcXZON29qdmRMazlYbDhQYmhJdFhUK2IzOGx1L0xjdWU3K3ExOXpIOTNqNUdQR2hrVDhoZE9FbXdMUXl4eU1vaXdMa0t3eVlqK3pBSEd0QklrRWozL1YzYUNhZHdSVUxTM0RGVDNXTHl2WEt5OGtUaG9yRFBPQWlyMCtXNzFyQzZvWDVSWlF5VXZrb3BVcXdWQzBaVlNGUkp2Z3F0cHlUeWVvOTBURUcwUTNGWkRSRm5wbG1adUFYM1NRNmxvSnFxeW8yencvVnRpM0JuZjFVMWVqT2hjUjVRVG9mWjNkaEk1eXZ1MVBCOGFMckhVOVA5ZjI4WUJFOXVCRGx0UHVxTVI3NmViR0kvOGpqb1l4VmxWaXVseHJiQXNoVmZiT2Y3RGY3WkdWZUlxbTVsUlJ0U2ZHUExENUZXZVlFcGIxOXR2UXU3bm5LN3lzc2Z3cWc2L1R0ZnJyZjd0T1Z2UUJHQmVWSWRFYWs2TVBQOUR0dHN3NzdqSUJsdGxyYTZiTjhGN0hJNWJPVUt4Slo2QzJSNkhyckh5enYvSzVDc2xyWHVRWUc3Y1EvUDdSSGZRWHcvVlQrQk92MzFJeS9uQUNWVVU1WjlWSGJLY2VVbjkyUHN2RFkraG4wb1EveTZDUCs5c3JmNUluTWl0TWNPZXhpNnEvdFhEdVUraHRTYzA4c01TMW5RUkcxL3F1QWJNZ2xHL2RBc0RCWXBwQjlFRGtKSldGRVFaUSsxVWlsakF3bHdTU0V5RWtvQ1NNS29veW9pTGpLK25YTm9VTVZsTXF6VFlKaTVsUHJMcW44RE5kU2g3bzRtdnhpaGdBWi9yTnZMYjN3dEFtU0lid21jSVI2Rm1tVldtMEtIVXBoQTFqWFFRZzc2THJweGxHUThiRWhlRHc0NGFBRGs5Yk5qa2dsNWMyVGkwbmJlMlJ2aUs1TmhSeVJSSnVxREFvQkJCdUlmUm1UaEVKc3I5d3hpS0tUUWdYTkp2QzU0ZHRsRTFWM0pFazNUQWpSZGsxa1lkdUJkZ0pkQUFBQUFBPT0pIGZvcm1hdCgid29mZjIiKTtmb250LXdlaWdodDo3MDA7Zm9udC1zdHlsZTpub3JtYWw7Zm9udC1kaXNwbGF5OnN3YXA7fQpodG1sLGJvZHksLmNhcHRpb24scCwudG9hc3QsLmhpbnQsYixzcGFue2ZvbnQtZmFtaWx5OiJHb29kIFRpbWVzIEFyYWQiLHNhbnMtc2VyaWYhaW1wb3J0YW50O2xldHRlci1zcGFjaW5nOi4wMmVtO30KcCwuaGludHtmb250LXNpemU6MTJweCFpbXBvcnRhbnQ7bGluZS1oZWlnaHQ6MS40NSFpbXBvcnRhbnQ7fQoKOnJvb3R7LS1iZzojZTllNGRhOy0tdHg6IzFlMmEzMTtib3gtc2l6aW5nOmJvcmRlci1ib3g7cGFkZGluZy10b3A6ZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KTtwYWRkaW5nLWJvdHRvbTplbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSwwcHgpfQpAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOmRhcmspezpyb290Om5vdChbZGF0YS10aGVtZT0ibGlnaHQiXSl7LS1iZzojMTQxYjIwOy0tdHg6I2VlZTllMH19Cjpyb290W2RhdGEtdGhlbWU9ImRhcmsiXXstLWJnOiMxNDFiMjA7LS10eDojZWVlOWUwfQoqe2JveC1zaXppbmc6Ym9yZGVyLWJveH0KaHRtbHtzY3JvbGwtcGFkZGluZy10b3A6ZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KX0KYm9keXttYXJnaW46MDtiYWNrZ3JvdW5kOnZhcigtLWJnKTtjb2xvcjp2YXIoLS10eCk7Zm9udC1mYW1pbHk6IlZhemlybWF0biIsVGFob21hLHNhbnMtc2VyaWY7cGFkZGluZzoyNHB4IDE2cHggNjRweH0KaDF7Zm9udC1zaXplOmNsYW1wKDIycHgsNHZ3LDM0cHgpO21hcmdpbjo4cHggYXV0byAyOHB4O21heC13aWR0aDoxMTAwcHh9Ci5ncmlke21heC13aWR0aDoxMTAwcHg7bWFyZ2luOjAgYXV0bztkaXNwbGF5OmdyaWQ7Z2FwOjI4cHh9CnNlY3Rpb257Ym9yZGVyLXJhZGl1czoyOHB4O292ZXJmbG93OmhpZGRlbjtwb3NpdGlvbjpyZWxhdGl2ZTttaW4taGVpZ2h0OjY0MHB4O2RpcmVjdGlvbjpsdHI7dG91Y2gtYWN0aW9uOnBhbi15fQpzZWN0aW9uPnB7cG9zaXRpb246YWJzb2x1dGU7dG9wOjE4cHg7cmlnaHQ6MjRweDttYXJnaW46MDtmb250LXNpemU6MTRweDt6LWluZGV4Ojk7ZGlyZWN0aW9uOnJ0bDtjb2xvcjojZWVlOWUwfQouY2FyZHt3aWR0aDoxMDAlO2FzcGVjdC1yYXRpbzowLjYyOTM7YmFja2dyb3VuZC1zaXplOjEwMCUgMTAwJTtmaWx0ZXI6ZHJvcC1zaGFkb3coMCAxOHB4IDIycHggcmdiYSgwLDAsMCwuMzUpKX0KLmZ7YmFja2dyb3VuZC1pbWFnZTp1cmwoYXNzZXRzL2VtYmVkZGVkL2FyYWQtZTZkOWNhNjRlYS53ZWJwKX0uYntiYWNrZ3JvdW5kLWltYWdlOnVybChhc3NldHMvZW1iZWRkZWQvYXJhZC04NjkxYzFjNDFlLndlYnApfQovKiAxIG1vdW50YWlucyAqLwouczF7YmFja2dyb3VuZDojMmMzYTQ0Oy0tcHg6MDstLXB5OjB9Ci5zMSBzdmd7cG9zaXRpb246YWJzb2x1dGU7aW5zZXQ6MDt3aWR0aDoxMDAlO2hlaWdodDoxMDAlfQouczEgZy5se3RyYW5zZm9ybTp0cmFuc2xhdGUoY2FsYyh2YXIoLS1weCkqdmFyKC0tZCkqMXB4KSxjYWxjKHZhcigtLXB5KSp2YXIoLS1kKSouNXB4KSk7dHJhbnNpdGlvbjp0cmFuc2Zvcm0gLjI1cyBlYXNlLW91dH0KLmZse3Bvc2l0aW9uOmFic29sdXRlO3dpZHRoOm1pbigyMDVweCwyN3Z3KTt0b3A6MTQlO3RyYW5zZm9ybTp0cmFuc2xhdGUoY2FsYyh2YXIoLS1weCkqdmFyKC0tZCkqMXB4KSxjYWxjKHZhcigtLXB5KSp2YXIoLS1kKSouNnB4KSk7dHJhbnNpdGlvbjp0cmFuc2Zvcm0gLjI1cyBlYXNlLW91dH0KLmZsPi5jYXJke2FuaW1hdGlvbjpib2IgNnMgZWFzZS1pbi1vdXQgaW5maW5pdGV9Ci5mbC5he2xlZnQ6Y2FsYyg1MCUgLSBtaW4oMjI1cHgsMjl2dykpOy0tZDotMjZ9LmZsLmE+LmNhcmR7dHJhbnNmb3JtOnJvdGF0ZSgtNWRlZyl9Ci5mbC5je2xlZnQ6Y2FsYyg1MCUgKyBtaW4oMjBweCwydncpKTstLWQ6LTM0O3RvcDoyMCV9LmZsLmM+LmNhcmR7YW5pbWF0aW9uLWRlbGF5Oi0zczt0cmFuc2Zvcm06cm90YXRlKDRkZWcpfQpAa2V5ZnJhbWVzIGJvYns1MCV7dHJhbnNsYXRlOjAgLTE0cHh9fQovKiAyIHBob25lIHNjYW4gKi8KLnMye2JhY2tncm91bmQ6cmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCA3MCUgMzAlLCNlNmQ5YzYsI2M4YjA5OCA3MCUpfQouczIgLmJhY2t7cG9zaXRpb246YWJzb2x1dGU7d2lkdGg6bWluKDI1MHB4LDM2dncpO2xlZnQ6Y2FsYyg1MCUgLSBtaW4oMzAwcHgsNDB2dykpO3RvcDoxNiU7dHJhbnNmb3JtOnJvdGF0ZSgtOWRlZyl9Ci5waG9uZXtwb3NpdGlvbjphYnNvbHV0ZTt3aWR0aDoyMTBweDtoZWlnaHQ6NDMwcHg7Ym9yZGVyLXJhZGl1czozNnB4O2JhY2tncm91bmQ6IzBlMTQxODtwYWRkaW5nOjlweDtsZWZ0OmNhbGMoNTAlIC0gMzBweCk7dG9wOjExJTt0cmFuc2Zvcm06cm90YXRlKDZkZWcpO2JveC1zaGFkb3c6MCA0MHB4IDUwcHggcmdiYSg0MCwzMCwyMCwuNCksaW5zZXQgMCAwIDAgMnB4ICMyYzM4NDB9Ci5zY3JlZW57cG9zaXRpb246cmVsYXRpdmU7d2lkdGg6MTAwJTtoZWlnaHQ6MTAwJTtib3JkZXItcmFkaXVzOjI4cHg7b3ZlcmZsb3c6aGlkZGVuO2JhY2tncm91bmQ6dXJsKGFzc2V0cy9lbWJlZGRlZC9hcmFkLTg2OTFjMWM0MWUud2VicCkgNTAlIDEwMCUvMjMwJSBhdXRvIG5vLXJlcGVhdCAjZWVlOWUwfQouc2NyZWVuOjpiZWZvcmV7Y29udGVudDoiIjtwb3NpdGlvbjphYnNvbHV0ZTtsZWZ0OjUwJTt0b3A6OHB4O3dpZHRoOjYwcHg7aGVpZ2h0OjE2cHg7Ym9yZGVyLXJhZGl1czo5cHg7YmFja2dyb3VuZDojMGUxNDE4O3RyYW5zZm9ybTp0cmFuc2xhdGVYKC01MCUpO3otaW5kZXg6M30KLnZme3Bvc2l0aW9uOmFic29sdXRlO2xlZnQ6MTZweDt0b3A6MTg2cHg7d2lkdGg6MTYwcHg7aGVpZ2h0OjE3MHB4fQoudmYgaXtwb3NpdGlvbjphYnNvbHV0ZTt3aWR0aDoyNnB4O2hlaWdodDoyNnB4O2JvcmRlcjozcHggc29saWQgI2VlZTllMH0KLnZmIGk6bnRoLWNoaWxkKDEpe2xlZnQ6MDt0b3A6MDtib3JkZXItcmlnaHQ6MDtib3JkZXItYm90dG9tOjA7Ym9yZGVyLXJhZGl1czo5cHggMCAwIDB9Ci52ZiBpOm50aC1jaGlsZCgyKXtyaWdodDowO3RvcDowO2JvcmRlci1sZWZ0OjA7Ym9yZGVyLWJvdHRvbTowO2JvcmRlci1yYWRpdXM6MCA5cHggMCAwfQoudmYgaTpudGgtY2hpbGQoMyl7bGVmdDowO2JvdHRvbTowO2JvcmRlci1yaWdodDowO2JvcmRlci10b3A6MDtib3JkZXItcmFkaXVzOjAgMCAwIDlweH0KLnZmIGk6bnRoLWNoaWxkKDQpe3JpZ2h0OjA7Ym90dG9tOjA7Ym9yZGVyLWxlZnQ6MDtib3JkZXItdG9wOjA7Ym9yZGVyLXJhZGl1czowIDAgOXB4IDB9Ci52ZiB1e3Bvc2l0aW9uOmFic29sdXRlO2xlZnQ6NnB4O3JpZ2h0OjZweDtoZWlnaHQ6M3B4O2JhY2tncm91bmQ6I2M4YjA5ODtib3gtc2hhZG93OjAgMCAxMnB4IDNweCByZ2JhKDIwMCwxNzYsMTUyLC45KTthbmltYXRpb246c2NhbiAyLjRzIGVhc2UtaW4tb3V0IGluZmluaXRlfQpAa2V5ZnJhbWVzIHNjYW57MCUsMTAwJXt0b3A6OHB4fTUwJXt0b3A6MTU2cHh9fQoudG9hc3R7cG9zaXRpb246YWJzb2x1dGU7bGVmdDoxMHB4O3JpZ2h0OjEwcHg7dG9wOjM0cHg7YmFja2dyb3VuZDpyZ2JhKDMwLDQyLDQ5LC45NCk7Y29sb3I6I2VlZTllMDtib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzoxMHB4IDEycHg7Zm9udC1zaXplOjEycHg7bGluZS1oZWlnaHQ6MS41O2RpcmVjdGlvbjpsdHI7YW5pbWF0aW9uOnBvcCA3cyBlYXNlLWluLW91dCBpbmZpbml0ZTt6LWluZGV4OjR9Ci50b2FzdCBie2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjEzcHg7Y29sb3I6I2M4YjA5OH0KQGtleWZyYW1lcyBwb3B7MCUsMzgle3RyYW5zZm9ybTp0cmFuc2xhdGVZKC05MHB4KTtvcGFjaXR5OjB9NDYlLDg4JXt0cmFuc2Zvcm06bm9uZTtvcGFjaXR5OjF9OTYlLDEwMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoLTkwcHgpO29wYWNpdHk6MH19Ci8qIDMgaG9sbyB0aWx0ICovCi5zM3tiYWNrZ3JvdW5kOnJhZGlhbC1ncmFkaWVudChlbGxpcHNlIGF0IDUwJSA0MCUsIzNjNTA1YywjMTQxYjIwIDcwJSk7cGVyc3BlY3RpdmU6MTMwMHB4O2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjstLXJ4OjBkZWc7LS1yeTowZGVnOy0tbXg6NTAlOy0tbXk6MzAlfQoucmlne3Bvc2l0aW9uOnJlbGF0aXZlO3dpZHRoOm1pbigyNDBweCw1MHZ3KTthc3BlY3QtcmF0aW86MC42MjkzO3RyYW5zZm9ybS1zdHlsZTpwcmVzZXJ2ZS0zZDt0cmFuc2Zvcm06cm90YXRlWSh2YXIoLS1yeSkpIHJvdGF0ZVgodmFyKC0tcngpKTt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMTVzIGVhc2Utb3V0fQouYmFjazN7cG9zaXRpb246YWJzb2x1dGU7aW5zZXQ6MDt0cmFuc2Zvcm06dHJhbnNsYXRlWihjYWxjKHZhcigtLXopKi0xcHgpKSB0cmFuc2xhdGVYKGNhbGModmFyKC0teCkqMXB4KSkgcm90YXRlKGNhbGModmFyKC0tcikqMWRlZykpO29wYWNpdHk6Ljk7ZmlsdGVyOmJyaWdodG5lc3MoLjgpfQouYmFjazMgLmNhcmR7ZmlsdGVyOmRyb3Atc2hhZG93KDAgMTBweCAxNHB4IHJnYmEoMCwwLDAsLjUpKX0KLmZsaXB7cG9zaXRpb246YWJzb2x1dGU7aW5zZXQ6MDt0cmFuc2Zvcm0tc3R5bGU6cHJlc2VydmUtM2Q7dHJhbnNpdGlvbjp0cmFuc2Zvcm0gLjlzIGN1YmljLWJlemllciguMywxLjMsLjUsMSl9Ci5zMy5vbiAuZmxpcHt0cmFuc2Zvcm06cm90YXRlWSgxODBkZWcpfQouZmFjZXtwb3NpdGlvbjphYnNvbHV0ZTtpbnNldDowO2JhY2tmYWNlLXZpc2liaWxpdHk6aGlkZGVufQouZmFjZS5ia3t0cmFuc2Zvcm06cm90YXRlWSgxODBkZWcpfQouZmFjZTo6YWZ0ZXJ7Y29udGVudDoiIjtwb3NpdGlvbjphYnNvbHV0ZTtpbnNldDowO2JvcmRlci1yYWRpdXM6Ni44JS80LjMlO2JhY2tncm91bmQ6cmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCB2YXIoLS1teCkgdmFyKC0tbXkpLHJnYmEoMjU1LDI1NSwyNTUsLjU1KSxyZ2JhKDIwMCwxNzYsMTUyLC4yNSkgMzAlLHRyYW5zcGFyZW50IDU1JSk7bWl4LWJsZW5kLW1vZGU6c29mdC1saWdodH0KLmhpbnR7cG9zaXRpb246YWJzb2x1dGU7Ym90dG9tOjE4cHg7bGVmdDowO3JpZ2h0OjA7dGV4dC1hbGlnbjpjZW50ZXI7Y29sb3I6I2M4YjA5ODtmb250LXNpemU6MTNweDtkaXJlY3Rpb246cnRsfQpAbWVkaWEgKHByZWZlcnMtcmVkdWNlZC1tb3Rpb246cmVkdWNlKXsuZmw+LmNhcmQsLnZmIHUsLnRvYXN0e2FuaW1hdGlvbjpub25lfS50b2FzdHt0cmFuc2Zvcm06bm9uZTtvcGFjaXR5OjF9fQoKCmh0bWwsYm9keXt3aWR0aDoxMDAlO2hlaWdodDoxMDAlO21hcmdpbjowIWltcG9ydGFudDtwYWRkaW5nOjAhaW1wb3J0YW50O292ZXJmbG93OmhpZGRlbiFpbXBvcnRhbnQ7YmFja2dyb3VuZDp0cmFuc3BhcmVudCFpbXBvcnRhbnR9CmJvZHl7cGFkZGluZzowIWltcG9ydGFudH0KaDF7ZGlzcGxheTpub25lIWltcG9ydGFudH0KLmdyaWR7bWF4LXdpZHRoOm5vbmUhaW1wb3J0YW50O3dpZHRoOjEwMCUhaW1wb3J0YW50O2hlaWdodDoxMDAlIWltcG9ydGFudDttYXJnaW46MCFpbXBvcnRhbnQ7cGFkZGluZzowIWltcG9ydGFudDtkaXNwbGF5OmdyaWQhaW1wb3J0YW50O2dyaWQtdGVtcGxhdGUtcm93czpyZXBlYXQoMyxtaW5tYXgoMCwxZnIpKSFpbXBvcnRhbnQ7Z2FwOjVweCFpbXBvcnRhbnR9Ci5wbGF0ZXttaW4taGVpZ2h0OjA7bWluLXdpZHRoOjA7YmFja2dyb3VuZDojZTllNWRjO3BhZGRpbmc6NXB4O2JvcmRlcjoxcHggc29saWQgI2M3YjE5ODU1O2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLXJvd3M6bWlubWF4KDAsMWZyKSAyNHB4O292ZXJmbG93OmhpZGRlbn0KLnZpZXdwb3J0e3Bvc2l0aW9uOnJlbGF0aXZlO21pbi13aWR0aDowO21pbi1oZWlnaHQ6MDtvdmVyZmxvdzpoaWRkZW59Ci52aWV3cG9ydD5zZWN0aW9ue3Bvc2l0aW9uOmFic29sdXRlIWltcG9ydGFudDtsZWZ0OjUwJSFpbXBvcnRhbnQ7dG9wOjUwJSFpbXBvcnRhbnQ7d2lkdGg6MTAwMHB4IWltcG9ydGFudDtoZWlnaHQ6NjQwcHghaW1wb3J0YW50O21pbi1oZWlnaHQ6MCFpbXBvcnRhbnQ7Ym9yZGVyLXJhZGl1czowIWltcG9ydGFudDt0cmFuc2Zvcm06dHJhbnNsYXRlKC01MCUsLTUwJSkgc2NhbGUodmFyKC0tc2NlbmUtc2NhbGUsLjIpKSFpbXBvcnRhbnQ7dHJhbnNmb3JtLW9yaWdpbjpjZW50ZXIgY2VudGVyIWltcG9ydGFudH0KLmNhcHRpb257ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtnYXA6NHB4O3BhZGRpbmc6M3B4IDNweCAwO2NvbG9yOiMxYjI1MmE7Zm9udC1zaXplOjEwcHg7Zm9udC1mYW1pbHk6bW9ub3NwYWNlO3doaXRlLXNwYWNlOm5vd3JhcDtvdmVyZmxvdzpoaWRkZW59Ci5jYXB0aW9uIHNwYW57Y29sb3I6IzY2NzQ3YTtmb250LXNpemU6OHB4fQovKiBLZWVwIHRoZSBvcmlnaW5hbCAxMDAweDY0MCBhcnR3b3JrIHByb3BvcnRpb25zIHdoaWxlIGZpdHRpbmcgaXQgaW50byBlYWNoIG5hcnJvdyBwcmV2aWV3LiAqLwouZmx7d2lkdGg6MjA1cHghaW1wb3J0YW50fQouZmwuYXtsZWZ0OmNhbGMoNTAlIC0gMjI1cHgpIWltcG9ydGFudH0KLmZsLmN7bGVmdDpjYWxjKDUwJSArIDIwcHgpIWltcG9ydGFudH0KLnMyIC5iYWNre3dpZHRoOjI1MHB4IWltcG9ydGFudDtsZWZ0OmNhbGMoNTAlIC0gMzAwcHgpIWltcG9ydGFudH0KLnJpZ3t3aWR0aDoyNDBweCFpbXBvcnRhbnR9Cjwvc3R5bGU+PC9oZWFkPjxib2R5PjxkaXYgY2xhc3M9ImdyaWQiPjxhcnRpY2xlIGNsYXNzPSJwbGF0ZSI+PGRpdiBjbGFzcz0idmlld3BvcnQiPjxzZWN0aW9uIGNsYXNzPSJzMSIgaWQ9InMxIj48cD4wMS4gRmxvYXRpbmcgY2FyZHM8L3A+CjxzdmcgcHJlc2VydmVhc3BlY3RyYXRpbz0ieE1pZFlNaWQgc2xpY2UiIHZpZXdib3g9IjAgMCAxMDAwIDY0MCI+PGRlZnM+CjxsaW5lYXJncmFkaWVudCBpZD0ic2t5IiB4MT0iMCIgeDI9IjAiIHkxPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMjYzNDNkIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiM1YTZmN2IiPjwvc3RvcD48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNkOWMzYTUiPjwvc3RvcD48L2xpbmVhcmdyYWRpZW50Pgo8cmFkaWFsZ3JhZGllbnQgaWQ9InN1biI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjZlZmUyIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIuMzUiIHN0b3AtY29sb3I9IiNlZWU5ZTAiIHN0b3Atb3BhY2l0eT0iLjkiPjwvc3RvcD48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlZWU5ZTAiIHN0b3Atb3BhY2l0eT0iMCI+PC9zdG9wPjwvcmFkaWFsZ3JhZGllbnQ+CjxsaW5lYXJncmFkaWVudCBpZD0ibWlzdCIgeDE9IjAiIHgyPSIwIiB5MT0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZTllMCIgc3RvcC1vcGFjaXR5PSIwIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWVlOWUwIiBzdG9wLW9wYWNpdHk9Ii4zNSI+PC9zdG9wPjwvbGluZWFyZ3JhZGllbnQ+PC9kZWZzPgo8cmVjdCBmaWxsPSJ1cmwoI3NreSkiIGhlaWdodD0iNjQwIiB3aWR0aD0iMTAwMCI+PC9yZWN0Pgo8ZyBjbGFzcz0ibCIgc3R5bGU9Ii0tZDotNiI+PGNpcmNsZSBjeD0iNzIwIiBjeT0iMzMwIiBmaWxsPSJ1cmwoI3N1bikiIHI9IjE1MCI+PC9jaXJjbGU+PC9nPgo8ZyBjbGFzcz0ibCIgc3R5bGU9Ii0tZDotMTIiPjxwYXRoIGQ9Ik0tODAgNDUwTDkwIDM3MCAxNzAgNDIwIDI2MCAzMjAgMzUwIDQxMCA0NDAgMzUwIDU0MCA0NDAgNjQwIDM0MCA3NDAgNDIwIDg1MCAzNTAgMTA4MCA0MzBWNjQwSC04MFoiIGZpbGw9IiM4NDk3YTIiIG9wYWNpdHk9Ii43NSI+PC9wYXRoPjwvZz4KPGcgY2xhc3M9ImwiIHN0eWxlPSItLWQ6LTIwIj48cGF0aCBkPSJNLTgwIDUwMEwxMjAgNDAwIDIxMCA0NzAgMzMwIDM3MCA0MzAgNDgwIDU2MCAzOTAgNjgwIDQ5MCA4MDAgNDAwIDkwMCA0ODAgMTA4MCA0MjBWNjQwSC04MFoiIGZpbGw9IiM1YTZmN2IiPjwvcGF0aD48L2c+CjxyZWN0IGZpbGw9InVybCgjbWlzdCkiIGhlaWdodD0iMTQwIiB3aWR0aD0iMTAwMCIgeT0iNDIwIj48L3JlY3Q+CjxnIGNsYXNzPSJsIiBzdHlsZT0iLS1kOi0zNCI+PHBhdGggZD0iTS04MCA1NzBMMTQwIDQ4MCAyNjAgNTUwIDM4MCA0NzAgNTIwIDU3MCA2NjAgNDkwIDgwMCA1NzAgOTIwIDUwMCAxMDgwIDU1MFY2NDBILTgwWiIgZmlsbD0iIzM0NDU0ZiI+PC9wYXRoPjwvZz4KPGcgY2xhc3M9ImwiIHN0eWxlPSItLWQ6LTUwIj48cGF0aCBkPSJNLTgwIDYyMEwyMDAgNTYwIDQwMCA2MTUgNjUwIDU2NSAxMDgwIDYyNVY2NDBILTgwWiIgZmlsbD0iIzFlMmEzMSI+PC9wYXRoPjwvZz48L3N2Zz4KPGRpdiBjbGFzcz0iZmwgYSI+PGRpdiBjbGFzcz0iY2FyZCBmIj48L2Rpdj48L2Rpdj48ZGl2IGNsYXNzPSJmbCBjIj48ZGl2IGNsYXNzPSJjYXJkIGIiPjwvZGl2PjwvZGl2Pjwvc2VjdGlvbj48L2Rpdj48ZGl2IGNsYXNzPSJjYXB0aW9uIj48Yj5GbG9hdGluZyBjYXJkczwvYj48c3Bhbj4wMTwvc3Bhbj48L2Rpdj48L2FydGljbGU+PGFydGljbGUgY2xhc3M9InBsYXRlIj48ZGl2IGNsYXNzPSJ2aWV3cG9ydCI+PHNlY3Rpb24gY2xhc3M9InMyIj48cCBzdHlsZT0iY29sb3I6IzFlMmEzMSI+MDIuIFFSIHNjYW48L3A+CjxkaXYgY2xhc3M9ImJhY2sgY2FyZCBiIj48L2Rpdj4KPGRpdiBjbGFzcz0icGhvbmUiPjxkaXYgY2xhc3M9InNjcmVlbiI+PGRpdiBjbGFzcz0idmYiPjxpPjwvaT48aT48L2k+PGk+PC9pPjxpPjwvaT48dT48L3U+PC9kaXY+PGRpdiBjbGFzcz0idG9hc3QiPjxiPkBhcmFkaG9sZGluZzwvYj5JbnN0YWdyYW0gwrcgQXJhZCBIb2xkaW5nPC9kaXY+PC9kaXY+PC9kaXY+PC9zZWN0aW9uPjwvZGl2PjxkaXYgY2xhc3M9ImNhcHRpb24iPjxiPlFSIHNjYW48L2I+PHNwYW4+MDI8L3NwYW4+PC9kaXY+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJwbGF0ZSI+PGRpdiBjbGFzcz0idmlld3BvcnQiPjxzZWN0aW9uIGNsYXNzPSJzMyIgaWQ9InMzIj48cD4wMy4gSG9sb2dyYXBoaWMgY2FyZDwvcD4KPGRpdiBjbGFzcz0icmlnIiBpZD0icmlnIj4KPGRpdiBjbGFzcz0iYmFjazMiIHN0eWxlPSItLXo6NjA7LS14Oi0xNTA7LS1yOi0xNCI+PGRpdiBjbGFzcz0iY2FyZCBmIj48L2Rpdj48L2Rpdj4KPGRpdiBjbGFzcz0iYmFjazMiIHN0eWxlPSItLXo6NDA7LS14Oi04NTstLXI6LTciPjxkaXYgY2xhc3M9ImNhcmQgYiI+PC9kaXY+PC9kaXY+CjxkaXYgY2xhc3M9ImJhY2szIiBzdHlsZT0iLS16OjQwOy0teDo4NTstLXI6NyI+PGRpdiBjbGFzcz0iY2FyZCBmIj48L2Rpdj48L2Rpdj4KPGRpdiBjbGFzcz0iYmFjazMiIHN0eWxlPSItLXo6NjA7LS14OjE1MDstLXI6MTQiPjxkaXYgY2xhc3M9ImNhcmQgYiI+PC9kaXY+PC9kaXY+CjxkaXYgY2xhc3M9ImZsaXAiPjxkaXYgY2xhc3M9ImZhY2UiPjxkaXYgY2xhc3M9ImNhcmQgZiI+PC9kaXY+PC9kaXY+PGRpdiBjbGFzcz0iZmFjZSBiayI+PGRpdiBjbGFzcz0iY2FyZCBiIj48L2Rpdj48L2Rpdj48L2Rpdj48L2Rpdj4KPGRpdiBjbGFzcz0iaGludCI+VGFwIHRoZSBjYXJkIHRvIGZsaXAgaXQgYmFjazwvZGl2Pjwvc2VjdGlvbj48L2Rpdj48ZGl2IGNsYXNzPSJjYXB0aW9uIj48Yj5Ib2xvZ3JhcGhpYyBjYXJkPC9iPjxzcGFuPjAzPC9zcGFuPjwvZGl2PjwvYXJ0aWNsZT48L2Rpdj48c2NyaXB0Pgp2YXIgczE9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoInMxIik7CmZ1bmN0aW9uIG12KGUpe3ZhciByPXMxLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO3MxLnN0eWxlLnNldFByb3BlcnR5KCItLXB4IiwoKGUuY2xpZW50WC1yLmxlZnQpL3Iud2lkdGgtLjUpKjIpO3MxLnN0eWxlLnNldFByb3BlcnR5KCItLXB5IiwoKGUuY2xpZW50WS1yLnRvcCkvci5oZWlnaHQtLjUpKjIpfQpzMS5hZGRFdmVudExpc3RlbmVyKCJwb2ludGVybW92ZSIsbXYpOwp2YXIgczM9ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoInMzIik7CnMzLmFkZEV2ZW50TGlzdGVuZXIoInBvaW50ZXJtb3ZlIixmdW5jdGlvbihlKXt2YXIgcj1zMy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSx4PShlLmNsaWVudFgtci5sZWZ0KS9yLndpZHRoLHk9KGUuY2xpZW50WS1yLnRvcCkvci5oZWlnaHQ7CnMzLnN0eWxlLnNldFByb3BlcnR5KCItLXJ5IiwoKHgtLjUpKjQwKSsiZGVnIik7czMuc3R5bGUuc2V0UHJvcGVydHkoIi0tcngiLCgoLjUteSkqMjYpKyJkZWciKTtzMy5zdHlsZS5zZXRQcm9wZXJ0eSgiLS1teCIsKHgqMTAwKSsiJSIpO3MzLnN0eWxlLnNldFByb3BlcnR5KCItLW15IiwoeSoxMDApKyIlIil9KTsKczMuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLGZ1bmN0aW9uKCl7czMuY2xhc3NMaXN0LnRvZ2dsZSgib24iKX0pOwoKCmZ1bmN0aW9uIGZpdFNjZW5lcygpewogIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy52aWV3cG9ydCcpLmZvckVhY2goZnVuY3Rpb24odil7CiAgICB2YXIgaz1NYXRoLm1pbih2LmNsaWVudFdpZHRoLzEwMDAsdi5jbGllbnRIZWlnaHQvNjQwKTsKICAgIHYuc3R5bGUuc2V0UHJvcGVydHkoJy0tc2NlbmUtc2NhbGUnLFN0cmluZyhNYXRoLm1heCguMDUsaykpKTsKICB9KTsKfQp2YXIgcm89bmV3IFJlc2l6ZU9ic2VydmVyKGZpdFNjZW5lcyk7CmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy52aWV3cG9ydCcpLmZvckVhY2goZnVuY3Rpb24odil7cm8ub2JzZXJ2ZSh2KTt9KTsKZml0U2NlbmVzKCk7Cjwvc2NyaXB0PjwvYm9keT48L2h0bWw+'), c => c.charCodeAt(0))).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}"></iframe>
                    <figure class="ar-media-plate ar-business-hero" data-loupe-idx="6" title="Inspect business card presentation">
                      <div class="ar-media-window">
                        <img src="${g[6].src}" alt="${g[6].caption}" />
                      </div>
                      <figcaption><strong>Business card suite</strong><span>PRINT APPLICATION</span></figcaption>
                    </figure>
                  </div>
                </section>
                <section class="ar-editorial-section ar-stationery-finale ex-reveal" aria-label="Corporate stationery suite">
                  <header class="ar-section-intro ar-intro-compact">
                    <div class="ar-intro-index"><span>07</span><small>IDENTITY</small></div>
                    <div class="ar-intro-main"><small class="ar-intro-kicker">BRAND APPLICATION · FINAL STUDY</small><h2>One identity, <em>many forms.</em></h2><p>The visual language of Arad extends across its corporate stationery and print applications.</p></div>
                    <div class="ar-intro-side"><span>COMPLETE SUITE</span><i>STATIONERY</i></div>
                  </header>
                  <div class="ar-stationery-composition">
                    <div class="ar-stationery-notes"><small>ARAD / APPLICATIONS</small><h3>Stationery<br/><em>suite.</em></h3><div class="ar-stationery-rule"></div><p>Slate blue, architectural linework and a restrained typographic system connect the individual pieces into one coherent identity.</p><div class="ar-stationery-swatches" aria-label="Brand palette"><i></i><i></i><i></i></div><small class="ar-stationery-end">BI–02 / FINAL PLATE</small></div>
                    <figure class="ar-stationery-image" data-loupe-idx="9" title="Inspect original stationery mockup"><img src="${g[9].src}" alt="Original Arad Holding corporate stationery suite mockup"/><figcaption><span>COMPLETE STATIONERY SYSTEM</span><span>INSPECT ↗</span></figcaption></figure>
                  </div>
                </section>
              </div>
            `;
          }
          else if (themeKey === "honarban") {
            customMainHtml = `
<section class="hb32-hero" aria-label="Honarban Studio — creative identity">
  <div class="hb32-waves" aria-hidden="true"><svg viewBox="0 0 1400 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><path fill="#c0c0dc" d="M0 0H1400V650H0Z"/><path class="hb32-wave-a" fill="#eeefe9" d="M-160 190C140 -100 410 -110 660 170S1100 390 1560 0V-180H-160Z"/><path class="hb32-wave-b" fill="#2b34b0" d="M-180 550C220 690 430 470 710 340S1180 300 1580 15V850H-180Z"/><path class="hb32-wave-c" fill="#191b3a" d="M-180 670C300 820 570 430 900 440S1270 260 1580 160V900H-180Z"/><path fill="none" stroke="#f2f2ed" stroke-width="1.2" opacity=".8" d="M-70 585C420 760 490 170 915 220S1350 250 1510 40"/></svg></div>
  <div class="hb32-hero-grid">
    <div class="hb32-hero-copy"><span class="hb32-kicker"><i></i> INDEPENDENT CREATIVE STUDIO / 2024</span><h2>Honarban<br/><em>Studio.</em></h2><p>Art. Strategy. Growth.<br/>A visual identity built around creative momentum.</p><button type="button" class="hb32-explore" data-hb32-explore>Explore the identity <span>↘</span></button></div>
    <div class="hb32-art"><div class="hb32-orbit" aria-hidden="true"><i></i></div><div class="hb32-parallax"><div class="hb32-card-back b2"></div><div class="hb32-card-back b1"></div><button type="button" class="hb32-mark-card" data-loupe-idx="3" aria-label="Inspect original Honarban logo"><img src="assets/57a9d6dce1.webp" alt="Original Honarban emblem"/><small>HONARBAN / 01</small></button></div><div class="hb32-art-label"><i></i> THE MARK IN MOTION <span>01 — 03</span></div></div>
  </div>
  <div class="hb32-hero-strip"><span>BI–03 / HONARBAN STUDIO</span><span>BRAND IDENTITY · 2024</span></div>
</section>
<section class="hb-ink-lab hb32-palette ex-reveal" id="hb32-palette"><header class="hb32-heading"><span>02 / CHROMATIC SYSTEM</span><h2>Color in <em>conversation.</em></h2><p>Four signature tones. Select a color to copy its exact HEX value and mix the inks.</p></header>
                <div class="hb-orbs-cluster">
                  ${honarbanInks.map((ink, idx) => `
                    <button type="button" class="hb-ink-orb" data-hb-ink="${ink.hex}" data-hb-name="${ink.name}" data-hb-idx="${idx}"
                      style="background:${ink.bg};color:${ink.fg};" title="Click to copy ${ink.hex} & load Risograph Overprint">
                      <small>${ink.role}</small>
                      <strong>${ink.name}</strong>
                      <span class="orb-hex">${ink.hex}</span>
                    </button>
                  `).join("")}
                </div>

                <div class="hb-overprint-box">
                  <div>
                    <span style="font-family:var(--font-mono);font-size:8px;font-weight:600;letter-spacing:0.20em;color:#2b34b0;">
                      DUO-TONE RISOGRAPH OVERPRINT
                    </span>
                    <h3 style="font-family:var(--font-serif);font-size:24px;font-weight:800;margin:4px 0 6px;">Ink Mixer Lab</h3>
                    <p id="hb-ink-status" style="font-family:var(--font-mono);font-size:9.5px;line-height:1.6;color:#41456b;">
                      PLATE A: #2B34B0 + PLATE B: #C0C0DC · Click any orb to copy &amp; mix inks.
                    </p>
                  </div>
                  <div class="hb-venn-stage" aria-hidden="true">
                    <div class="hb-venn-disc a" id="hb-disc-a"></div>
                    <div class="hb-venn-disc b" id="hb-disc-b"></div>
                  </div>
                </div>
              </section>
<section class="hb32-slogan ex-reveal" aria-label="Honarban slogan and visual language"><header class="hb32-heading"><span>03 / BRAND EXPRESSION</span><h2>A language for <em>growth.</em></h2><p>The original wave composition and Persian brand signature.</p></header><figure><button type="button" class="hb32-slogan-image" data-hb32-slogan aria-label="Enlarge original Honarban slogan artwork"><img src="assets/c609cca977.webp" alt="هنربان؛ نردبان رشد هنر شما" loading="lazy" /></button><figcaption><span>HONARBAN / ORIGINAL BRAND GRAPHIC</span><span>INSPECT ↗</span></figcaption></figure></section>
<section class="hb33-triptych ex-reveal" aria-label="Honarban graphic language triptych">
  <div class="hb33-top"><header class="hb32-heading"><span>04 / GRAPHIC LANGUAGE</span><h2>Three expressions. <em>One voice.</em></h2></header><p>Color, art and creative momentum — three original compositions from the Honarban identity.</p></div>
  <div class="hb33-rail">
    <figure class="hb33-plate"><div class="hb33-plate-top"><span>01 / CHROMA</span><span>COLOR STUDY</span></div><button type="button" class="hb33-artwork" data-loupe-idx="4" aria-label="Enlarge original two-color pattern"><img src="${g[4].src}" alt="Original Honarban pattern in lavender and cobalt with both HEX codes" loading="lazy" /></button><figcaption class="hb33-cap"><div><strong>Color in motion</strong><small>#C0C0DC / #2B34B0</small></div><span aria-hidden="true">↗</span></figcaption></figure>
    <figure class="hb33-plate"><div class="hb33-plate-top"><span>02 / EXPRESSION</span><span>BRAND GRAPHIC</span></div><button type="button" class="hb33-artwork" data-loupe-idx="5" aria-label="Enlarge original Art, Strategy, Growth artwork"><img src="${g[5].src}" alt="Honarban original wave artwork with هنر، استراتژی، رشد" loading="lazy" /></button><figcaption class="hb33-cap"><div><strong>Art. Strategy. Growth.</strong><small>THE VISUAL LANGUAGE</small></div><span aria-hidden="true">↗</span></figcaption></figure>
    <figure class="hb33-plate"><div class="hb33-plate-top"><span>03 / MOMENTUM</span><span>MANIFESTO</span></div><button type="button" class="hb33-artwork" data-loupe-idx="0" aria-label="Enlarge Where Creativity Meets Momentum poster"><img src="${g[0].src}" alt="Original Where creativity meets momentum poster" loading="lazy" /></button><figcaption class="hb33-cap"><div><strong>Where creativity meets momentum.</strong><small>THE STUDIO MANIFESTO</small></div><span aria-hidden="true">↗</span></figcaption></figure>
  </div>
  <div class="hb33-bottom"><span>HONARBAN / ORIGINAL ARTWORK</span><i></i><span>03 COMPOSITIONS · 2024</span></div>
</section>
<section class="hb35-finale ex-reveal" aria-label="Honarban brand applications carousel">
  <div class="hb35-heading"><header class="hb32-heading"><span>05 / BRAND APPLICATIONS</span><h2>Identity <em>in motion.</em></h2></header><p>Ten concept mockups. One visual identity, across physical and digital touchpoints.</p></div>
  <div class="hb35-deck" data-hb35-deck role="region" aria-roledescription="carousel" aria-label="Honarban application mockups">
    <div class="hb35-topline"><span><i></i> APPLICATIONS / COVER FLOW</span><span>CONCEPT COLLECTION · 10 PLATES</span></div>
    <div class="hb35-stage" tabindex="0" aria-label="Browse mockups with left and right arrow keys or drag">
      ${HB35_MOCKUPS.map((m,i)=> `<button type="button" class="hb35-slide${i===0?' is-active':''}" data-hb35-slide="${i}" style="--ratio:${m.width/m.height};" aria-label="${String(i+1).padStart(2,'0')} — ${m.caption}" ${i===0?'aria-current="true"':'tabindex="-1"'}><img src="${m.src}" alt="${m.caption} concept mockup" width="${m.width}" height="${m.height}" draggable="false" decoding="async"/><span class="hb35-plate-index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span></button>`).join("")}
    </div>
    <div class="hb35-controls">
      <div class="hb35-readout" aria-live="polite" aria-atomic="true"><small data-hb35-tag>BRAND OBJECTS</small><strong data-hb35-title>Merchandise collection</strong></div>
      <div class="hb35-nav"><button type="button" data-hb35-prev aria-label="Previous mockup">←</button><span class="hb35-counter"><b data-hb35-current>01</b><i>/</i>10</span><button type="button" data-hb35-next aria-label="Next mockup">→</button></div>
      <button type="button" class="hb35-expand" data-hb35-expand aria-label="Enlarge current mockup"><span>Inspect image</span><i aria-hidden="true">↗</i></button>
    </div>
    <div class="hb35-track" aria-label="Select a mockup">${HB35_MOCKUPS.map((m,i)=> `<button type="button" data-hb35-marker="${i}" aria-label="Go to ${m.caption}" ${i===0?'aria-current="true"':''}><span>${String(i+1).padStart(2,'0')}</span><i></i></button>`).join("")}</div>
    <div class="hb35-hint"><span>Drag / swipe to explore</span><span>← → Keyboard navigation</span></div>
  </div>
  <div class="hb35-end"><span>HONARBAN STUDIO / BI–03</span><i></i><span>END OF EXHIBITION · 10 CONCEPTS</span></div>
</section>
`;
          }
          else if (themeKey === "pack42") {
            customMainHtml = `
            <div class="pk42">
              <section class="pk42-hero"><div class="pk42-hero-copy"><div class="pk42-overline"><span>BI—05</span><span>IDENTITY STUDY / 2024</span></div><div class="pk42-hero-main"><span class="pk42-kicker">PAKAT SHOP / FORM IN TRANSIT</span><h1>Built<br>to carry<span>.</span></h1><p>Structure, clarity and movement. A minimal graphic identity for the objects we carry every day.</p><div class="pk42-hero-foot"><span>PACKAGING &amp; BUSINESS SET</span><span>ORIGINAL MARK / 2024</span></div></div></div><div class="pk42-hero-visual"><div class="pk42-technical-top"><span>FIG. 01 — THE MARK</span><span>+ 2024</span></div><div class="pk42-grid-stage"><svg viewBox="0 0 500 440" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><circle cx="250" cy="220" r="180" stroke-dasharray="4 8"/><path d="M250 15V425M15 220H485M70 115 430 325M70 325 430 115" stroke-dasharray="3 7"/><path class="pk42-trace" d="M250 42 425 143 425 315 250 416 75 315 75 143Z M75 143 250 244 425 143M250 244V416"/></g></svg><button type="button" class="pk42-original-mark" data-loupe-idx="0" aria-label="Inspect original logo"><img src="${g[0].src}" alt="Original black and gray cube mark"></button></div><div class="pk42-technical-bottom"><span>GEOMETRY / ORIGINAL ARTWORK</span><span>INSPECT ↗</span></div></div></section>
              <section class="pk42-section"><div class="pk42-heading"><span>02 / THE SYMBOL</span><h2>Geometry with <em>direction.</em></h2><p>An interpretation of the supplied mark, not a reconstruction of its original design process.</p></div><div class="pk42-anatomy"><div class="pk42-anatomy-art"><img src="${g[0].src}" alt="Original packaging logo"><i class="pk42-point" aria-hidden="true"></i><span>FIG. 02 / SELECT A FEATURE</span></div><div class="pk42-anatomy-copy"><div class="pk42-anatomy-tabs" role="group" aria-label="Logo details"><button type="button" data-pk-feature="0" aria-pressed="true"><b>01</b> Cube <span>↗</span></button><button type="button" data-pk-feature="1" aria-pressed="false"><b>02</b> Open edges <span>↗</span></button><button type="button" data-pk-feature="2" aria-pressed="false"><b>03</b> Motion <span>↗</span></button></div><div class="pk42-readout"><small>01 / VOLUME</small><h3>The container.</h3><p>The three visible planes suggest the geometry of a box: a compact symbol for packaging and storage.</p></div></div></div></section>
              <section class="pk42-section pk42-palette"><div class="pk42-heading"><span>03 / MATERIAL LANGUAGE</span><h2>Less colour. <em>More character.</em></h2><p>A proposed exhibition palette, anchored in the supplied monochrome mark.</p></div><div class="pk42-swatches">${[["#111111","Carbon","Mark · approximate"],["#E2E2E2","Fold grey","Mark · approximate"],["#FFFFFF","Paper white","Background"],["#B8A88D","Kraft","Proposed accent"]].map(([hex,name,desc],i)=>`<button type="button" data-pk-copy="${hex}"><span class="pk42-swatch" style="background:${hex};color:${i===0?'#fff':'#111'}"><span>0${i+1}</span><b>↗</b></span><strong>${name}</strong><span>${hex}</span><small>${desc}</small></button>`).join('')}</div><div class="pk44-type"><div class="pk44-type-specimen"><strong>Aa</strong><span>0123456789</span></div><div class="pk44-type-info"><span>TYPE REFERENCE / EXHIBITION</span><h3>IBM Plex Sans</h3><p>Regular for clarity. <b>Bold for structure.</b></p><div>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz</div></div></div></section>
              <section class="pk42-section pk42-apps"><div class="pk42-heading"><span>04 / PACKAGING SYSTEM</span><h2>Objects of <em>movement.</em></h2><p>One supplied shopping-bag mockup, accompanied by conceptual diagrams for the wider packaging family.</p></div><div class="pk44-showcase"><figure class="pk44-main-photo"><button type="button" data-loupe-idx="2" aria-label="Enlarge supplied Pakat Shop shopping bag mockup"><img src="${g[2].src}" alt="Ivory Pakat Shop shopping bag with black rope handles and the cube symbol" loading="lazy"><span class="pk44-inspect">INSPECT ↗</span></button><figcaption><span>FIG. 04.1 / IVORY CARRIER</span><span>SUPPLIED MOCKUP</span></figcaption></figure><div class="pk44-detail"><div class="pk44-detail-top"><span>04.1 — DETAIL STUDY</span><span>+</span></div><div class="pk44-detail-image" aria-label="Magnified view of the printed logo" role="img"><img src="${g[2].src}" alt="" loading="lazy"><i aria-hidden="true"></i></div><div class="pk44-detail-copy"><h3>Quiet by design.</h3><p>Ivory paper, dark rope handles and a two-tone mark. A restrained identity that lets the object speak.</p><div class="pk44-materials"><span><i style="background:#e8dfd0"></i> Ivory surface</span><span><i style="background:#171717"></i> Dark cord</span></div></div></div></div><div class="pk44-diagram-heading"><span>APPLICATION INDEX / 01—04</span><span>CONCEPT SCHEMATICS</span></div><div class="pk42-app-grid"><article><div class="pk42-app-drawing"><svg viewBox="0 0 320 230" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M74 76H225L253 100V204H74Z M225 76V204L253 204M74 76 101 100H253M117 76V60a31 31 0 0 1 62 0v16M144 99V80a30 30 0 0 1 60 0v19"/><path stroke-dasharray="5 5" d="M101 100V204M74 204 101 184H225"/></g></svg></div><span>01 / CARRY</span><h3>Shopping bag</h3></article><article><div class="pk42-app-drawing"><svg viewBox="0 0 320 230" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="38" y="60" width="244" height="132" rx="2"/><path d="m38 60 122 90 122-90M38 192l88-70m156 70-88-70" stroke-dasharray="5 4"/><path d="M38 60 160 126 282 60"/></g></svg></div><span>02 / ENCLOSE</span><h3>Envelope &amp; pouch</h3></article><article><div class="pk42-app-drawing"><svg viewBox="0 0 320 230" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m70 65 90-35 90 35 15 140H55Z M70 65H250M115 65l15-18h60l15 18M70 65 90 205M250 65 230 205"/><path stroke-dasharray="5 5" d="M84 184H236"/></g></svg></div><span>03 / TRANSIT</span><h3>Carrier bag</h3></article><article><div class="pk42-app-drawing"><svg viewBox="0 0 320 230" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M53 32H181L210 61V206H53Z M181 32V61H210M75 65H148M75 83H185M75 95H185"/><rect x="143" y="127" width="140" height="76" rx="3" fill="#f4f3ef"/><path d="M157 144H191M157 153H181M157 182H263"/></g></svg></div><span>04 / CORRESPOND</span><h3>Business set</h3></article></div></section>
              <section class="pk42-section pk42-fold"><div class="pk42-heading"><span>05 / STRUCTURE STUDY</span><h2>From flat <em>to form.</em></h2><p>An interactive construction diagram inspired by the logo's box geometry. Not a production dieline.</p></div><div class="pk42-fold-layout"><div class="pk42-fold-stage"><div class="pk42-fold-scene"><div class="pk42-net"><div class="pk42-face pk42-base"></div><div class="pk42-face pk42-front"></div><div class="pk42-face pk42-back"></div><div class="pk42-face pk42-left"></div><div class="pk42-face pk42-right"></div><div class="pk42-face pk42-lid"></div></div></div><span>SCHEMATIC / NOT TO SCALE</span></div><div class="pk42-fold-copy"><small>02D ↔ 03D</small><h3>Every fold<br>has a purpose.</h3><p>Explore the relationship between a flat surface and a three-dimensional container.</p><button type="button" data-pk-fold aria-pressed="false">FOLD THE STRUCTURE <span>↗</span></button></div></div></section>
              <section class="pk42-section pk42-source"><div class="pk42-heading"><span>06 / ORIGINAL ARCHIVE</span><h2>Back to <em>the beginning.</em></h2><p>The supplied 2024 artwork, presented as it appears in the original one-page PDF.</p></div><div class="pk42-source-grid"><div><span>FILE P2.PDF / PAGE 01</span><h3>The original<br>graphic mark.</h3><p>The original Pakat Shop symbol from 2024. The shopping bag is shown as a supplied mockup; production specifications are not confirmed.</p><button type="button" data-loupe-idx="1">INSPECT SOURCE ARTWORK ↗</button></div><button class="pk42-source-plate" data-loupe-idx="1" type="button"><img loading="lazy" src="${g[1].src}" alt="Complete original PDF artwork"></button></div></section>
            </div>`;
          }
          else if (themeKey === "dubai") {
            const colors = [
              {name:"Midnight blue",hex:"#051D5E",role:"01 / Primary identity",fg:"#FFFFFF"},
              {name:"Dusk violet",hex:"#44469C",role:"02 / Modern accent",fg:"#FFFFFF"},
              {name:"Transit blue",hex:"#4180CC",role:"03 / Active blue",fg:"#07172C"},
              {name:"Horizon mist",hex:"#A3C6CF",role:"04 / Sky blue",fg:"#07172C"}
            ];
            customMainHtml = `
              <div class="dx39-shell">
                <section class="dx39-hero" aria-label="Dubai Trips identity opening">
                  <img class="dx39-sky" src="${BRAND_ASSETS.dubai_skyline_display}" alt="Dubai city skyline with the original white Dubai Trips emblem" />
                  <div class="dx39-veil" aria-hidden="true"></div>
                  <div class="dx39-hero-top"><span><i></i> DESTINATION / UAE</span><span>BI—04 &nbsp; / &nbsp; 2023</span></div>
                  <div class="dx39-hero-copy"><span class="dx39-kicker">TRAVEL &amp; VISA IDENTITY</span><h2>Beyond<br/>the <em>horizon.</em></h2><p>A visual gateway to the Emirates.</p></div>
                  <div class="dx39-hero-bottom"><span>DXB <b>✳</b> DUBAI TRIPS</span><span>01 — DEPARTURE</span></div>
                </section>
                <section class="dx39-section dx39-palette" aria-label="Brand colour palette">
                  <div class="dx39-heading"><div class="dx39-num">02</div><div><span class="dx39-kicker">CHROMATIC SYSTEM</span><h2>Colours of <em>the horizon.</em></h2></div><p>From deep evening blue to the pale light of the Gulf.</p></div>
                  <div class="dx39-swatches">${colors.map(c=>`<button class="dx39-swatch" type="button" data-db-copy="${c.hex}" style="--sw:${c.hex};--ink:${c.fg}" aria-label="Copy ${c.name} ${c.hex}"><span class="dx39-swatch-top">${c.role}<span>↗</span></span><span class="dx39-swatch-name">${c.name}</span><span class="tkt-hex">${c.hex}</span></button>`).join("")}</div>
                  <div class="dx39-note"><span>PALETTE STUDY / 04 TONES</span><span>Colour values sampled from the supplied brand-book mockup.</span></div>
                </section>
                <section class="dx39-section dx39-identity" aria-label="Logo system">
                  <div class="dx39-heading"><div class="dx39-num">03</div><div><span class="dx39-kicker">THE MARK</span><h2>A city, <em>in a single sign.</em></h2></div><p>Two landmarks. One architectural wordmark.</p></div>
                  <div class="dx39-logo-grid">
                    <button class="dx39-logo-card dx39-logo-paper db-gold-frame" type="button" data-loupe-idx="6" aria-label="Inspect original Dubai Trips wordmark"><span>01 / ORIGINAL MARK</span><img src="${BRAND_ASSETS.dubai_logo_display}" alt="Original black Dubai Trips wordmark"/><span>POSITIVE <b>↗</b></span></button>
                    <button class="dx39-logo-card dx39-logo-night db-gold-frame" type="button" data-loupe-idx="6" aria-label="Inspect original Dubai Trips wordmark"><span>02 / REVERSED DISPLAY</span><img src="${BRAND_ASSETS.dubai_logo_display}" alt="Dubai Trips wordmark displayed in white"/><span>NEGATIVE <b>↗</b></span></button>
                  </div>
                  <div class="db-reticle-section db-gold-frame dx40-anatomy" aria-label="Interactive logo construction">
                <div class="db-compass-box">
                  <div class="db-compass-ring" id="db-compass-ring" data-loupe-idx="6" title="Inspect original wordmark">
                    <img src="${BRAND_ASSETS.dubai_logo_display}" alt="Dubai Trips Emblem Reticle" />
                    <span class="db-target-dot" id="db-target-dot" style="left:${dubaiLandmarks.wordmark.x};top:${dubaiLandmarks.wordmark.y};" aria-hidden="true"></span>
                  </div>
                </div>

                <div class="db-anatomy-right">
                  <div class="db-lm-tabs" role="group" aria-label="Inspect Dubai emblem landmarks">
                    <button type="button" class="db-lm-btn active" aria-pressed="true" data-db-lm="wordmark">
                      <small>01 · BASE</small>
                      <strong>DUBAI WORDMARK</strong>
                    </button>
                    <button type="button" class="db-lm-btn" aria-pressed="false" data-db-lm="khalifa">
                      <small>02 · SPIRE</small>
                      <strong>BURJ KHALIFA</strong>
                    </button>
                    <button type="button" class="db-lm-btn" aria-pressed="false" data-db-lm="arab">
                      <small>03 · SAIL</small>
                      <strong>BURJ AL ARAB</strong>
                    </button>
                  </div>
                  <div class="db-anatomy-body" id="db-anatomy-readout" aria-live="polite">
                    <small>${dubaiLandmarks.wordmark.kicker}</small>
                    <p>${dubaiLandmarks.wordmark.text}</p>
                  </div>
                </div>
              </div>
                </section>
                <section class="dx39-section dx39-print" aria-label="Stationery mockup">
                  <div class="dx39-heading"><div class="dx39-num">04</div><div><span class="dx39-kicker">CORPORATE APPLICATION</span><h2>Ready for <em>departure.</em></h2></div><p>A consistent visual language across the stationery suite.</p></div>
                  <figure class="dx39-stationery db-gold-frame" data-loupe-idx="1"><img src="${g[1].src}" alt="Original Dubai Trips corporate stationery mockup"/><figcaption><span>EXECUTIVE STATIONERY / CONCEPT MOCKUP</span><span>INSPECT ↗</span></figcaption></figure>
                </section>
                <section class="dx39-section dx39-outdoor" aria-label="Outdoor banner mockup">
                  <div class="dx39-heading"><div class="dx39-num">05</div><div><span class="dx39-kicker">OUT IN THE CITY</span><h2>Made to <em>be seen.</em></h2></div><p>Identity beyond the desk.</p></div>
                  <div class="dx39-out-grid"><figure class="dx39-banner db-gold-frame" data-loupe-idx="2"><img src="${g[2].src}" alt="Original Dubai Trips outdoor banner mockup"/><figcaption>URBAN BANNER / CONCEPT MOCKUP <span>↗</span></figcaption></figure><div class="dx39-out-copy"><div class="dx39-route" aria-hidden="true"><span>●</span><i></i><span>↗</span></div><span class="dx39-kicker">FROM STREET TO SKYLINE</span><h3>Every journey<br/>starts with<br/><em>a sign.</em></h3><p>Placed within the rhythm of the city, the Dubai Trips identity becomes an invitation to look further. A familiar skyline, a clear message, and a visual language made for movement.</p><div class="dx39-out-end"><span>DXB / UAE</span><span>END OF EXHIBITION</span></div></div></div>
                </section>
              </div>`;
          }
          else if (themeKey === "social") {
            const cards = g.map((item, idx) => {
              const ratio = item.width / item.height;
              const shape = ratio < 0.72 ? "social-portrait" : (ratio > 1.2 ? "social-wide" : "social-square");
              return `<figure class="ca-art-card social-art-card ${shape}" data-loupe-idx="${idx}"><div class="ca-art-frame"><img src="${item.src}" alt="${item.alt || item.caption}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" /></div><figcaption class="ca-art-caption"><strong>${String(idx+1).padStart(2,"0")} · ${item.caption}</strong><small>${item.width} × ${item.height} · ORIGINAL</small></figcaption></figure>`;
            }).join("");
            const collection = sp.socialCollection || "posts";
            const label = collection === "stories" ? "Vertical story rail" : (collection === "banners" ? "Promotional banner pair" : "Editorial post arrangement");
            customMainHtml = `<div class="ca-archive social-archive" data-collection="${collection}"><header class="ca-intro"><div><span class="ca-kicker">Social Media / Archive 03</span><h2>${sp.heading}</h2><p>${sp.paragraphs?.[0] || "Original supplied artwork, shown at its source proportions."}</p></div><div class="ca-index"><strong>${String(exSpreadIdx).padStart(2,"0")} / 04</strong>${g.length} ORIGINAL FILES</div></header><section class="ca-collection"><div class="ca-collection-head"><h3>${label}</h3><span>${sp.refCode}</span></div><div class="ca-art-grid">${cards}</div></section><footer class="ca-footnote">ARTWORK RETAINED AS SUPPLIED · ORIGINAL ASPECT RATIOS · SELECT TO ENLARGE</footer></div>`;
          }
          else if (themeKey === "campaigns") {
            const categoryNames = ["Gaming & Esports", "Travel & Tourism", "Cafe", "Religious & Cultural", "Outdoor & Billboard"];
            const cards = g.map((item, idx) => {
              const ratio = item.width / item.height;
              const sizeClass = ratio > 5 ? "banner" : (ratio > 1.35 ? "wide" : "");
              return `<figure class="ca-art-card ${sizeClass}" data-loupe-idx="${idx}">
                <div class="ca-art-frame"><img src="${item.src}" alt="${item.caption}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" /></div>
                <figcaption class="ca-art-caption"><strong>${String(idx + 1).padStart(2,"0")} · ${item.caption}</strong><small>${item.width} × ${item.height}</small></figcaption>
              </figure>`;
            }).join("");
            customMainHtml = `<div class="ca-archive">
              <header class="ca-intro"><div><span class="ca-kicker">Graphic Design / Archive 02</span><h2>${sp.heading}</h2><p>${sp.paragraphs?.[0] || "Original campaign artwork, preserved at its source proportions."}</p></div><div class="ca-index"><strong>${String(exSpreadIdx).padStart(2,"0")} / 05</strong>${g.length} ORIGINAL FILES</div></header>
              <section class="ca-collection" aria-label="${sp.heading} original artwork"><div class="ca-collection-head"><h3>${sp.heading}</h3><span>${sp.refCode}</span></div><div class="ca-art-grid">${cards}</div></section>
              <footer class="ca-footnote">${categoryNames.join(" · ")} &nbsp; / &nbsp; ARTWORK RETAINED AS SUPPLIED · ORIGINAL ASPECT RATIOS</footer>
            </div>`;
          }
          else {
            customMainHtml = `
              <section class="ed-gallery-wrap">
                <div class="ed-grid">
                  ${g.map((item, idx) => `
                    <div class="ed-card tilt-card">
                      <figure class="ex-art-fig" style="aspect-ratio:4/3;" data-loupe-idx="${idx}">
                        <img src="${item.src}" alt="${item.caption}" />
                        <span class="ex-fig-badge">0${idx + 1} · Expand ↗</span>
                      </figure>
                      <div class="ex-cap-line">
                        <span><strong>PLATE 0${idx + 1}</strong> · ${item.caption}</span>
                        <span>${item.tag || "ARCHIVE"}</span>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </section>
            `;
          }

          const curPosInList = projectIndices.indexOf(exSpreadIdx);
          const nextBrandSpreadIdx = projectIndices[(curPosInList + 1) % projectIndices.length];
          const nextBrandSp = folderData.spreads[nextBrandSpreadIdx];

          exBody.innerHTML = `
            ${customMainHtml}

            <div class="ex-bottom-bar ${footerExtraClass}">
              <div class="ex-type-card">
                <span class="ex-type-aa">Aa</span>
                <div class="ex-type-meta">
                  <strong>${themeKey === "social" ? "Social Media Collection" : (sp.typefaceName || "Editorial Type System")}</strong>
                  <small>${themeKey === "social" ? "Original supplied artwork" : (sp.typefaceRole || "Brand Typography")}</small>
                </div>
              </div>
              ${projectIndices.length > 1
                ? `<button type="button" class="ex-next-brand-btn" data-ex-next="${nextBrandSpreadIdx}">
                    <span>Next Exhibition · ${nextBrandSp.heading}</span>
                    <span>→</span>
                  </button>`
                : ""}
            </div>
          `;

          exScroll.scrollTop = 0;
          if (exProgressFill) exProgressFill.style.width = "0%";
          setupExhibitionReveals();
          bindCursorTiltCards(exBody);

          exBody.querySelectorAll("[data-loupe-idx]").forEach((el) => {
            el.addEventListener("click", () => {
              openLoupe(sp.gallery, Number(el.dataset.loupeIdx));
            });
          });

          // HOMA: Pinked Swatches + Live Shoebox Dye Mockup
          if (themeKey === "homa") {
            const identityStudies = [sp.gallery[2],
              {src:BRAND_ASSETS.homa_ideation_board,caption:"Homa · Initial ideation and raw sketches"},
              {src:BRAND_ASSETS.homa_logo_concept_board,caption:"Homa · Logomark concept"}];
            exBody.querySelectorAll("[data-hm-pack]").forEach(btn => {
              btn.addEventListener("click", () => openLoupe(homaPackagingConcepts, Number(btn.dataset.hmPack)));
            });
            exBody.querySelectorAll("[data-hm-study]").forEach(btn => {
              btn.addEventListener("click", () => openLoupe(identityStudies, Number(btn.dataset.hmStudy)));
            });
            exBody.querySelectorAll("[data-hm-chapter]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const target = exBody.querySelector(btn.dataset.hmChapter);
                if (target) target.scrollIntoView({block:"start", behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
                exBody.querySelectorAll(".hm-chapter-nav button").forEach(b=>b.classList.toggle("is-current",b.dataset.hmChapter===btn.dataset.hmChapter));
              });
            });
            const kEl = exBody.querySelector("#hm-mat-kicker");
            const tEl = exBody.querySelector("#hm-mat-title");
            const dEl = exBody.querySelector("#hm-mat-desc");
            const hEl = exBody.querySelector("#hm-mat-hex");
            const cEl = exBody.querySelector("#hm-mat-cmyk");
            const copyBtn = exBody.querySelector("#hm-mat-copy");
            const svgBase = exBody.querySelector("#hm-svg-base");
            const svgLid  = exBody.querySelector("#hm-svg-lid");
            const svgRib  = exBody.querySelector("#hm-svg-rib");
            const svgBow  = exBody.querySelector("#hm-svg-bow");
            const svgMono = exBody.querySelector("#hm-svg-mono");

            const selectMat = (idx) => {
              const m = homaMaterials[idx];
              if (!m) return;
              exBody.querySelectorAll("[data-hm-mat]").forEach((b) => b.classList.toggle("active", Number(b.dataset.hmMat) === idx));
              if (kEl) kEl.textContent = `SWATCH 0${idx + 1} · ${m.finish}`;
              if (tEl) tEl.textContent = m.name;
              if (dEl) dEl.textContent = m.desc;
              if (hEl) hEl.textContent = m.hex;
              if (cEl) cEl.textContent = m.cmyk;
              if (copyBtn) { copyBtn.dataset.hex = m.hex; copyBtn.textContent = "Copy HEX"; }
              if (svgBase) svgBase.setAttribute("fill", m.boxFill);
              if (svgLid)  svgLid.setAttribute("fill", m.lidFill);
              if (svgRib)  svgRib.setAttribute("fill", m.ribbon);
              if (svgBow)  svgBow.setAttribute("fill", m.ribbon);
              if (svgMono) svgMono.setAttribute("fill", m.monogram);
            };

            exBody.querySelectorAll("[data-hm-mat]").forEach((btn) => {
              const idx = Number(btn.dataset.hmMat);
              btn.addEventListener("mouseenter", () => selectMat(idx));
              btn.addEventListener("click", () => {
                selectMat(idx);
                copyHexClipboard(homaMaterials[idx].hex);
                if (copyBtn) {
                  copyBtn.textContent = "COPIED ✓";
                  setTimeout(() => { copyBtn.textContent = "Copy HEX"; }, 1100);
                }
              });
            });

            if (copyBtn) {
              copyBtn.addEventListener("click", () => {
                copyHexClipboard(copyBtn.dataset.hex);
                copyBtn.textContent = "COPIED ✓";
                setTimeout(() => { copyBtn.textContent = "Copy HEX"; }, 1100);
              });
            }
          }

          // ARAD: Live CAD Coords + X-Ray Sweep + Pivoting Pantone Fan + Facade Materializer
          if (themeKey === "arad") {
            const cadShell = exBody.querySelector("#ar-cad-shell");
            const coordEl  = exBody.querySelector("#ar-cad-coords");
            if (cadShell && coordEl) {
              cadShell.addEventListener("mousemove", (ev) => {
                const r = cadShell.getBoundingClientRect();
                const cx = Math.max(0, Math.round(ev.clientX - r.left));
                const cy = Math.max(0, Math.round(ev.clientY - r.top));
                coordEl.textContent = `X:${String(cx).padStart(4, "0")} · Y:${String(cy).padStart(4, "0")}`;
              });
            }

            const elevStage = exBody.querySelector("#ar-elevation-stage");
            const xrayLayer = exBody.querySelector("#ar-xray-layer");
            const xrayDiv   = exBody.querySelector("#ar-xray-divider");
            const gridBtn   = exBody.querySelector("#ar-grid-toggle");
            let xrayFull = false;

            const setXrayPct = (pct) => {
              const p = clamp(pct, 6, 94);
              if (xrayLayer) xrayLayer.style.clipPath = `inset(0 ${(100 - p).toFixed(1)}% 0 0)`;
              if (xrayDiv)   xrayDiv.style.left = `${p.toFixed(1)}%`;
            };

            if (elevStage) {
              elevStage.addEventListener("mousemove", (ev) => {
                if (xrayFull) return;
                const r = elevStage.getBoundingClientRect();
                setXrayPct(((ev.clientX - r.left) / r.width) * 100);
              });
            }

            if (gridBtn) {
              gridBtn.addEventListener("click", (ev) => {
                ev.stopPropagation();
                xrayFull = !xrayFull;
                setXrayPct(xrayFull ? 94 : 36);
                gridBtn.textContent = xrayFull ? "[ ✓ ] Full X-Ray Locked" : "[ ↔ ] Sweep X-Ray Blueprint";
              });
            }

            const sIdx = exBody.querySelector("#ar-spec-idx");
            const sSw  = exBody.querySelector("#ar-spec-swatch");
            const sNm  = exBody.querySelector("#ar-spec-name");
            const sHx  = exBody.querySelector("#ar-spec-hex");
            const sPm  = exBody.querySelector("#ar-spec-pms");
            const sRl  = exBody.querySelector("#ar-spec-role");
            const arCopy = exBody.querySelector("#ar-copy-hex");
            const fWall  = exBody.querySelector("#ar-svg-wall");
            const fRoof  = exBody.querySelector("#ar-svg-roof");
            const fTrim  = exBody.querySelector("#ar-svg-trim");
            const fTrim2 = exBody.querySelector("#ar-svg-trim2");

            const selectBlade = (idx) => {
              const p = aradPalettes[idx];
              if (!p) return;
              exBody.querySelectorAll("[data-ar-blade]").forEach((b) => b.classList.toggle("active", Number(b.dataset.arBlade) === idx));
              if (sIdx) sIdx.textContent = `CHIP 0${idx + 1} / 04`;
              if (sSw)  sSw.style.background = p.hex;
              if (sNm)  sNm.textContent = p.name;
              if (sHx)  sHx.textContent = p.hex;
              if (sPm)  sPm.textContent = p.pantone;
              if (sRl)  sRl.textContent = p.usage;
              if (arCopy) { arCopy.dataset.hex = p.hex; arCopy.textContent = "[ Copy HEX Code ]"; }
              if (fWall)  fWall.setAttribute("fill", p.wall);
              if (fRoof)  fRoof.setAttribute("fill", p.roof);
              if (fTrim)  fTrim.setAttribute("fill", p.trim);
              if (fTrim2) fTrim2.setAttribute("fill", p.trim);
            };

            exBody.querySelectorAll("[data-ar-blade]").forEach((btn) => {
              const idx = Number(btn.dataset.arBlade);
              btn.addEventListener("mouseenter", () => selectBlade(idx));
              btn.addEventListener("click", () => {
                selectBlade(idx);
                copyHexClipboard(aradPalettes[idx].hex);
                if (arCopy) {
                  arCopy.textContent = "[ COPIED ✓ ]";
                  setTimeout(() => { arCopy.textContent = "[ Copy HEX Code ]"; }, 1100);
                }
              });
            });

            if (arCopy) {
              arCopy.addEventListener("click", () => {
                copyHexClipboard(arCopy.dataset.hex);
                arCopy.textContent = "[ COPIED ✓ ]";
                setTimeout(() => { arCopy.textContent = "[ Copy HEX Code ]"; }, 1100);
              });
            }

          }

          // HONARBAN: Wall Switcher + Risograph Ink Drums + Duo-Tone Overprint Mixer
          if (themeKey === "honarban") {
            bindHb35Coverflow(exBody.querySelector("[data-hb35-deck]"), HB35_MOCKUPS, openLoupe);
            const art = exBody.querySelector(".hb32-art");
            if (art && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              art.addEventListener("pointermove", ev => { const r = art.getBoundingClientRect(); art.style.setProperty("--px", ((ev.clientX-r.left)/r.width-.5)*24+"px"); art.style.setProperty("--py", ((ev.clientY-r.top)/r.height-.5)*20+"px"); });
              art.addEventListener("pointerleave", () => { art.style.setProperty("--px","0px"); art.style.setProperty("--py","0px"); });
            }
            exBody.querySelector("[data-hb32-explore]")?.addEventListener("click", () => exBody.querySelector("#hb32-palette")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"}));
            const sloganBtn = exBody.querySelector("[data-hb32-slogan]");
            sloganBtn?.addEventListener("click", () => openLoupe([{src:sloganBtn.querySelector("img").src,caption:"Honarban · Original Persian brand signature"}],0));
            exBody.querySelectorAll("[data-hb-set]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const mode = btn.dataset.hbSet;
                exBody.querySelectorAll("[data-hb-set]").forEach((b) => b.classList.toggle("active", b === btn));
                if (mode === "paper") exWindowEl.removeAttribute("data-hb-mode");
                else exWindowEl.setAttribute("data-hb-mode", mode);
              });
            });

            const inkStatus = exBody.querySelector("#hb-ink-status");
            const discA = exBody.querySelector("#hb-disc-a");
            const discB = exBody.querySelector("#hb-disc-b");
            let plateA = "#2B34B0";
            let plateB = "#C0C0DC";
            let togglePlate = false;

            exBody.querySelectorAll("[data-hb-ink]").forEach((orb) => {
              orb.addEventListener("click", () => {
                const hex = orb.dataset.hbInk;
                const hexSpan = orb.querySelector(".orb-hex");
                copyHexClipboard(hex);
                if (!togglePlate) {
                  plateA = hex;
                  if (discA) discA.style.background = hex;
                } else {
                  plateB = hex;
                  if (discB) discB.style.background = hex;
                }
                togglePlate = !togglePlate;
                if (inkStatus) inkStatus.textContent = `COPIED ✓ ${hex} · OVERPRINT: ${plateA} × ${plateB}`;
                if (hexSpan) hexSpan.textContent = "COPIED ✓";
                setTimeout(() => { if (hexSpan) hexSpan.textContent = hex; }, 1100);
              });
            });
          }

          if (themeKey === "pack42") {
            const features = [
              {x:51,y:25,k:"01 / VOLUME",h:"The container.",p:"The three visible planes suggest the geometry of a box: a compact symbol for packaging and storage."},
              {x:11,y:56,k:"02 / OPEN EDGES",h:"The interrupted line.",p:"The separation between pale and dark strokes brings lightness to the form, allowing the eye to complete its silhouette."},
              {x:87,y:82,k:"03 / DIRECTION",h:"A sense of movement.",p:"Two short diagonal strokes beside the box can be read as a subtle suggestion of motion and transport."}
            ];
            const area=exBody.querySelector('.pk42-anatomy');
            area.querySelectorAll('[data-pk-feature]').forEach(btn=>btn.addEventListener('click',()=>{
              const f=features[Number(btn.dataset.pkFeature)]; area.querySelectorAll('[data-pk-feature]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
              const dot=area.querySelector('.pk42-point');dot.style.left=f.x+'%';dot.style.top=f.y+'%';
              area.querySelector('.pk42-readout').innerHTML=`<small>${f.k}</small><h3>${f.h}</h3><p>${f.p}</p>`;
            }));
            exBody.querySelectorAll('[data-pk-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const label=btn.querySelector('small');const old=label.textContent;try{await navigator.clipboard.writeText(btn.dataset.pkCopy);label.textContent='Copied';}catch{label.textContent=btn.dataset.pkCopy;}setTimeout(()=>label.textContent=old,1000);}));
            const fold=exBody.querySelector('[data-pk-fold]');fold.addEventListener('click',()=>{const state=fold.getAttribute('aria-pressed')!=='true';fold.setAttribute('aria-pressed',String(state));exBody.querySelector('.pk42-fold-stage').classList.toggle('is-folded',state);fold.innerHTML=(state?'UNFOLD THE STRUCTURE':'FOLD THE STRUCTURE')+' <span>↗</span>';});
          }
          // DUBAI: Compass Reticle + Foil Specular Tracking + Boarding Ticket Copy
          if (themeKey === "dubai") {
            const readout = exBody.querySelector("#db-anatomy-readout");
            const dot = exBody.querySelector("#db-target-dot");
            exBody.querySelectorAll("[data-db-lm]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const info = dubaiLandmarks[btn.dataset.dbLm];
                exBody.querySelectorAll("[data-db-lm]").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
                if (readout && info) readout.innerHTML = `<small>${info.kicker}</small><p>${info.text}</p>`;
                if (dot && info) { dot.style.left = info.x; dot.style.top = info.y; }
              });
            });

            exBody.querySelectorAll("[data-db-copy]").forEach((tkt) => {
              tkt.addEventListener("mousemove", (ev) => {
                const r = tkt.getBoundingClientRect();
                tkt.style.setProperty("--mx", `${(((ev.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
                tkt.style.setProperty("--my", `${(((ev.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
              });
              tkt.addEventListener("click", () => {
                const hex = tkt.dataset.dbCopy;
                const hx = tkt.querySelector(".tkt-hex");
                const st = tkt.querySelector(".tkt-status");
                copyHexClipboard(hex);
                if (hx) hx.textContent = "COPIED ✓";
                if (st) st.textContent = "ISSUED";
                setTimeout(() => {
                  if (hx) hx.textContent = hex;
                  if (st) st.textContent = "BOARDING";
                }, 1100);
              });
            });
          }

          const nextBtn = exBody.querySelector("[data-ex-next]");
          if (nextBtn) {
            nextBtn.addEventListener("click", () => {
              const nIdx = Number(nextBtn.dataset.exNext);
              renderExhibitionWindow(nIdx);
              if (nIdx !== currentSpreadIdx && !pageTurn) {
                currentSpreadIdx = nIdx;
                renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, currentSpreadIdx));
                renderHalf(spreadRightEl, buildRightPageHTML(folderData, currentSpreadIdx));
                updateControlsUI(folderData);
              }
            });
          }
        }

function openExhibitionWindow(spreadIdx = currentSpreadIdx) {
          const folderData = DOSSIER_SPREADS_DATA[currentFolderId];
          if (window.openArtShow && (currentFolderId === "folder-02" || currentFolderId === "folder-03") && folderData && folderData.spreads[spreadIdx] && folderData.spreads[spreadIdx].gallery) { window.openArtShow(folderData, spreadIdx, currentFolderId); return; }
          const sp = folderData && folderData.spreads[spreadIdx];
          if (!sp || !sp.gallery || !sp.gallery.length) return;
          renderExhibitionWindow(spreadIdx);
          exOpen = true;
          exBackdrop.classList.add("visible");
          exBackdrop.setAttribute("aria-hidden", "false");
          window.dispatchEvent(new Event("studio:overlay-change"));
        }

        function closeExhibitionWindow() {
          if (loupeOpen) closeLoupe();
          if (!exOpen) return;
          exOpen = false;
          exBackdrop.classList.remove("visible");
          exBackdrop.setAttribute("aria-hidden", "true");
          window.dispatchEvent(new Event("studio:overlay-change"));
        }

        exCloseBtn.addEventListener("click", closeExhibitionWindow);
        /* Close only via explicit Close button or Escape */

        function bindInteractiveElements(container) {
          container.querySelectorAll("[data-jump-spread]").forEach((btn) => {
            btn.addEventListener("click", (e) => {
              if (didDragPan) return;
              e.stopPropagation();
              goToSpread(Number(btn.dataset.jumpSpread));
            });
          });
          container.querySelectorAll("[data-open-exhibition]").forEach((el) => {
            el.addEventListener("click", (e) => {
              if (didDragPan && e.detail !== 0) return;
              e.stopPropagation();
              openExhibitionWindow(currentSpreadIdx);
            });
          });
          container.querySelectorAll("[data-zoom-focus]").forEach((el) => {
            el.addEventListener("click", (e) => {
              if (didDragPan) return;
              e.stopPropagation();
              const rect = el.getBoundingClientRect();
              const cx = rect.left + rect.width * 0.5;
              const cy = rect.top + rect.height * 0.5;
              if (targetZoom < 1.45) {
                setZoomAtPoint(2.15, cx, cy, false);
              } else {
                resetZoom(false);
              }
            });
          });
        }

        function renderHalf(el, html) {
          el.innerHTML = html;
          hydrateCanvases(el);
          bindInteractiveElements(el);
        }

        function makeTabContents(spread, index) {
          const number = document.createElement("span");
          number.className = "dossier-tab-number";
          number.textContent = String(index + 1).padStart(2, "0");

          const name = document.createElement("span");
          name.className = "dossier-tab-name";
          const heading = currentFolderId === "folder-01" && spread.type === "project"
            ? spread.heading.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
            : spread.tabLabel.replace(/^\d+\s+/, "");
          const words = heading.split(/\s+/);
          name.append(words[0]);
          if (words.length > 1) name.append(document.createElement("br"), words.slice(1).join(" "));
          return { number, name, heading };
        }

        function renderTabs(folderData) {
          pageTabs.length = 0;
          tabsEl.replaceChildren();
          folderData.spreads.forEach((spread, index) => {
            const button = document.createElement("button");
            const { number, name, heading } = makeTabContents(spread, index);
            button.className = "dossier-tab";
            button.type = "button";
            button.setAttribute("role", "tab");
            button.setAttribute("aria-label", `${number.textContent} ${heading}`);
            button.setAttribute("aria-controls", "spread-left spread-right");
            button.style.setProperty("--tab-center", `${(index + 0.5) * 100 / folderData.spreads.length}%`);
            button.append(number, name);
            button.addEventListener("click", (event) => {
              event.stopPropagation();
              goToSpread(index);
            });
            tabsEl.append(button);
            pageTabs.push(button);
          });
        }

        function attachTurningTabs(targetIndex) {
          const start = Math.min(currentSpreadIdx, targetIndex);
          const end = Math.max(currentSpreadIdx, targetIndex);
          pageTabs.slice(start, end).forEach((button) => {
            const tab = document.createElement("span");
            tab.className = "dossier-tab";
            tab.style.setProperty("--tab-center", button.style.getPropertyValue("--tab-center"));
            tab.append(...Array.from(button.children, (part) => part.cloneNode(true)));
            movingTabsEl.append(tab);
            button.setAttribute("data-turning", "");
          });
        }

        function updateControlsUI(folderData) {
          const total = folderData.spreads.length;
          pageCounterEl.textContent = `${String(currentSpreadIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
          const atStart = currentSpreadIdx <= 0;
          const atEnd = currentSpreadIdx >= total - 1;
          btnPrev.disabled = atStart;
          btnNext.disabled = atEnd;
          cornerPrev.disabled = atStart;
          cornerNext.disabled = atEnd;

          pageTabs.forEach((button, index) => {
            const active = index === currentSpreadIdx;
            button.dataset.side = index < currentSpreadIdx ? "left" : "right";
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
          });
        }

        function getNavigationIndex() {
          return queuedSpreadIdx ?? pageTurn?.targetIdx ?? currentSpreadIdx;
        }

        function clearMovingPage() {
          movingTabsEl.replaceChildren();
          pageTabs.forEach((button) => button.removeAttribute("data-turning"));
          flipLeafEl.classList.remove("active");
          flipLeafEl.style.visibility = "";
          flipShadowEl.classList.remove("sweep-next", "sweep-prev");
          flipShadowEl.style.opacity = "";
          spreadStageEl.classList.remove("is-flipping");
          leafFrontEl.replaceChildren();
          leafBackEl.replaceChildren();
        }

        function finishPageTurn() {
          if (!pageTurn) return;
          const { folderData, targetIdx, forward } = pageTurn;
          currentSpreadIdx = targetIdx;
          if (forward) {
            renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, targetIdx));
          } else {
            renderHalf(spreadRightEl, buildRightPageHTML(folderData, targetIdx));
          }
          pageTurn = null;
          clearMovingPage();
          updateControlsUI(folderData);
        }

        function goToSpread(targetIdx) {
          if (!viewEl.classList.contains("folder-interactive") || !Number.isInteger(targetIdx)) return;
          const folderData = DOSSIER_SPREADS_DATA[currentFolderId];
          const index = clamp(targetIdx, 0, folderData.spreads.length - 1);
          if (pageTurn) {
            queuedSpreadIdx = index;
            return;
          }
          if (index === currentSpreadIdx) return;

          if (reduceMotion.matches) {
            currentSpreadIdx = index;
            renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, index));
            renderHalf(spreadRightEl, buildRightPageHTML(folderData, index));
            updateControlsUI(folderData);
            return;
          }

          const forward = index > currentSpreadIdx;
          leafFrontEl.innerHTML = buildRightPageHTML(folderData, forward ? currentSpreadIdx : index);
          leafBackEl.innerHTML = buildLeftPageHTML(folderData, forward ? index : currentSpreadIdx);
          hydrateCanvases(leafFrontEl);
          hydrateCanvases(leafBackEl);

          // Measure the original page inset so both travelling faces land on their printed pages.
          const width = spreadRightEl.offsetWidth;
          flipLeafEl.style.width = `${width}px`;
          flipLeafEl.style.height = `${spreadRightEl.offsetHeight}px`;
          pageTurn = {
            folderData, targetIdx: index, forward, elapsed: 0, width,
            spineX: spreadStageEl.offsetLeft + spreadRightEl.offsetLeft,
            topY: spreadStageEl.offsetTop + spreadRightEl.offsetTop,
            angle: forward ? 0 : -Math.PI
          };
          attachTurningTabs(index);
          spreadStageEl.classList.add("is-flipping");
          flipShadowEl.classList.add(forward ? "sweep-next" : "sweep-prev");
          flipLeafEl.style.visibility = "hidden";
          flipLeafEl.classList.add("active");

          if (forward) {
            renderHalf(spreadRightEl, buildRightPageHTML(folderData, index));
          } else {
            renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, index));
          }
        }

        function advancePageTurn(dt) {
          if (!pageTurn) return null;
          pageTurn.elapsed = Math.min(PAGE_TURN_SECONDS, pageTurn.elapsed + dt);
          const p = pageTurn.elapsed / PAGE_TURN_SECONDS;
          if (p >= 1) {
            finishPageTurn();
            const next = queuedSpreadIdx;
            queuedSpreadIdx = null;
            if (next !== null) goToSpread(next);
            return pageTurn;
          }
          const progress = p * p * (3 - 2 * p);
          pageTurn.angle = -Math.PI * (pageTurn.forward ? progress : 1 - progress);
          flipShadowEl.style.opacity = (Math.sin(Math.PI * progress) * 0.58).toFixed(3);
          return pageTurn;
        }

        // Buttons
        btnPrev.addEventListener("click", () => goToSpread(getNavigationIndex() - 1));
        btnNext.addEventListener("click", () => goToSpread(getNavigationIndex() + 1));
        cornerPrev.addEventListener("click", (e) => { e.stopPropagation(); goToSpread(getNavigationIndex() - 1); });
        cornerNext.addEventListener("click", (e) => { e.stopPropagation(); goToSpread(getNavigationIndex() + 1); });

        btnZoomIn.addEventListener("click", () => {
          setZoomAtPoint(targetZoom + 0.38, window.innerWidth * 0.5, window.innerHeight * 0.5, false);
        });
        btnZoomOut.addEventListener("click", () => {
          setZoomAtPoint(targetZoom - 0.38, window.innerWidth * 0.5, window.innerHeight * 0.5, false);
        });
        btnZoomReset.addEventListener("click", () => resetZoom(false));
        btnBackDrawer.addEventListener("click", () => onReturnToDrawer());
        btnBackStudio.addEventListener("click", () => onReturnToStudio());

        // Smooth scroll-wheel zoom directly INTO the 3D desk + open folder together
        stageEl.addEventListener("wheel", (e) => {
          if (!viewEl.classList.contains("folder-interactive")) return;
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.15 : 0.87;
          setZoomAtPoint(targetZoom * factor, e.clientX, e.clientY, false);
        }, { passive: false });

        // Double-click toggle zoom into the desk around pointer
        stageEl.addEventListener("dblclick", (e) => {
          if (!viewEl.classList.contains("folder-interactive")) return;
          if (e.target.closest("button")) return;
          if (targetZoom < 1.35) {
            setZoomAtPoint(2.1, e.clientX, e.clientY, false);
          } else {
            resetZoom(false);
          }
        });

        // Unified drag-to-pan across the zoomed desk + touch pinch-to-zoom + 1x horizontal swipe-to-turn
        stageEl.addEventListener("pointerdown", (e) => {
          if (!viewEl.classList.contains("folder-interactive")) return;
          // A fresh click must not inherit the previous pan/swipe state.
          if (activePointers.size === 0) didDragPan = false;
          if (e.target.closest("button")) return;

          activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

          if (activePointers.size === 2) {
            didDragPan = true;
            isPanning = false;
            swipeCandidate = false;
            const pts = Array.from(activePointers.values());
            pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
            pinchStartZoom = targetZoom;
            return;
          }

          if (targetZoom > 1.02) {
            isPanning = true;
            panStartX = e.clientX;
            panStartY = e.clientY;
            panOriginX = targetPanX;
            panOriginY = targetPanY;
            stageEl.classList.add("is-panning");
            // Capture only after actual movement: a stationary press on an
            // artwork must reach its original click target.
          } else {
            swipeCandidate = true;
            swipeStartX = e.clientX;
            swipeStartY = e.clientY;
          }
        });

        stageEl.addEventListener("pointermove", (e) => {
          if (!activePointers.has(e.pointerId)) return;
          activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

          if (activePointers.size === 2) {
            const pts = Array.from(activePointers.values());
            const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
            const midX = (pts[0].x + pts[1].x) * 0.5;
            const midY = (pts[0].y + pts[1].y) * 0.5;
            setZoomAtPoint(pinchStartZoom * (dist / pinchStartDist), midX, midY, false);
            return;
          }

          if (isPanning) {
            const dx = e.clientX - panStartX;
            const dy = e.clientY - panStartY;
            if (Math.hypot(dx, dy) > 4 && !didDragPan) {
              didDragPan = true;
              try { stageEl.setPointerCapture(e.pointerId); } catch (_) {}
            }
            if (!didDragPan) return;
            const clamped = clampPanValues(targetZoom, panOriginX + dx, panOriginY + dy);
            targetPanX = clamped.x;
            targetPanY = clamped.y;
          }
        });

        function releasePointer(e) {
          if (!activePointers.has(e.pointerId)) return;
          if (e.type !== "pointercancel" && swipeCandidate && activePointers.size === 1) {
            const dx = e.clientX - swipeStartX;
            const dy = e.clientY - swipeStartY;
            if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              didDragPan = true;
              if (dx < 0) goToSpread(getNavigationIndex() + 1);
              else goToSpread(getNavigationIndex() - 1);
            }
          }
          swipeCandidate = false;
          activePointers.delete(e.pointerId);
          if (isPanning && activePointers.size === 0) {
            isPanning = false;
            stageEl.classList.remove("is-panning");
            try { stageEl.releasePointerCapture(e.pointerId); } catch (_) {}
          }
        }

        window.addEventListener("pointerup", releasePointer);
        window.addEventListener("pointercancel", releasePointer);

        return {
          open(folderId) {
            currentFolderId = DOSSIER_SPREADS_DATA[folderId] ? folderId : "folder-01";
            const folderData = DOSSIER_SPREADS_DATA[currentFolderId];
            viewEl.classList.toggle("campaign-folder", currentFolderId === "folder-02");
            currentSpreadIdx = 0;
            pageTurn = null;
            queuedSpreadIdx = null;
            clearMovingPage();
            activePointers.clear();
            isPanning = false;
            didDragPan = false;
            swipeCandidate = false;

            brandLabelEl.textContent = `Hannibal · ${folderData.title} Dossier`;

            renderTabs(folderData);
            renderHalf(spreadLeftEl, buildLeftPageHTML(folderData, 0));
            renderHalf(spreadRightEl, buildRightPageHTML(folderData, 0));
            updateControlsUI(folderData);

            if (spreadStageEl) spreadStageEl.classList.remove("is-flipping");
            resetZoom(true);

            viewEl.classList.add("visible");
            this.beginFold();
          },
          beginFold() {
            queuedSpreadIdx = null;
            finishPageTurn();
            sceneFocusEl.classList.remove("is-focused");
            viewEl.inert = true;
            viewEl.setAttribute("aria-hidden", "true");
            viewEl.classList.remove("folder-interactive");
            viewEl.classList.add("folder-folding");
          },
          enableInteraction() {
            viewEl.classList.remove("folder-folding", "folder-revealed");
            viewEl.classList.add("folder-interactive");
            sceneFocusEl.classList.add("is-focused");
            viewEl.inert = false;
            viewEl.setAttribute("aria-hidden", "false");
          },
          setLidAngle(angle) {
            viewEl.style.setProperty("--folder-fold-angle", `${Math.PI - angle}rad`);
            viewEl.classList.toggle("folder-revealed", angle > Math.PI * 0.52);
          },
          advancePageTurn,
          updatePose(dt) {
            const lambda = isPanning ? 24 : 12;
            curZoom = damp(curZoom, targetZoom, lambda, dt);
            curPanX = damp(curPanX, targetPanX, lambda, dt);
            curPanY = damp(curPanY, targetPanY, lambda, dt);

            if (Math.abs(curZoom - targetZoom) < 0.0005) curZoom = targetZoom;
            if (Math.abs(curPanX - targetPanX) < 0.08) curPanX = targetPanX;
            if (Math.abs(curPanY - targetPanY) < 0.08) curPanY = targetPanY;
            pose.zoom = curZoom;
            pose.panX = curPanX;
            pose.panY = curPanY;
            return pose;
          },
          close() {
            queuedSpreadIdx = null;
            pageTurn = null;
            clearMovingPage();
            sceneFocusEl.classList.remove("is-focused");
            activePointers.clear();
            isPanning = false;
            didDragPan = false;
            closeExhibitionWindow();
            if (spreadStageEl) spreadStageEl.classList.remove("is-flipping");
            stageEl.classList.remove("is-panning");
            resetZoom(true);
            viewEl.classList.remove("visible", "folder-interactive", "folder-folding", "folder-revealed");
            viewEl.inert = true;
            viewEl.setAttribute("aria-hidden", "true");
          },
          resize() {
            const clamped = clampPanValues(targetZoom, targetPanX, targetPanY);
            targetPanX = clamped.x;
            targetPanY = clamped.y;
            curPanX = clamped.x;
            curPanY = clamped.y;
            updateZoomControls();
          },
          isLightboxOpen() {
            return loupeOpen || exOpen;
          },
          closeLightbox() {
            if (loupeOpen) {
              closeLoupe();
            } else if (exOpen) {
              closeExhibitionWindow();
            }
          },
          handleKey(e) {
            if (loupeOpen) {
              if (e.key === "Escape") {
                e.preventDefault();
                closeLoupe();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                loupeIdx = (loupeIdx + 1) % loupePlates.length;
                renderLoupe();
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                loupeIdx = (loupeIdx - 1 + loupePlates.length) % loupePlates.length;
                renderLoupe();
              }
              return;
            }
            if (exOpen) {
              if (e.key === "Escape") {
                e.preventDefault();
                closeExhibitionWindow();
              }
              return;
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goToSpread(getNavigationIndex() + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goToSpread(getNavigationIndex() - 1);
            } else if (e.key === "+" || e.key === "=") {
              e.preventDefault();
              setZoomAtPoint(targetZoom + 0.35, window.innerWidth * 0.5, window.innerHeight * 0.5, false);
            } else if (e.key === "-" || e.key === "_") {
              e.preventDefault();
              setZoomAtPoint(targetZoom - 0.35, window.innerWidth * 0.5, window.innerHeight * 0.5, false);
            } else if (e.key === "0") {
              e.preventDefault();
              resetZoom(false);
            }
          }
        };
      }


      async function waitForFonts() {
        if (!document.fonts) return;
        const specs = [
          '400 100px "Bebas Neue"',
          '600 24px "Cormorant Garamond"',
          '700 24px "Cormorant Garamond"',
          '600 42px "Caveat"',
          '500 22px "IBM Plex Mono"',
          '700 42px "Playfair Display"'
        ];
        await Promise.race([
          Promise.all(specs.map((s) => document.fonts.load(s).catch(() => null))),
          new Promise((resolve) => setTimeout(resolve, 2200))
        ]);
      }



      /* ==========================================================================
         MAIN 3D STUDIO INITIALIZER & PHASE 01 <-> PHASE 02 ORCHESTRATOR
         ========================================================================== */
      async function bootStudio() {
        const THREE = window.THREE;
        if (!THREE) {
          showError("Three.js could not be loaded. Please check your internet connection and reload.");
          return;
        }

        await waitForFonts();

        const appEl = document.getElementById("app");
        const canvas = document.getElementById("studio-canvas");
        const loader = document.getElementById("loader");
        const lightingToggle = document.getElementById("lighting-toggle");
        const lightingLabel = document.getElementById("lighting-label");
        // State changes happen in this live studio scene; no black fade or page replacement is used.
        let viewState = "studio";
        let studioRunning = true;
        let studioRafId = null;
        let uxDrawerStep = null;
        const reducedMotionMql = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
        let cachedCanvasRect = null;
        const refreshCanvasRect = () => { cachedCanvasRect = canvas.getBoundingClientRect(); return cachedCanvasRect; };

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#08142a");
        scene.fog = new THREE.FogExp2(0x09162e, 0.0046);

        // Lite GPU mode: phones, data-saver, slow connections and low-memory devices.
        const LITE_GPU = (() => {
          try {
            const c = navigator.connection || {};
            const slow = !!c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || "");
            const phone = matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 820;
            const lowMem = !!navigator.deviceMemory && navigator.deviceMemory <= 4;
            return slow || phone || lowMem;
          } catch (e) { return false; }
        })();
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !LITE_GPU,
            alpha: false,
            powerPreference: LITE_GPU ? "default" : "high-performance"
          });
        } catch (err) {
          showError("WebGL could not be initialized on this device: " + err.message);
          return;
        }

        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = LITE_GPU ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.72;

        const maxAniso = Math.min(LITE_GPU ? 4 : 16, renderer.capabilities.getMaxAnisotropy());

        // Raised three-quarter POV: keep the desk front visible while making card faces and drawer contents readable.
        const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.5, 130);
        camera.up.set(0, 1, 0);

        // State variables declared before framing & listeners
        const raycaster = new THREE.Raycaster();
        const pointerNdc = new THREE.Vector2();
        const clock = new THREE.Clock();
        const clusterEntries = [];
        const hitMeshes = [];
        const lampHitMeshes = [];
        const archiveFolderHitMeshes = [];
        const archiveFolderEntries = [];
        let baseCamY = 18.6;
        let hoveredIdx = -1;
        let hoveredFolderIdx = -1;
        let activeIdx = -1;
        let archiveTransition = null;
        let archiveCameraPose;
        let cameraLookTarget = new THREE.Vector3(0, -0.25, 0);
        let studioHomePosition = new THREE.Vector3(0, 15, 26);
        let studioHomeTarget = new THREE.Vector3(0, -0.25, 0);
        let drawerAssembly = null;
        let paintFolder = null;
        let paintOpenButton = null;
        let photoReel = null;
        let photoOpenButton = null;
        let drawerSlide = 0;
        const ARCHIVE_TRANSITION_SECONDS = 1.55;
        let STUDIO_FOV = 50;
        const parallaxTarget = { x: 0, y: 0 };
        const parallaxCurr = { x: 0, y: 0 };
        let hannibalStudyRefs = null;
        let hannibalLampMats = null;
        let lampLevel = 0.0;
        const ARCHIVE_FOV = 28;
        const DRAWER_CLOSED_Z = -5.15;
        const DRAWER_OPEN_Z = 0;
        // Align the closed face with the desktop edge at z=8, with the fascia directly below the desktop.
        const archiveOrigin = new THREE.Vector3(0, -3.72, 8.65);
        const CAB_W = 11.4;
        const CAB_FRONT_Z = -2.25;
        const DRAWER_OUTER_W = 10.8;
        const DRAWER_INNER_W = 10.4;
        const DRAWER_FRONT_Z = 2.86;
        const DRAWER_BACK_Z = -3.54;
        const DRAWER_LEN = DRAWER_FRONT_Z - DRAWER_BACK_Z;
        const DRAWER_CENTER_Z = (DRAWER_FRONT_Z + DRAWER_BACK_Z) * 0.5;
        const DRAWER_FLOOR_Y = 0.24;
        const DRAWER_RIM_Y = 1.56;
        const DRAWER_WALL_H = DRAWER_RIM_Y - DRAWER_FLOOR_Y;
        let folderMotion = null;
        let selectedFolderEntry = null;
        const DOSSIER_SHEET_W = 2.24;
        const DOSSIER_SHEET_H = 3.16;
        const DOSSIER_WIDTH_PX = 1080;
        const DOSSIER_HEIGHT_PX = 700;

        /* ------------------------------------------------------------------------
           CANVAS TEXTURE & CLEAN STRAIGHT-EDGE PAPER HELPERS
           ------------------------------------------------------------------------ */
        function makeCanvasTex(w, h, drawFn, isColor = true) {
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const ctx = c.getContext("2d");
          drawFn(ctx, w, h);
          const tex = new THREE.CanvasTexture(c);
          if (isColor) tex.encoding = THREE.sRGBEncoding;
          tex.anisotropy = maxAniso;
          tex.needsUpdate = true;
          return tex;
        }

        // Clean, smooth rectangular archival paper (NO jagged/deckled edges)
        function paintArchivalPaper(ctx, w, h, c1, c2, seed) {
          const rnd = mulberry32(seed);
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, c1);
          g.addColorStop(0.55, c2);
          g.addColorStop(1, c1);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);

          // Subtle organic warm mottling
          for (let i = 0; i < 14; i++) {
            const bx = rnd() * w, by = rnd() * h, br = 45 + rnd() * 140;
            const mg = ctx.createRadialGradient(bx, by, 4, bx, by, br);
            mg.addColorStop(0, rnd() > 0.45 ? "rgba(138, 96, 52, 0.065)" : "rgba(255, 244, 226, 0.05)");
            mg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = mg;
            ctx.fillRect(bx - br, by - br, br * 2, br * 2);
          }

          // Fine cotton paper fibers
          for (let i = 0; i < 3400; i++) {
            const x = rnd() * w, y = rnd() * h;
            ctx.fillStyle = rnd() > 0.5
              ? `rgba(255, 246, 232, ${rnd() * 0.05})`
              : `rgba(74, 50, 26, ${rnd() * 0.065})`;
            ctx.fillRect(x, y, 1 + rnd() * 2.2, 0.8 + rnd() * 1.4);
          }

          // Soft darkened aged edge patina
          const edge = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.36, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
          edge.addColorStop(0, "rgba(0,0,0,0)");
          edge.addColorStop(0.76, "rgba(82, 50, 22, 0.08)");
          edge.addColorStop(1, "rgba(62, 36, 14, 0.24)");
          ctx.fillStyle = edge;
          ctx.fillRect(0, 0, w, h);

          ctx.strokeStyle = "rgba(88, 58, 30, 0.28)";
          ctx.lineWidth = 2;
          ctx.strokeRect(1, 1, w - 2, h - 2);
        }

        function createSheetGeo(w, h, curlAmt = 0.012, seed = 1) {
          const geo = new THREE.PlaneGeometry(w, h, 10, 10);
          geo.rotateX(-Math.PI / 2);
          const pos = geo.attributes.position;
          const rnd = mulberry32(seed);
          const cw = [0.6 + rnd() * 0.5, 0.5 + rnd() * 0.6, 0.6 + rnd() * 0.5, 0.5 + rnd() * 0.6];
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), z = pos.getZ(i);
            const nx = x / (w * 0.5), nz = z / (h * 0.5);
            const ci = (nx > 0 ? 1 : 0) + (nz > 0 ? 2 : 0);
            const edgeDist = Math.max(0, Math.hypot(nx, nz) - 0.72);
            pos.setY(i, Math.pow(edgeDist, 2.0) * curlAmt * cw[ci]);
          }
          geo.computeVertexNormals();
          return geo;
        }

        /* ------------------------------------------------------------------------
           4. VELVETY WARM LIGHTING (CANDLELIGHT DEFAULT — ZERO HARSH WHITE)
           ------------------------------------------------------------------------ */
        // PMREM Midnight-Blue Moonlight + Warm Reading Lamp environment map (gives satin wood, brass & floor realistic reflections)
        (function initHannibalEnvMap() {
          const envTex = makeCanvasTex(1024, 512, (ctx, w, h) => {
            const bg = ctx.createLinearGradient(0, 0, 0, h);
            bg.addColorStop(0.0, "#050914");
            bg.addColorStop(0.35, "#0d1a32");
            bg.addColorStop(0.55, "#190c10");
            bg.addColorStop(0.75, "#0c1320");
            bg.addColorStop(1.0, "#070910");
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, w, h);

            // Authentic nocturnal moonlight reflection bands (deep cool blue shimmer)
            [w * 0.25, w * 0.75].forEach((wx) => {
              const wg = ctx.createRadialGradient(wx, h * 0.34, 10, wx, h * 0.34, w * 0.20);
              wg.addColorStop(0.0, "rgba(86, 128, 186, 0.40)");
              wg.addColorStop(0.42, "rgba(34, 64, 114, 0.24)");
              wg.addColorStop(0.80, "rgba(12, 26, 48, 0.10)");
              wg.addColorStop(1.0, "rgba(12, 26, 48, 0)");
              ctx.fillStyle = wg;
              ctx.fillRect(wx - w * 0.24, 0, w * 0.48, h * 0.72);
            });

            // Restrained antique-brass highlight
            const lg = ctx.createRadialGradient(w * 0.58, h * 0.48, 8, w * 0.58, h * 0.48, w * 0.14);
            lg.addColorStop(0.0, "rgba(240, 194, 120, 0.58)");
            lg.addColorStop(0.42, "rgba(186, 112, 40, 0.26)");
            lg.addColorStop(1.0, "rgba(186, 112, 40, 0)");
            ctx.fillStyle = lg;
            ctx.fillRect(w * 0.40, h * 0.24, w * 0.36, h * 0.48);
          });
          envTex.mapping = THREE.EquirectangularReflectionMapping;
          const pmrem = new THREE.PMREMGenerator(renderer);
          pmrem.compileEquirectangularShader();
          const rt = pmrem.fromEquirectangular(envTex);
          scene.environment = rt.texture;
          envTex.dispose();
          pmrem.dispose();
        })();

        // Low global ambient so the desktop rests in deep quiet darkness when Lamp Off (zero streaks!)
        const midnightAmbient = new THREE.AmbientLight(0x1d3a70, 0.05);
        scene.add(midnightAmbient);

        const hemiLight = new THREE.HemisphereLight(0x325ea8, 0x100509, 0.08);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0x5c90dc, 0.06);
        keyLight.position.set(2.5, 14.5, -14.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(LITE_GPU ? 1024 : 2048, LITE_GPU ? 1024 : 2048);
        keyLight.shadow.camera.left = -22;
        keyLight.shadow.camera.right = 22;
        keyLight.shadow.camera.top = 18;
        keyLight.shadow.camera.bottom = -18;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 46;
        keyLight.shadow.bias = -0.0003;
        keyLight.shadow.radius = 4.5;
        scene.add(keyLight);

        // HANNIBAL'S COZY WARM HONEY-AMBER READING LAMP (matching Screenshot 1347: soft, velvety, warm & inviting!)
        const lampSpot = new THREE.SpotLight(0xffb858, 0.0, 30, Math.PI / 3.05, 0.85, 1.28);
        lampSpot.position.set(8.25, 4.65, -2.55);
        lampSpot.target.position.set(-1.0, 0.0, 0.35);
        lampSpot.castShadow = false;
        scene.add(lampSpot);
        scene.add(lampSpot.target);

        // Tight warm tungsten filament glow tucked right inside the brass lamp shade (warms brass base & clock, zero glare on wood)
        const lampBulbGlow = new THREE.PointLight(0xffae4a, 0.0, 10.5, 1.75);
        lampBulbGlow.position.set(9.05, 3.35, -2.80);
        scene.add(lampBulbGlow);

        // 1. Rear Midnight-Blue moonlight SpotLight aimed strictly onto rear teal floor & wainscoting (0/495 hits on desk!)
        const moonFlood = new THREE.SpotLight(0x64a8ff, 5.35, 25.0, 0.54, 0.82, 1.08);
        moonFlood.position.set(0.0, 8.6, -17.8);
        moonFlood.target.position.set(0.0, -5.38, -13.2);
        scene.add(moonFlood, moonFlood.target);

        // 2. Left & Right Wall SpotLights aimed BACKWARD at walls, Will's clock & posters (0/495 hits on desk — zero streaks!)
        const wallWashLeft = new THREE.SpotLight(0x78b0ff, 4.55, 38.0, 0.92, 0.78, 1.04);
        wallWashLeft.position.set(-11.5, 5.5, -7.5);
        wallWashLeft.target.position.set(-22.0, 6.8, -16.0);
        scene.add(wallWashLeft, wallWashLeft.target);

        const wallWashRight = new THREE.SpotLight(0x78b0ff, 4.55, 38.0, 0.92, 0.78, 1.04);
        wallWashRight.position.set(11.5, 5.5, -7.5);
        wallWashRight.target.position.set(22.0, 6.8, -16.0);
        scene.add(wallWashRight, wallWashRight.target);

        // 3. Left & Right Teal-Floor SpotLights aimed DOWNWARD at side teal floor strips & side wainscoting (0/495 hits on desk!)
        const sideFloorLeft = new THREE.SpotLight(0x58a4f6, 3.45, 24.0, 0.61, 0.82, 1.15);
        sideFloorLeft.position.set(-17.2, 3.2, 2.5);
        sideFloorLeft.target.position.set(-22.8, -5.38, 2.5);
        scene.add(sideFloorLeft, sideFloorLeft.target);

        const sideFloorRight = new THREE.SpotLight(0x58a4f6, 3.45, 24.0, 0.61, 0.82, 1.15);
        sideFloorRight.position.set(17.2, 3.2, 2.5);
        sideFloorRight.target.position.set(22.8, -5.38, 2.5);
        scene.add(sideFloorRight, sideFloorRight.target);

        // 4. Under-desk midnight floor fill strictly BELOW y=0 (lights Persian rug, front floor & pedestals, ZERO light on desktop!)
        const underDeskFloorFill = new THREE.PointLight(0x64a0f4, 2.45, 46, 1.12);
        underDeskFloorFill.position.set(0, -3.10, 13.5);
        scene.add(underDeskFloorFill);

        const softFill = new THREE.DirectionalLight(0x4070be, 0.03);
        softFill.position.set(-11.5, 9.5, 9.5);
        scene.add(softFill);

        const hoverLight = new THREE.PointLight(0xffb866, 0, 6.2, 1.8);
        hoverLight.position.set(0, 2.6, 0);
        scene.add(hoverLight);

        // Subtle warm atmospheric bloom on the desk under the brass lamp
        const glowTex = makeCanvasTex(512, 512, (ctx, w, h) => {
          const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.5);
          g.addColorStop(0, "rgba(255, 182, 92, 1)");
          g.addColorStop(0.45, "rgba(232, 132, 46, 0.38)");
          g.addColorStop(1, "rgba(232, 132, 46, 0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        });
        const coneMat = new THREE.MeshBasicMaterial({
          map: glowTex,
          transparent: true,
          opacity: 0.065,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const lampGlowPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 7.8), coneMat);
        lampGlowPlane.rotation.x = -Math.PI / 2;
        lampGlowPlane.position.set(4.5, 0.045, -0.7);
        scene.add(lampGlowPlane);

        /* ------------------------------------------------------------------------
           5. DISTRESSED DARK ANTIQUE WALNUT WOOD DESK (PBR)
           ------------------------------------------------------------------------ */
        function buildWalnutDesk() {
          const w = 2048, h = 1024;
          const rnd = mulberry32(9912);

          const cAlb = document.createElement("canvas");
          cAlb.width = w; cAlb.height = h;
          const ctxA = cAlb.getContext("2d");

          const cBump = document.createElement("canvas");
          cBump.width = w; cBump.height = h;
          const ctxB = cBump.getContext("2d");

          const cRough = document.createElement("canvas");
          cRough.width = w; cRough.height = h;
          const ctxR = cRough.getContext("2d");

          // Deep hand-rubbed dark espresso-walnut slab (matching Hannibal's executive desk in night light)
          const baseG = ctxA.createRadialGradient(w * 0.74, h * 0.24, 90, w * 0.50, h * 0.52, w * 0.92);
          baseG.addColorStop(0, "#3f2617");
          baseG.addColorStop(0.38, "#2e1b10");
          baseG.addColorStop(0.74, "#20120a");
          baseG.addColorStop(1, "#140b06");
          ctxA.fillStyle = baseG;
          ctxA.fillRect(0, 0, w, h);

          // Faint cool night-moonlight sheen along the rear edge facing the stag window
          const moonWash = ctxA.createLinearGradient(0, 0, 0, h * 0.22);
          moonWash.addColorStop(0, "rgba(62, 98, 146, 0.10)");
          moonWash.addColorStop(1, "rgba(62, 98, 146, 0)");
          ctxA.fillStyle = moonWash;
          ctxA.fillRect(0, 0, w, h * 0.22);

          ctxB.fillStyle = "#888888";
          ctxB.fillRect(0, 0, w, h);
          ctxR.fillStyle = "#dcdcdc";
          ctxR.fillRect(0, 0, w, h);

          const plankSplits = [0, 148, 306, 472, 620, 790, 922, 1024];
          for (let p = 0; p < plankSplits.length - 1; p++) {
            const y0 = plankSplits[p];
            const pH = plankSplits[p + 1] - y0;
            const tone = (rnd() - 0.5) * 14;

            ctxA.save();
            ctxA.beginPath();
            ctxA.rect(0, y0, w, pH);
            ctxA.clip();

            ctxA.fillStyle = `rgba(${78 + tone}, ${46 + tone * 0.65}, ${26 + tone * 0.45}, 0.32)`;
            ctxA.fillRect(0, y0, w, pH);

            for (let m = 0; m < 14; m++) {
              const mx = rnd() * w, my = y0 + rnd() * pH;
              const rx = 120 + rnd() * 260, ry = 28 + rnd() * 64;
              const mg = ctxA.createRadialGradient(mx, my, 6, mx, my, rx);
              mg.addColorStop(0, rnd() > 0.45 ? "rgba(8, 6, 10, 0.34)" : "rgba(84, 54, 52, 0.14)");
              mg.addColorStop(1, "rgba(0,0,0,0)");
              ctxA.save();
              ctxA.translate(mx, my);
              ctxA.scale(1, ry / rx);
              ctxA.fillStyle = mg;
              ctxA.beginPath(); ctxA.arc(0, 0, rx, 0, Math.PI * 2); ctxA.fill();
              ctxA.restore();
            }

            const knots = Array.from({ length: 2 }, () => ({
              x: 160 + rnd() * (w - 320),
              y: y0 + 24 + rnd() * Math.max(20, pH - 48),
              r: 22 + rnd() * 34
            }));

            for (let i = 0; i < 210; i++) {
              const baseGy = y0 + (i / 210) * pH + (rnd() - 0.5) * 4;
              const isLight = rnd() > 0.48;
              const alpha = isLight ? (0.025 + rnd() * 0.06) : (0.08 + rnd() * 0.16);
              const lw = 0.5 + rnd() * 2.1;

              ctxA.beginPath();
              ctxB.beginPath();
              for (let x = 0; x <= w; x += 40) {
                let dy = (fbm2(x * 0.0022, baseGy * 0.015, p * 41 + i, 2) - 0.5) * 16;
                for (let k = 0; k < knots.length; k++) {
                  const dx = x - knots[k].x;
                  const distY = baseGy - knots[k].y;
                  const dist = Math.hypot(dx * 0.42, distY);
                  if (dist < knots[k].r * 2.2) {
                    const push = Math.exp(-(dist * dist) / (knots[k].r * knots[k].r * 1.4)) * knots[k].r * 0.45;
                    dy += (distY >= 0 ? 1 : -1) * push;
                  }
                }
                const py = baseGy + dy;
                if (x === 0) { ctxA.moveTo(x, py); ctxB.moveTo(x, py); }
                else { ctxA.lineTo(x, py); ctxB.lineTo(x, py); }
              }
              ctxA.strokeStyle = isLight ? `rgba(176, 118, 72, ${alpha * 1.25})` : `rgba(18, 9, 4, ${alpha})`;
              ctxA.lineWidth = lw;
              ctxA.stroke();

              ctxB.strokeStyle = isLight ? "rgba(218,218,218,0.11)" : "rgba(32,32,32,0.16)";
              ctxB.lineWidth = lw * 0.85;
              ctxB.stroke();
            }

            knots.forEach((kn) => {
              for (let r = 1; r <= 5; r++) {
                ctxA.strokeStyle = `rgba(8, 5, 7, ${0.42 - r * 0.06})`;
                ctxA.lineWidth = 1.6;
                ctxA.beginPath();
                ctxA.ellipse(kn.x, kn.y, kn.r * (0.22 * r), kn.r * (0.08 * r), (rnd() - 0.5) * 0.14, 0, Math.PI * 2);
                ctxA.stroke();
              }
              ctxA.fillStyle = "rgba(6, 4, 6, 0.65)";
              ctxA.beginPath();
              ctxA.ellipse(kn.x, kn.y, kn.r * 0.24, kn.r * 0.09, 0, 0, Math.PI * 2);
              ctxA.fill();
            });
            ctxA.restore();

            if (p > 0) {
              ctxA.fillStyle = "rgba(4, 3, 6, 0.90)";
              ctxA.fillRect(0, y0 - 2.2, w, 4.4);
              ctxA.fillStyle = "rgba(110, 126, 152, 0.10)";
              ctxA.fillRect(0, y0 + 2.2, w, 1.4);
              ctxB.fillStyle = "#101010";
              ctxB.fillRect(0, y0 - 2.5, w, 5);
              ctxR.fillStyle = "#e6e6e6";
              ctxR.fillRect(0, y0 - 2.5, w, 5);
            }
          }

          // Subtle antique dark-gold & oxblood inlaid perimeter pinstripe tying desk to wainscoting & Persian rug
          ctxA.strokeStyle = "rgba(168, 126, 68, 0.24)";
          ctxA.lineWidth = 3.5;
          ctxA.strokeRect(30, 22, w - 60, h - 44);
          ctxA.strokeStyle = "rgba(104, 24, 28, 0.34)";
          ctxA.lineWidth = 7;
          ctxA.strokeRect(42, 32, w - 84, h - 64);

          for (let i = 0; i < 8500; i++) {
            const x = rnd() * w, y = rnd() * h;
            ctxA.fillStyle = rnd() > 0.52
              ? `rgba(128, 118, 134, ${rnd() * 0.04})`
              : `rgba(5, 4, 7, ${rnd() * 0.16})`;
            ctxA.fillRect(x, y, 1 + rnd() * 3.0, 0.7 + rnd() * 1.2);
          }

          const albTex = new THREE.CanvasTexture(cAlb);
          albTex.encoding = THREE.sRGBEncoding;
          albTex.anisotropy = maxAniso;

          const bumpTex = new THREE.CanvasTexture(cBump);
          bumpTex.anisotropy = maxAniso;

          const roughTex = new THREE.CanvasTexture(cRough);
          roughTex.anisotropy = maxAniso;

          const deskMat = new THREE.MeshStandardMaterial({
            map: albTex,
            bumpMap: bumpTex,
            bumpScale: 0.036,
            roughnessMap: roughTex,
            roughness: 0.90,
            metalness: 0.02,
            envMapIntensity: 0.0
          });

          // Sleek rectangular executive walnut slab (31.6 wide × 12.8 deep — authentic Hannibal Lecter desk proportion!)
          const DESK_W = 31.6;
          const DESK_D = 12.8;
          const deskMesh = new THREE.Mesh(new THREE.BoxGeometry(DESK_W, 0.44, DESK_D), deskMat);
          deskMesh.position.y = -0.22;
          deskMesh.castShadow = true;
          deskMesh.receiveShadow = true;
          scene.add(deskMesh);

          // Rich molded dark-espresso walnut cornice rim + subtle brass bead line
          const trimWood = new THREE.MeshStandardMaterial({
            color: "#22120a",
            roughness: 0.42,
            metalness: 0.06,
            envMapIntensity: 0.72
          });
          const deskBrass = new THREE.MeshStandardMaterial({
            color: "#a87e40",
            roughness: 0.30,
            metalness: 0.86,
            envMapIntensity: 1.45
          });

          const frontRim = new THREE.Mesh(new THREE.BoxGeometry(DESK_W + 0.36, 0.28, 0.24), trimWood);
          frontRim.position.set(0, -0.36, DESK_D * 0.5 + 0.06);
          frontRim.castShadow = true; frontRim.receiveShadow = true;
          const backRim = frontRim.clone(); backRim.position.z = -(DESK_D * 0.5 + 0.06);
          const leftRim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, DESK_D + 0.36), trimWood);
          leftRim.position.set(-(DESK_W * 0.5 + 0.06), -0.36, 0);
          leftRim.castShadow = true; leftRim.receiveShadow = true;
          const rightRim = leftRim.clone(); rightRim.position.x = DESK_W * 0.5 + 0.06;
          scene.add(frontRim, backRim, leftRim, rightRim);

          const frontBrassLine = new THREE.Mesh(new THREE.BoxGeometry(DESK_W - 0.3, 0.04, 0.04), deskBrass);
          frontBrassLine.position.set(0, -0.49, DESK_D * 0.5 + 0.16);
          scene.add(frontBrassLine);

          // 4 subtle inlaid antique-brass corner brackets flush in the walnut slab
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
            const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.014, 0.085), deskBrass);
            b1.position.set(sx * (DESK_W * 0.5 - 0.62), 0.003, sz * (DESK_D * 0.5 - 0.22));
            const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.014, 0.88), deskBrass);
            b2.position.set(sx * (DESK_W * 0.5 - 0.22), 0.003, sz * (DESK_D * 0.5 - 0.62));
            scene.add(b1, b2);
          });
        }
        buildWalnutDesk();

        const archiveImages = await Promise.all(
          ARCHIVE_DOSSIERS.map(async (d) => {
            const hero = await loadOptionalImage(d.heroImg);
            const polaroid = d.polaroidImg === d.heroImg ? hero : await loadOptionalImage(d.polaroidImg);
            return { hero, polaroid };
          })
        );

        const HANNIBAL_ROOM_TEX = {
          rug: "assets/embedded/e-50c8ad84b6.webp",
          window: "assets/embedded/e-4a19c55911.webp",
          willClock: "assets/embedded/e-1a64f6e2c7.webp",
          poster1: "assets/embedded/e-70c0e93430.webp",
          poster2: "assets/embedded/e-02eba6d9ad.webp",
          poster3: "assets/embedded/e-4ec8172ac9.webp",
          wendigo: "assets/embedded/e-2a383872d7.webp"
        };

        function loadInlineTexture(dataUrl, srgb = true) {
          const tex = new THREE.Texture();
          if (srgb) tex.encoding = THREE.sRGBEncoding;
          tex.anisotropy = maxAniso;
          const img = new Image();
          img.onload = () => {
            tex.image = img;
            tex.needsUpdate = true;
          };
          img.src = dataUrl;
          return tex;
        }

        function buildHannibalStudyRoom() {
          const roomGroup = new THREE.Group();
          scene.add(roomGroup);

          // 1. HANNIBAL TURQUOISE-TEAL STAINED WOOD-PLANK FLOOR (clearly legible under cool night moonlight!)
          const floorAlb = makeCanvasTex(1024, 1024, (ctx, w, h) => {
            const rnd = mulberry32(7101);
            ctx.fillStyle = "#112f36";
            ctx.fillRect(0, 0, w, h);
            const plankCols = 10;
            const pw = w / plankCols;
            for (let c = 0; c < plankCols; c++) {
              const x0 = c * pw;
              const v = Math.floor((rnd() - 0.5) * 12);
              ctx.save();
              ctx.beginPath();
              ctx.rect(x0, 0, pw, h);
              ctx.clip();
              ctx.fillStyle = `rgb(${16 + Math.round(v * 0.4)}, ${48 + v}, ${55 + v})`;
              ctx.fillRect(x0, 0, pw, h);
              // Subtle woodgrain lines along each dark petrol-teal plank
              for (let g = 0; g < 26; g++) {
                const gx = x0 + rnd() * pw;
                ctx.strokeStyle = rnd() > 0.48 ? "rgba(56, 114, 124, 0.10)" : "rgba(5, 18, 22, 0.28)";
                ctx.lineWidth = 0.8 + rnd() * 2.1;
                ctx.beginPath();
                ctx.moveTo(gx, 0);
                ctx.bezierCurveTo(gx + (rnd() - 0.5) * 12, h * 0.35, gx + (rnd() - 0.5) * 12, h * 0.70, gx, h);
                ctx.stroke();
              }
              // Occasional horizontal butt-joint seam
              const seamY = (c * 277 + 140) % h;
              ctx.fillStyle = "rgba(6, 22, 26, 0.78)";
              ctx.fillRect(x0, seamY, pw, 2.5);
              ctx.restore();
              // Dark vertical plank groove
              ctx.fillStyle = "rgba(5, 20, 24, 0.82)";
              ctx.fillRect(x0 - 1.5, 0, 3, h);
            }
            for (let i = 0; i < 6000; i++) {
              ctx.fillStyle = rnd() > 0.5 ? "rgba(110, 196, 204, 0.04)" : "rgba(4, 18, 22, 0.08)";
              ctx.fillRect(rnd() * w, rnd() * h, 1.5, 4);
            }
          });
          floorAlb.wrapS = floorAlb.wrapT = THREE.RepeatWrapping;
          floorAlb.repeat.set(5, 5);

          const floorBump = makeCanvasTex(512, 512, (ctx, w, h) => {
            ctx.fillStyle = "#888888";
            ctx.fillRect(0, 0, w, h);
            const plankCols = 10;
            const pw = w / plankCols;
            ctx.fillStyle = "#181818";
            for (let c = 0; c < plankCols; c++) {
              ctx.fillRect(c * pw - 1, 0, 2, h);
            }
          }, false);
          floorBump.wrapS = floorBump.wrapT = THREE.RepeatWrapping;
          floorBump.repeat.set(5, 5);

          const floorMat = new THREE.MeshStandardMaterial({
            map: floorAlb,
            bumpMap: floorBump,
            bumpScale: 0.036,
            emissiveMap: floorAlb,
            emissive: new THREE.Color(0x184e66),
            emissiveIntensity: 0.54,
            roughness: 0.72,
            metalness: 0.04,
            envMapIntensity: 0.48
          });
          const studioFloor = new THREE.Mesh(new THREE.PlaneGeometry(76, 72), floorMat);
          studioFloor.rotation.x = -Math.PI / 2;
          studioFloor.position.set(0, -5.38, 2);
          studioFloor.receiveShadow = true;
          roomGroup.add(studioFloor);

          // 2. REAL 3D PERSIAN CRIMSON-AND-NAVY RUG (rectified from reference, receives live 3D desk & drawer shadows!)
          const rugTex = loadInlineTexture(HANNIBAL_ROOM_TEX.rug, true);
          const rugBump = makeCanvasTex(256, 256, (ctx, w, h) => {
            const rnd = mulberry32(7102);
            ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y += 2) {
              ctx.fillStyle = y % 4 ? "rgba(210,210,210,0.16)" : "rgba(40,40,40,0.16)";
              ctx.fillRect(0, y, w, 1);
            }
            for (let i = 0; i < 4500; i++) {
              const v = 90 + Math.floor(rnd() * 75);
              ctx.fillStyle = `rgb(${v},${v},${v})`;
              ctx.fillRect(rnd() * w, rnd() * h, 1.5, 1.5);
            }
          }, false);
          rugBump.wrapS = rugBump.wrapT = THREE.RepeatWrapping;
          rugBump.repeat.set(8, 6);

          const rugMat = new THREE.MeshStandardMaterial({
            map: rugTex,
            bumpMap: rugBump,
            bumpScale: 0.028,
            emissiveMap: rugTex,
            emissive: new THREE.Color(0x321620),
            emissiveIntensity: 0.30,
            roughness: 0.90,
            metalness: 0.0,
            envMapIntensity: 0.38
          });
          const rugMesh = new THREE.Mesh(new THREE.PlaneGeometry(38.5, 25.5), rugMat);
          rugMesh.rotation.x = -Math.PI / 2;
          rugMesh.position.set(0, -5.35, 3.2);
          rugMesh.receiveShadow = true;
          roomGroup.add(rugMesh);

          // 3. SHARED ROOM MATERIALS (Rich Dark Walnut Wainscoting + Hannibal Crimson-Burgundy Upper Walls!)
          const wainscotTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const rnd = mulberry32(7103);
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0, "#422516");
            g.addColorStop(0.5, "#331b10");
            g.addColorStop(1, "#24120a");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 200; i++) {
              const x = rnd() * w;
              ctx.strokeStyle = rnd() > 0.48 ? "rgba(128, 76, 44, 0.16)" : "rgba(12, 5, 2, 0.28)";
              ctx.lineWidth = 0.8 + rnd() * 2.2;
              ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (rnd() - 0.5) * 6, h); ctx.stroke();
            }
          });
          wainscotTex.wrapS = wainscotTex.wrapT = THREE.RepeatWrapping;
          wainscotTex.repeat.set(2, 1);

          const wainscotMat = new THREE.MeshStandardMaterial({
            map: wainscotTex,
            emissiveMap: wainscotTex,
            emissive: new THREE.Color(0x3a2018),
            emissiveIntensity: 0.44,
            roughness: 0.54,
            metalness: 0.05,
            envMapIntensity: 0.55
          });
          const wainscotRecessMat = new THREE.MeshStandardMaterial({
            map: wainscotTex,
            color: "#987c6c",
            emissiveMap: wainscotTex,
            emissive: new THREE.Color(0x24140f),
            emissiveIntensity: 0.25,
            roughness: 0.62,
            metalness: 0.03,
            envMapIntensity: 0.45
          });

          // Deep Nocturnal Hannibal Lecter Oxblood-Burgundy Plaster Upper Walls (rich red, never neon!)
          const plasterTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const rnd = mulberry32(7104);
            ctx.fillStyle = "#480e13";
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 54; i++) {
              const x = rnd() * w, y = rnd() * h, r = 45 + rnd() * 145;
              const g = ctx.createRadialGradient(x, y, 8, x, y, r);
              g.addColorStop(0, rnd() > 0.46 ? "rgba(104, 22, 28, 0.28)" : "rgba(22, 4, 6, 0.40)");
              g.addColorStop(1, "rgba(0,0,0,0)");
              ctx.fillStyle = g;
              ctx.fillRect(x - r, y - r, r * 2, r * 2);
            }
            for (let i = 0; i < 6500; i++) {
              ctx.fillStyle = rnd() > 0.5 ? "rgba(136, 44, 46, 0.03)" : "rgba(14, 2, 4, 0.09)";
              ctx.fillRect(rnd() * w, rnd() * h, 2, 2);
            }
          });
          plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
          plasterTex.repeat.set(3, 2);

          const upperWallMat = new THREE.MeshStandardMaterial({
            map: plasterTex,
            emissiveMap: plasterTex,
            emissive: new THREE.Color(0x6a1522),
            emissiveIntensity: 0.58,
            roughness: 0.88,
            metalness: 0.02,
            envMapIntensity: 0.30
          });

          // Helper to construct real 3D carved wainscoting runs along any wall segment
          function addWainscotRun(x0, z0, x1, z1) {
            const dx = x1 - x0, dz = z1 - z0;
            const len = Math.hypot(dx, dz);
            const grp = new THREE.Group();
            grp.position.set((x0 + x1) * 0.5, -5.38, (z0 + z1) * 0.5);
            grp.rotation.y = Math.atan2(dx, dz) - Math.PI * 0.5;

            const hWain = 5.65; // up to y = +0.27
            const backing = new THREE.Mesh(new THREE.BoxGeometry(len, hWain, 0.32), wainscotMat);
            backing.position.set(0, hWain * 0.5, 0);
            backing.receiveShadow = true;
            grp.add(backing);

            const baseBoard = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.62, 0.48), wainscotMat);
            baseBoard.position.set(0, 0.31, 0.08);
            grp.add(baseBoard);

            const chairRail = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.42, 0.62), wainscotMat);
            chairRail.position.set(0, hWain, 0.14);
            chairRail.castShadow = true; chairRail.receiveShadow = true;
            grp.add(chairRail);

            const nPanels = Math.max(1, Math.round(len / 5.4));
            const step = len / nPanels;
            for (let i = 0; i < nPanels; i++) {
              const px = -len * 0.5 + (i + 0.5) * step;
              const pw = step - 0.95;
              const ph = 3.55;
              const py = 2.88;
              const topM = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.24, 0.18, 0.22), wainscotMat);
              topM.position.set(px, py + ph * 0.5, 0.18);
              const botM = topM.clone(); botM.position.y = py - ph * 0.5;
              const leftM = new THREE.Mesh(new THREE.BoxGeometry(0.18, ph, 0.22), wainscotMat);
              leftM.position.set(px - pw * 0.5 - 0.03, py, 0.18);
              const rightM = leftM.clone(); rightM.position.x = px + pw * 0.5 + 0.03;
              const inset = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.22, ph - 0.36, 0.08), wainscotRecessMat);
              inset.position.set(px, py, 0.18);
              grp.add(topM, botM, leftM, rightM, inset);
            }
            roomGroup.add(grp);
          }

          const ROOM_X = 25.5;
          const BACK_Z = -18.5;
          const WIN_HALF_W = 10.6;
          const WIN_SILL_Y = -0.35;
          const WIN_TOP_Y = 12.6;

          // Back wall wainscoting (left, center under window, right)
          addWainscotRun(-ROOM_X, BACK_Z, -WIN_HALF_W, BACK_Z);
          addWainscotRun(WIN_HALF_W, BACK_Z, ROOM_X, BACK_Z);
          addWainscotRun(-WIN_HALF_W, BACK_Z, WIN_HALF_W, BACK_Z);
          // Left & right side wall wainscoting running forward past the desk
          addWainscotRun(-ROOM_X, 24, -ROOM_X, BACK_Z);
          addWainscotRun(ROOM_X, BACK_Z, ROOM_X, 24);

          // Upper charcoal-slate plaster walls (around window cutout on back wall + left/right/ceiling)
          const wallTopY = 23.0;
          const upperH = wallTopY - 0.25;
          const sideBackW = ROOM_X - WIN_HALF_W;
          const backWallL = new THREE.Mesh(new THREE.PlaneGeometry(sideBackW + 0.5, upperH), upperWallMat);
          backWallL.position.set(-WIN_HALF_W - sideBackW * 0.5, 0.25 + upperH * 0.5, BACK_Z);
          backWallL.receiveShadow = true;
          const backWallR = new THREE.Mesh(new THREE.PlaneGeometry(sideBackW + 0.5, upperH), upperWallMat);
          backWallR.position.set(WIN_HALF_W + sideBackW * 0.5, 0.25 + upperH * 0.5, BACK_Z);
          backWallR.receiveShadow = true;
          const backWallHeader = new THREE.Mesh(new THREE.PlaneGeometry(WIN_HALF_W * 2 + 1, wallTopY - WIN_TOP_Y), upperWallMat);
          backWallHeader.position.set(0, (WIN_TOP_Y + wallTopY) * 0.5, BACK_Z);

          const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(46, upperH), upperWallMat);
          leftWall.rotation.y = Math.PI * 0.5;
          leftWall.position.set(-ROOM_X, 0.25 + upperH * 0.5, 4.5);
          leftWall.receiveShadow = true;

          const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(46, upperH), upperWallMat);
          rightWall.rotation.y = -Math.PI * 0.5;
          rightWall.position.set(ROOM_X, 0.25 + upperH * 0.5, 4.5);
          rightWall.receiveShadow = true;

          const ceiling = new THREE.Mesh(
            new THREE.PlaneGeometry(54, 48),
            new THREE.MeshStandardMaterial({ color: "#090c14", roughness: 0.95 })
          );
          ceiling.rotation.x = Math.PI * 0.5;
          ceiling.position.set(0, wallTopY, 4.5);

          roomGroup.add(backWallL, backWallR, backWallHeader, leftWall, rightWall, ceiling);

          // 4. REAL 3D RECESSED MULLIONED WINDOW + DEEPER PARALLAX STAG FOREST EXTERIOR!
          const winW = WIN_HALF_W * 2;
          const winH = WIN_TOP_Y - WIN_SILL_Y;
          const winCy = (WIN_TOP_Y + WIN_SILL_Y) * 0.5;

          const mullionMat = new THREE.MeshStandardMaterial({ color: "#11161e",
            roughness: 0.42,
            metalness: 0.16,
            envMapIntensity: 1.35
          });

          const jambDepth = 2.4;
          const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.45, winH + 0.6, jambDepth), mullionMat);
          jambL.position.set(-WIN_HALF_W, winCy, BACK_Z - jambDepth * 0.42);
          const jambR = jambL.clone(); jambR.position.x = WIN_HALF_W;
          const jambTop = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.9, 0.5, jambDepth), mullionMat);
          jambTop.position.set(0, WIN_TOP_Y + 0.1, BACK_Z - jambDepth * 0.42);
          const windowSill = new THREE.Mesh(new THREE.BoxGeometry(winW + 1.4, 0.46, jambDepth + 0.55), wainscotMat);
          windowSill.position.set(0, WIN_SILL_Y + 0.08, BACK_Z - jambDepth * 0.30 + 0.22);
          roomGroup.add(jambL, jambR, jambTop, windowSill);

          // Real 3D front window muntins sitting 1.8 units in front of the exterior stag -> genuine 3D parallax!
          const mullionZ = BACK_Z - 0.55;
          [-0.56, -0.28, 0.0, 0.28, 0.56].forEach((f) => {
            const isMajor = Math.abs(f) > 0.5;
            const vbar = new THREE.Mesh(new THREE.BoxGeometry(isMajor ? 0.34 : 0.18, winH, isMajor ? 0.38 : 0.24), mullionMat);
            vbar.position.set(f * winW, winCy, mullionZ);
            roomGroup.add(vbar);
          });
          [0.26, 0.56, 0.84].forEach((f) => {
            const hbar = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.18, 0.24), mullionMat);
            hbar.position.set(0, WIN_SILL_Y + f * winH, mullionZ);
            roomGroup.add(hbar);
          });

          const windowTex = loadInlineTexture(HANNIBAL_ROOM_TEX.window, true);
          const windowExteriorMat = new THREE.MeshBasicMaterial({
            map: windowTex,
            color: new THREE.Color(0xc4dcff),
            fog: false
          });
          const windowExterior = new THREE.Mesh(new THREE.PlaneGeometry(winW * 1.12, winH * 1.12), windowExteriorMat);
          windowExterior.position.set(0, winCy + 0.25, BACK_Z - 2.35);
          roomGroup.add(windowExterior);

          // Two drifting ghostly mist layers gliding outside the glass across the stag's antlers!
          const mistTex = makeCanvasTex(512, 256, (ctx, w, h) => {
            const rnd = mulberry32(6661);
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < 34; i++) {
              const mx = rnd() * w;
              const my = h * 0.22 + rnd() * h * 0.72;
              const rx = 55 + rnd() * 140;
              const ry = 22 + rnd() * 58;
              const g = ctx.createRadialGradient(mx, my, 4, mx, my, rx);
              g.addColorStop(0.0, `rgba(116, 154, 212, ${0.14 + rnd() * 0.16})`);
              g.addColorStop(0.55, `rgba(116, 154, 212, ${0.06 + rnd() * 0.08})`);
              g.addColorStop(1.0, "rgba(30, 58, 96, 0)");
              ctx.save();
              ctx.translate(mx, my);
              ctx.scale(1, ry / rx);
              ctx.fillStyle = g;
              ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          });
          mistTex.wrapS = THREE.RepeatWrapping;
          mistTex.wrapT = THREE.ClampToEdgeWrapping;

          const mistTex2 = mistTex.clone();
          mistTex2.needsUpdate = true;
          mistTex2.wrapS = THREE.RepeatWrapping;
          mistTex2.wrapT = THREE.ClampToEdgeWrapping;

          const mistMatA = new THREE.MeshBasicMaterial({
            map: mistTex,
            transparent: true,
            opacity: 0.42,
            depthWrite: false,
            blending: THREE.NormalBlending,
            fog: false
          });
          const mistLayerA = new THREE.Mesh(new THREE.PlaneGeometry(winW * 1.06, winH * 1.04), mistMatA);
          mistLayerA.position.set(0, winCy - 0.4, BACK_Z - 1.65);
          roomGroup.add(mistLayerA);

          const mistMatB = new THREE.MeshBasicMaterial({
            map: mistTex2,
            transparent: true,
            opacity: 0.28,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            fog: false
          });
          const mistLayerB = new THREE.Mesh(new THREE.PlaneGeometry(winW * 1.06, winH * 0.96), mistMatB);
          mistLayerB.position.set(0, winCy - 1.2, BACK_Z - 1.25);
          roomGroup.add(mistLayerB);

          // Cold wet condensation / slow rain streaks creeping down the window glass
          const rainStreakTex = makeCanvasTex(256, 512, (ctx, w, h) => {
            const rnd = mulberry32(6662);
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < 65; i++) {
              const rx = rnd() * w;
              const ry = rnd() * h;
              const len = 18 + rnd() * 68;
              const g = ctx.createLinearGradient(rx, ry, rx, ry + len);
              g.addColorStop(0.0, "rgba(150, 198, 245, 0)");
              g.addColorStop(0.75, `rgba(165, 210, 255, ${0.10 + rnd() * 0.16})`);
              g.addColorStop(1.0, "rgba(210, 236, 255, 0.34)");
              ctx.strokeStyle = g;
              ctx.lineWidth = 0.8 + rnd() * 1.3;
              ctx.beginPath();
              ctx.moveTo(rx, ry);
              ctx.lineTo(rx + (rnd() - 0.5) * 2.2, ry + len);
              ctx.stroke();
            }
          });
          rainStreakTex.wrapS = rainStreakTex.wrapT = THREE.RepeatWrapping;
          rainStreakTex.repeat.set(3, 2);

          const glassMat = new THREE.MeshStandardMaterial({
            color: "#5b89be",
            roughness: 0.18,
            metalness: 0.10,
            transparent: true,
            opacity: 0.08,
            envMapIntensity: 1.35,
            depthWrite: false
          });
          const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), glassMat);
          glassPane.position.set(0, winCy, mullionZ - 0.14);
          roomGroup.add(glassPane);

          const rainPaneMat = new THREE.MeshBasicMaterial({
            map: rainStreakTex,
            transparent: true,
            opacity: 0.24,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            fog: false
          });
          const rainPane = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), rainPaneMat);
          rainPane.position.set(0, winCy, mullionZ - 0.08);
          roomGroup.add(rainPane);

          // 5. VOLUMETRIC MIDNIGHT-BLUE MOONLIGHT SHAFTS SLANTING INTO THE STUDY
          const beamTex = makeCanvasTex(256, 512, (ctx, w, h) => {
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0.0, "rgba(116, 174, 255, 0.58)");
            g.addColorStop(0.45, "rgba(74, 134, 224, 0.24)");
            g.addColorStop(1.0, "rgba(42, 86, 168, 0.0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
            const hFade = ctx.createLinearGradient(0, 0, w, 0);
            hFade.addColorStop(0.0, "rgba(0,0,0,1)");
            hFade.addColorStop(0.22, "rgba(0,0,0,0)");
            hFade.addColorStop(0.78, "rgba(0,0,0,0)");
            hFade.addColorStop(1.0, "rgba(0,0,0,1)");
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = hFade;
            ctx.fillRect(0, 0, w, h);
          });
          const beamMat = new THREE.MeshBasicMaterial({
            map: beamTex,
            transparent: true,
            opacity: 0.095,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
          });
          const moonBeams = [];
          [-5.2, 0.0, 5.2].forEach((bx) => {
            const bm = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 13.5), beamMat);
            bm.position.set(bx, 2.2, -15.4);
            bm.rotation.x = -Math.PI * 0.20;
            bm.rotation.y = bx * 0.02;
            roomGroup.add(bm);
            moonBeams.push(bm);
          });

          // 6. REAL 3D FRAMED HANNIBAL ART POSTERS ON BACK & SIDE WALLS
          const frameWoodMat = new THREE.MeshStandardMaterial({
            color: "#110d0f",
            roughness: 0.34,
            metalness: 0.14,
            envMapIntensity: 1.4
          });
          const matBoardMat = new THREE.MeshStandardMaterial({
            color: "#a8a296",
            emissive: new THREE.Color(0x445676),
            emissiveIntensity: 0.46,
            roughness: 0.90,
            metalness: 0.0,
            envMapIntensity: 0.35
          });
          const frameGlassMat = new THREE.MeshStandardMaterial({
            color: "#7ca2cc",
            roughness: 0.16,
            metalness: 0.08,
            transparent: true,
            opacity: 0.07,
            envMapIntensity: 1.1
          });

          function addFramedPoster(texUrl, x, y, z, rotY, pw, ph) {
            const g = new THREE.Group();
            g.position.set(x, y, z);
            g.rotation.y = rotY;
            const bw = 0.26, depth = 0.24;

            const topB = new THREE.Mesh(new THREE.BoxGeometry(pw + bw * 2, bw, depth), frameWoodMat);
            topB.position.set(0, ph * 0.5 + bw * 0.5, depth * 0.5);
            const botB = topB.clone(); botB.position.y = -ph * 0.5 - bw * 0.5;
            const leftB = new THREE.Mesh(new THREE.BoxGeometry(bw, ph + bw * 2, depth), frameWoodMat);
            leftB.position.set(-pw * 0.5 - bw * 0.5, 0, depth * 0.5);
            const rightB = leftB.clone(); rightB.position.x = pw * 0.5 + bw * 0.5;
            g.add(topB, botB, leftB, rightB);

            const matMesh = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), matBoardMat);
            matMesh.position.z = 0.06;
            g.add(matMesh);

            const artTex = loadInlineTexture(texUrl, true);
            const artMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(pw * 0.82, ph * 0.82),
              new THREE.MeshStandardMaterial({
                map: artTex,
                emissiveMap: artTex,
                emissive: new THREE.Color(0x828ea6),
                emissiveIntensity: 0.44,
                roughness: 0.74,
                metalness: 0.02
              })
            );
            artMesh.position.z = 0.085;
            g.add(artMesh);

            const glass = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), frameGlassMat);
            glass.position.z = 0.14;
            g.add(glass);

            roomGroup.add(g);
          }

          // REAL 3D WILL GRAHAM DISTORTED ENCEPHALITIS CLOCK on the back wall left of the window!
          function addWillGrahamWallClock(x, y, z, radius) {
            const cg = new THREE.Group();
            cg.position.set(x, y, z);

            const clkShadowTex = makeCanvasTex(256, 256, (ctx, w, h) => {
              const g = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.30, w * 0.5, h * 0.5, w * 0.50);
              g.addColorStop(0.0, "rgba(0, 0, 0, 0.82)");
              g.addColorStop(0.72, "rgba(0, 0, 0, 0.45)");
              g.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
              ctx.fillStyle = g;
              ctx.fillRect(0, 0, w, h);
            });
            const shadowDisc = new THREE.Mesh(
              new THREE.PlaneGeometry(radius * 2.55, radius * 2.55),
              new THREE.MeshBasicMaterial({ map: clkShadowTex, transparent: true, depthWrite: false, opacity: 0.9 })
            );
            shadowDisc.position.set(0.22, -0.28, 0.02);
            cg.add(shadowDisc);

            const caseMat = new THREE.MeshStandardMaterial({
              color: "#0e0e11",
              roughness: 0.38,
              metalness: 0.24,
              envMapIntensity: 1.25
            });
            // Fixed Z-order: caseBody ends cleanly at z=0.34, dial sits IN FRONT at z=0.39, ticking hand at z=0.45!
            const caseBody = new THREE.Mesh(
              new THREE.CylinderGeometry(radius + 0.18, radius + 0.22, 0.34, 64),
              caseMat
            );
            caseBody.rotation.x = Math.PI * 0.5;
            caseBody.position.z = 0.17;
            cg.add(caseBody);

            const frontRim = new THREE.Mesh(
              new THREE.TorusGeometry(radius + 0.09, 0.15, 20, 64),
              caseMat
            );
            frontRim.position.z = 0.44;
            cg.add(frontRim);

            const dialTex = loadInlineTexture(HANNIBAL_ROOM_TEX.willClock, true);
            const dialMat = new THREE.MeshStandardMaterial({
              map: dialTex,
              emissiveMap: dialTex,
              emissive: new THREE.Color(0xa6c4ea),
              emissiveIntensity: 0.50,
              roughness: 0.80,
              metalness: 0.02
            });
            const dialDisc = new THREE.Mesh(new THREE.CircleGeometry(radius, 64), dialMat);
            dialDisc.position.z = 0.39;
            cg.add(dialDisc);

            const secPivot = new THREE.Group();
            secPivot.position.set(0, 0, 0.45);
            const secHandMat = new THREE.MeshStandardMaterial({
              color: "#7a1418",
              emissive: new THREE.Color(0x4a0a0d),
              emissiveIntensity: 0.45,
              roughness: 0.42,
              metalness: 0.25
            });
            const secBar = new THREE.Mesh(new THREE.BoxGeometry(0.042, radius * 0.84, 0.02), secHandMat);
            secBar.position.y = radius * 0.32;
            secPivot.add(secBar);
            const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 24), caseMat);
            centerPin.rotation.x = Math.PI * 0.5;
            secPivot.add(centerPin);
            cg.add(secPivot);

            const clkGlass = new THREE.Mesh(
              new THREE.CircleGeometry(radius + 0.02, 64),
              new THREE.MeshStandardMaterial({
                color: "#8cb4e0",
                roughness: 0.14,
                metalness: 0.10,
                transparent: true,
                opacity: 0.06,
                envMapIntensity: 1.25,
                depthWrite: false
              })
            );
            clkGlass.position.z = 0.52;
            cg.add(clkGlass);

            roomGroup.add(cg);
            return { group: cg, secPivot, dialMat };
          }

          // Left of the stag window: Will Graham's distorted clock!
          const willClock = addWillGrahamWallClock(-17.4, 6.2, BACK_Z + 0.04, 3.05);

          // Right of the stag window & side walls: Hannibal framed art posters
          addFramedPoster(HANNIBAL_ROOM_TEX.poster2, 15.6, 6.5, BACK_Z + 0.06, 0, 4.9, 6.3);
          addFramedPoster(HANNIBAL_ROOM_TEX.poster3, 21.4, 4.9, BACK_Z + 0.06, 0, 3.6, 4.6);
          addFramedPoster(HANNIBAL_ROOM_TEX.wendigo, -ROOM_X + 0.08, 6.1, -9.2, Math.PI * 0.5, 5.2, 7.2);
          addFramedPoster(HANNIBAL_ROOM_TEX.poster1, ROOM_X - 0.08, 6.0, -9.2, -Math.PI * 0.5, 5.2, 6.8);

          hannibalStudyRefs = {
            roomGroup,
            windowExterior,
            windowExteriorMat,
            mistTex,
            mistTex2,
            rainStreakTex,
            willClock,
            beamMat,
            moonBeams,
            moonFlood,
            wallWashLeft,
            wallWashRight,
            lampBulbGlow,
            softFill,
            nextFlashAt: 9.0,
            flashEndAt: 0.0,
            baseWinColor: new THREE.Color(0xc4dcff)
          };
        }
        buildHannibalStudyRoom();

        function buildPhysicalArchiveDrawer(loadedImages) {
          // Hand-rubbed dark walnut & antique brushed brass for Hannibal's executive desk legs & aprons
          const walnutSide = new THREE.MeshStandardMaterial({
            color: "#382012",
            roughness: 0.46,
            metalness: 0.05,
            envMapIntensity: 0.85
          });
          const brass = new THREE.MeshStandardMaterial({
            color: "#c09350",
            roughness: 0.28,
            metalness: 0.86,
            envMapIntensity: 1.65
          });

          // Hannibal's authentic twin solid-walnut executive pedestal drawer banks (matching anzu-okada!)
          const pedDarkMat = new THREE.MeshStandardMaterial({
            color: "#1e1008",
            roughness: 0.48,
            metalness: 0.05,
            envMapIntensity: 0.65
          });
          const pedPanelMat = new THREE.MeshStandardMaterial({
            color: "#2b170c",
            roughness: 0.44,
            metalness: 0.06,
            envMapIntensity: 0.72
          });

          [-1, 1].forEach((side) => {
            const px = side * 10.65;
            const pedW = 8.8;
            const pedD = 11.6;
            const pedH = 4.92;

            // Main heavy walnut pedestal carcass
            const carcass = new THREE.Mesh(new THREE.BoxGeometry(pedW, pedH, pedD), pedDarkMat);
            carcass.position.set(px, -0.44 - pedH * 0.5, 0.15);
            carcass.castShadow = true; carcass.receiveShadow = true;
            scene.add(carcass);

            // Recessed shadow plinth base resting cleanly on the Persian rug
            const plinth = new THREE.Mesh(new THREE.BoxGeometry(pedW + 0.34, 0.38, pedD + 0.34), pedDarkMat);
            plinth.position.set(px, -5.19, 0.15);
            plinth.castShadow = true; plinth.receiveShadow = true;
            scene.add(plinth);

            const plinthBrass = new THREE.Mesh(new THREE.BoxGeometry(pedW + 0.38, 0.05, 0.05), brass);
            plinthBrass.position.set(px, -5.00, 0.15 + (pedD + 0.34) * 0.5);
            scene.add(plinthBrass);

            // 3 beveled executive side-pedestal drawer fronts with antique brass pulls
            [-1.20, -2.62, -4.08].forEach((dy, di) => {
              const dh = di === 2 ? 1.44 : 1.18;
              const dFront = new THREE.Mesh(new THREE.BoxGeometry(pedW - 0.65, dh, 0.18), pedPanelMat);
              dFront.position.set(px, dy, 6.02);
              dFront.castShadow = true; dFront.receiveShadow = true;
              scene.add(dFront);

              // Antique brass bail pull handle
              const pullPlate = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.06), brass);
              pullPlate.position.set(px, dy, 6.14);
              const pullBar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.16), brass);
              pullBar.position.set(px, dy - 0.04, 6.22);
              scene.add(pullPlate, pullBar);
            });

            // Front apron bridge connecting pedestal cleanly to center archive cabinet
            const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.32, 0.42), pedDarkMat);
            bridge.position.set(side * 6.05, -1.08, 6.08);
            scene.add(bridge);
          });
          const paperPulp = buildPaperPulpCanvases();
          const archiveRoot = new THREE.Group();
          archiveRoot.position.copy(archiveOrigin);
          scene.add(archiveRoot);

          const drawerGroup = new THREE.Group();
          drawerGroup.position.z = DRAWER_CLOSED_Z;
          archiveRoot.add(drawerGroup);

          // Steel & Brass Materials
          const espressoSteelTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const rnd = mulberry32(4499);
            const g = ctx.createLinearGradient(0, 0, w, h);
            g.addColorStop(0, "#261e19");
            g.addColorStop(0.5, "#231b17");
            g.addColorStop(1, "#18120f");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 12000; i++) {
              ctx.fillStyle = rnd() > 0.5
                ? `rgba(186, 150, 112, ${rnd() * 0.025})`
                : `rgba(8, 5, 3, ${rnd() * 0.06})`;
              ctx.fillRect(rnd() * w, rnd() * h, 1.5, 1.5);
            }
          });

          const steelBumpTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            const rnd = mulberry32(4411);
            ctx.fillStyle = "#808080";
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 6000; i++) {
              const v = 114 + Math.floor(rnd() * 28);
              ctx.fillStyle = `rgb(${v},${v},${v})`;
              ctx.fillRect(rnd() * w, rnd() * h, 1.4, 1.4);
            }
          }, false);

          const cabinetSteelMat = new THREE.MeshStandardMaterial({
            color: "#ffffff",
            map: espressoSteelTex,
            bumpMap: steelBumpTex,
            bumpScale: 0.0035,
            metalness: 0.58,
            roughness: 0.42,
            envMapIntensity: 0.95
          });

          const darkCavityMat = new THREE.MeshStandardMaterial({
            color: "#120e0b",
            bumpMap: steelBumpTex,
            bumpScale: 0.003,
            metalness: 0.52,
            roughness: 0.52,
            envMapIntensity: 0.72
          });

          const warmBevelMat = new THREE.MeshStandardMaterial({
            color: "#433429",
            metalness: 0.68,
            roughness: 0.34,
            envMapIntensity: 1.15
          });

          const brushedBrassTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            const rnd = mulberry32(7799);
            ctx.fillStyle = "#b88b4a";
            ctx.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y++) {
              ctx.fillStyle = rnd() > 0.5 ? "rgba(255,232,190,0.08)" : "rgba(68,42,16,0.1)";
              ctx.fillRect(0, y, w, 1);
            }
          });

          const antiqueBrassMat = new THREE.MeshStandardMaterial({
            color: "#b88b4a",
            map: brushedBrassTex,
            metalness: 0.88,
            roughness: 0.26,
            envMapIntensity: 1.25
          });

          const hardwareBronzeMat = new THREE.MeshStandardMaterial({
            color: "#6e5538",
            metalness: 0.78,
            roughness: 0.36,
            envMapIntensity: 1.0
          });

          const chromeWireMat = new THREE.MeshStandardMaterial({
            color: "#d4d8de",
            metalness: 0.92,
            roughness: 0.22,
            envMapIntensity: 1.35
          });

          function createBrassHandle(span = 2.05, depth = 0.56, radius = 0.062) {
            const group = new THREE.Group();
            const half = span * 0.5;
            const rCorner = 0.16;

            const path = new THREE.CurvePath();
            path.add(new THREE.LineCurve3(new THREE.Vector3(-half, 0, -0.02), new THREE.Vector3(-half, 0, depth - rCorner)));
            path.add(new THREE.QuadraticBezierCurve3(
              new THREE.Vector3(-half, 0, depth - rCorner),
              new THREE.Vector3(-half, 0, depth),
              new THREE.Vector3(-half + rCorner, 0, depth)
            ));
            path.add(new THREE.LineCurve3(new THREE.Vector3(-half + rCorner, 0, depth), new THREE.Vector3(half - rCorner, 0, depth)));
            path.add(new THREE.QuadraticBezierCurve3(
              new THREE.Vector3(half - rCorner, 0, depth),
              new THREE.Vector3(half, 0, depth),
              new THREE.Vector3(half, 0, depth - rCorner)
            ));
            path.add(new THREE.LineCurve3(new THREE.Vector3(half, 0, depth - rCorner), new THREE.Vector3(half, 0, -0.02)));

            const tubeMesh = new THREE.Mesh(new THREE.TubeGeometry(path, 52, radius, 16, false), antiqueBrassMat);
            tubeMesh.castShadow = true;
            tubeMesh.receiveShadow = true;
            group.add(tubeMesh);

            [-half, half].forEach((mx) => {
              const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.045), hardwareBronzeMat);
              bracket.position.set(mx, 0, 0.02);
              group.add(bracket);

              const collar = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.55, radius * 1.72, 0.065, 20), antiqueBrassMat);
              collar.rotation.x = Math.PI / 2;
              collar.position.set(mx, 0, 0.04);
              collar.castShadow = true;
              group.add(collar);

              const hexBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 6), antiqueBrassMat);
              hexBolt.rotation.x = Math.PI / 2;
              hexBolt.position.set(mx + (mx < 0 ? -0.08 : 0.08), 0, 0.05);
              group.add(hexBolt);
            });
            return group;
          }

          function buildCabinetCarcass() {
            const cab = new THREE.Group();
            archiveRoot.add(cab);

            const bodyDepth = 11.0;
            const bodyCenterZ = CAB_FRONT_Z - bodyDepth * 0.5;
            const wallThick = 0.26;

            [-1, 1].forEach((side) => {
              const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, 3.32, bodyDepth), cabinetSteelMat);
              sideWall.position.set(side * (CAB_W * 0.5 - wallThick * 0.5), 1.66, bodyCenterZ);
              sideWall.castShadow = true;
              sideWall.receiveShadow = true;
              cab.add(sideWall);

              const trim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.32, 0.045), warmBevelMat);
              trim.position.set(side * (CAB_W * 0.5 - 0.02), 1.66, CAB_FRONT_Z + 0.005);
              cab.add(trim);
            });

            const bayCeiling = new THREE.Mesh(new THREE.BoxGeometry(CAB_W - 0.12, 0.26, bodyDepth), darkCavityMat);
            bayCeiling.position.set(0, 1.72, bodyCenterZ);
            bayCeiling.castShadow = true;
            cab.add(bayCeiling);

            const midFront = new THREE.Mesh(new THREE.BoxGeometry(CAB_W - 0.04, 1.56, 0.24), cabinetSteelMat);
            midFront.position.set(0, 2.54, CAB_FRONT_Z - 0.08);
            midFront.castShadow = true;
            midFront.receiveShadow = true;
            cab.add(midFront);

            const midBottomBevel = new THREE.Mesh(new THREE.BoxGeometry(CAB_W - 0.06, 0.032, 0.045), warmBevelMat);
            midBottomBevel.position.set(0, 1.77, CAB_FRONT_Z + 0.038);
            cab.add(midBottomBevel);

            const fasciaTex = makeCanvasTex(2048, 320, (ctx, w, h) => {
              ctx.clearRect(0, 0, w, h);
              ctx.fillStyle = "rgba(228, 204, 162, 0.84)";
              ctx.font = '500 32px "IBM Plex Mono", monospace';
              ctx.textBaseline = "middle";
              ctx.textAlign = "left";
              ctx.fillText("GRAPHIC WORLD COLLECTIVE", 96, h * 0.48);
              ctx.textAlign = "right";
              ctx.fillText("GRAPHIC DESIGN ARCHIVE", w - 96, h * 0.48);
            });

            const fasciaLabel = new THREE.Mesh(
              new THREE.PlaneGeometry(CAB_W - 0.24, 1.15),
              new THREE.MeshBasicMaterial({ map: fasciaTex, transparent: true, depthWrite: false })
            );
            fasciaLabel.position.set(0, 2.52, CAB_FRONT_Z + 0.046);
            cab.add(fasciaLabel);

            const handleMid = createBrassHandle(2.1, 0.58, 0.062);
            handleMid.position.set(0, 2.48, CAB_FRONT_Z + 0.036);
            cab.add(handleMid);
          }
          buildCabinetCarcass();

          function buildPullOutDrawer() {
            const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(DRAWER_OUTER_W - 0.1, 0.08, DRAWER_LEN), darkCavityMat);
            floorMesh.position.set(0, DRAWER_FLOOR_Y, DRAWER_CENTER_Z);
            floorMesh.castShadow = true;
            floorMesh.receiveShadow = true;
            drawerGroup.add(floorMesh);

            const wallThick = 0.085;
            const flangeW = 0.20;
            [-1, 1].forEach((side) => {
              const outerWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, DRAWER_WALL_H, DRAWER_LEN), cabinetSteelMat);
              outerWall.position.set(side * (DRAWER_OUTER_W * 0.5 - wallThick * 0.5), DRAWER_FLOOR_Y + DRAWER_WALL_H * 0.5, DRAWER_CENTER_Z);
              outerWall.castShadow = true;
              outerWall.receiveShadow = true;
              drawerGroup.add(outerWall);

              const innerWall = new THREE.Mesh(new THREE.BoxGeometry(0.04, DRAWER_WALL_H - 0.06, DRAWER_LEN - 0.16), darkCavityMat);
              innerWall.position.set(side * (DRAWER_INNER_W * 0.5 + 0.02), DRAWER_FLOOR_Y + DRAWER_WALL_H * 0.5, DRAWER_CENTER_Z);
              innerWall.receiveShadow = true;
              drawerGroup.add(innerWall);

              const flange = new THREE.Mesh(new THREE.BoxGeometry(flangeW, 0.052, DRAWER_LEN - 0.04), warmBevelMat);
              flange.position.set(side * (DRAWER_OUTER_W * 0.5 - flangeW * 0.5), DRAWER_RIM_Y - 0.015, DRAWER_CENTER_Z);
              flange.castShadow = true;
              flange.receiveShadow = true;
              drawerGroup.add(flange);

              const edgeHighlight = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, DRAWER_LEN - 0.06), antiqueBrassMat);
              edgeHighlight.position.set(side * (DRAWER_OUTER_W * 0.5 - flangeW + 0.014), DRAWER_RIM_Y + 0.012, DRAWER_CENTER_Z);
              drawerGroup.add(edgeHighlight);

              const bracketGroup = new THREE.Group();
              bracketGroup.position.set(side * (DRAWER_INNER_W * 0.5 - 0.055), DRAWER_FLOOR_Y + 0.36, DRAWER_FRONT_Z - 0.28);
              bracketGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.28), hardwareBronzeMat));
              [-0.11, 0.11].forEach((sy) => {
                const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 6), antiqueBrassMat);
                bolt.rotation.z = Math.PI / 2;
                bolt.position.set(-side * 0.032, sy, -0.02);
                bracketGroup.add(bolt);
              });
              drawerGroup.add(bracketGroup);

              const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, DRAWER_LEN - 0.4), hardwareBronzeMat);
              rail.position.set(side * (DRAWER_OUTER_W * 0.5 + 0.02), 0.72, DRAWER_CENTER_Z - 0.1);
              drawerGroup.add(rail);
            });

            const backWall = new THREE.Mesh(new THREE.BoxGeometry(DRAWER_OUTER_W, DRAWER_WALL_H, 0.09), darkCavityMat);
            backWall.position.set(0, DRAWER_FLOOR_Y + DRAWER_WALL_H * 0.5, DRAWER_BACK_Z);
            drawerGroup.add(backWall);

            const frontPlateThick = 0.20;
            const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(DRAWER_OUTER_W + 0.08, DRAWER_WALL_H + 0.06, frontPlateThick), cabinetSteelMat);
            frontPlate.position.set(0, DRAWER_FLOOR_Y + DRAWER_WALL_H * 0.5 + 0.015, DRAWER_FRONT_Z - frontPlateThick * 0.5);
            frontPlate.castShadow = true;
            frontPlate.receiveShadow = true;
            drawerGroup.add(frontPlate);

            const frontRimLip = new THREE.Mesh(new THREE.BoxGeometry(DRAWER_OUTER_W + 0.06, 0.036, frontPlateThick + 0.018), warmBevelMat);
            frontRimLip.position.set(0, DRAWER_RIM_Y + 0.045, DRAWER_FRONT_Z - frontPlateThick * 0.5);
            drawerGroup.add(frontRimLip);

            const frontTopCatchlight = new THREE.Mesh(new THREE.BoxGeometry(DRAWER_OUTER_W + 0.02, 0.014, 0.022), antiqueBrassMat);
            frontTopCatchlight.position.set(0, DRAWER_RIM_Y + 0.064, DRAWER_FRONT_Z - frontPlateThick + 0.014);
            drawerGroup.add(frontTopCatchlight);

            const handleFront = createBrassHandle(2.05, 0.54, 0.058);
            handleFront.position.set(0, 0.90, DRAWER_FRONT_Z + 0.004);
            drawerGroup.add(handleFront);
          }
          buildPullOutDrawer();

          // Dark Walnut / Aged Kraft Base Bed inside Drawer
          function buildWarmPaperStack() {
            const stackGroup = new THREE.Group();
            drawerGroup.add(stackGroup);

            const rnd = mulberry32(8842);
            const sheetCount = 24;
            const paperW = DRAWER_INNER_W * 0.95;
            const paperD = 5.25;
            const sheetH = 0.034;
            const baseY = DRAWER_FLOOR_Y + 0.06;

            const topPaperTex = makeCanvasTex(1024, 768, (ctx, w, h) => {
              const g = ctx.createLinearGradient(0, 0, 0, h);
              g.addColorStop(0.0, "#4c3b2b");
              g.addColorStop(0.24, "#68523d");
              g.addColorStop(0.84, "#745c45");
              g.addColorStop(1.0, "#594533");
              ctx.fillStyle = g;
              ctx.fillRect(0, 0, w, h);

              ctx.save();
              ctx.globalCompositeOperation = "multiply";
              ctx.globalAlpha = 0.35;
              const pat = ctx.createPattern(paperPulp.fiberCanvas, "repeat");
              ctx.fillStyle = pat;
              ctx.fillRect(0, 0, w, h);
              ctx.restore();

              const ao = ctx.createLinearGradient(0, 0, 0, h * 0.30);
              ao.addColorStop(0.0, "rgba(10, 6, 3, 0.72)");
              ao.addColorStop(0.45, "rgba(10, 6, 3, 0.30)");
              ao.addColorStop(1.0, "rgba(10, 6, 3, 0)");
              ctx.fillStyle = ao;
              ctx.fillRect(0, 0, w, h * 0.30);
            });

            const bedBump = new THREE.CanvasTexture(paperPulp.bumpCanvas);
            bedBump.wrapS = bedBump.wrapT = THREE.RepeatWrapping;
            bedBump.repeat.set(4, 3);

            const edgeTones = ["#8c745a", "#7f6850", "#725c46", "#66523d", "#594735"];
            const edgeMats = edgeTones.map((hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.96, metalness: 0 }));
            const topSheetMat = new THREE.MeshStandardMaterial({
              map: topPaperTex,
              bumpMap: bedBump,
              bumpScale: 0.012,
              roughness: 0.96,
              metalness: 0
            });
            const slabGeo = new THREE.BoxGeometry(paperW, sheetH, paperD);

            for (let i = 0; i < sheetCount; i++) {
              const frac = i / (sheetCount - 1);
              const isTop = i === sheetCount - 1;
              const frontCascade = (1 - frac) * 0.22 + Math.sin(i * 1.9) * 0.022;
              const jitterX = (rnd() - 0.5) * 0.09;
              const jitterRot = (rnd() - 0.5) * 0.011;
              const sideMat = edgeMats[i % edgeMats.length];
              const mat = isTop ? [sideMat, sideMat, topSheetMat, sideMat, edgeMats[0], sideMat] : sideMat;

              const slab = new THREE.Mesh(slabGeo, mat);
              slab.position.set(jitterX, baseY + i * (sheetH + 0.0005), -0.45 + frontCascade);
              slab.rotation.y = jitterRot;
              slab.castShadow = i % 4 === 0 || isTop;
              slab.receiveShadow = true;
              stackGroup.add(slab);
            }
          }
          buildWarmPaperStack();

          /* ========================================================================
             5. ORGANIC PAPER HELPERS, PBR MAPS & 4 BESPOKE 3D DOSSIER WORLDS
             ======================================================================== */
          function traceOrganicPaperRect(ctx, x, y, w, h, seed, wobble = 2.0) {
            const rnd = mulberry32(seed);
            const segX = 22, segY = 30;
            ctx.beginPath();
            for (let i = 0; i <= segX; i++) {
              const t = i / segX;
              const px = x + t * w;
              const py = y + (i === 0 || i === segX ? 0 : (rnd() - 0.5) * wobble);
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            for (let i = 1; i <= segY; i++) {
              const t = i / segY;
              const px = x + w + (i === segY ? 0 : (rnd() - 0.5) * wobble);
              const py = y + t * h;
              ctx.lineTo(px, py);
            }
            for (let i = 1; i <= segX; i++) {
              const t = i / segX;
              const px = x + w - t * w;
              const py = y + h + (i === segX ? 0 : (rnd() - 0.5) * wobble);
              ctx.lineTo(px, py);
            }
            for (let i = 1; i < segY; i++) {
              const t = i / segY;
              const px = x + (rnd() - 0.5) * wobble;
              const py = y + h - t * h;
              ctx.lineTo(px, py);
            }
            ctx.closePath();
          }

          function fillNaturalPaperSurface(ctx, x, y, w, h, stops, seed, ageIntensity = 1.0) {
            const rnd = mulberry32(seed);
            const baseG = ctx.createLinearGradient(x, y, x + w, y + h);
            baseG.addColorStop(0, stops[0]);
            baseG.addColorStop(0.55, stops[1]);
            baseG.addColorStop(1, stops[2]);
            ctx.fillStyle = baseG;
            ctx.fillRect(x, y, w, h);

            ctx.save();
            ctx.globalCompositeOperation = "multiply";
            ctx.globalAlpha = 0.40 * ageIntensity;
            const pat = ctx.createPattern(paperPulp.fiberCanvas, "repeat");
            ctx.translate(rnd() * 200, rnd() * 200);
            ctx.fillStyle = pat;
            ctx.fillRect(x - 250, y - 250, w + 500, h + 500);
            ctx.restore();

            for (let i = 0; i < 12; i++) {
              const bx = x + rnd() * w;
              const by = y + rnd() * h;
              const br = 70 + rnd() * 200;
              const g = ctx.createRadialGradient(bx, by, 6, bx, by, br);
              g.addColorStop(0, rnd() > 0.42
                ? `rgba(118, 96, 68, ${0.06 * ageIntensity})`
                : `rgba(255, 250, 240, ${0.07 * ageIntensity})`);
              g.addColorStop(1, "rgba(0,0,0,0)");
              ctx.fillStyle = g;
              ctx.fillRect(bx - br, by - br, br * 2, br * 2);
            }

            const edgeG = ctx.createRadialGradient(
              x + w * 0.5, y + h * 0.48, Math.min(w, h) * 0.34,
              x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.72
            );
            edgeG.addColorStop(0, "rgba(0,0,0,0)");
            edgeG.addColorStop(0.75, `rgba(74, 58, 42, ${0.11 * ageIntensity})`);
            edgeG.addColorStop(1, `rgba(46, 34, 22, ${0.32 * ageIntensity})`);
            ctx.fillStyle = edgeG;
            ctx.fillRect(x, y, w, h);
          }

          function applyInkIntoPaperFinish(ctx, x, y, w, h, seed, isDark = false) {
            const creaseY = y + h * 0.505;
            const creaseG = ctx.createLinearGradient(0, creaseY - 12, 0, creaseY + 12);
            creaseG.addColorStop(0.0, "rgba(0, 0, 0, 0)");
            creaseG.addColorStop(0.42, isDark ? "rgba(0, 0, 0, 0.24)" : "rgba(42, 30, 18, 0.08)");
            creaseG.addColorStop(0.52, isDark ? "rgba(255, 242, 220, 0.08)" : "rgba(255, 250, 238, 0.14)");
            creaseG.addColorStop(1.0, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = creaseG;
            ctx.fillRect(x, creaseY - 12, w, 24);

            ctx.save();
            ctx.globalCompositeOperation = isDark ? "overlay" : "multiply";
            ctx.globalAlpha = isDark ? 0.18 : 0.24;
            const pat = ctx.createPattern(paperPulp.fiberCanvas, "repeat");
            ctx.fillStyle = pat;
            ctx.fillRect(x, y, w, h);
            ctx.restore();

            const rnd = mulberry32(seed + 909);
            ctx.fillStyle = isDark ? "rgba(255, 244, 226, 0.06)" : "rgba(232, 224, 210, 0.13)";
            for (let i = 0; i < 1400; i++) {
              ctx.fillRect(x + rnd() * w, y + rnd() * h, 1 + rnd() * 1.4, 1);
            }

            ctx.strokeStyle = isDark ? "rgba(255, 236, 208, 0.16)" : "rgba(255, 248, 236, 0.36)";
            ctx.lineWidth = 2.5;
            ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
          }

          function addFilmGrainAndVignette(ctx, x, y, w, h, seed) {
            const rnd = mulberry32(seed);
            for (let i = 0; i < 2000; i++) {
              const v = rnd() > 0.5 ? 245 : 12;
              ctx.fillStyle = `rgba(${v},${v},${v},${rnd() * 0.06})`;
              ctx.fillRect(x + rnd() * w, y + rnd() * h, 1.4, 1.4);
            }
            const vig = ctx.createRadialGradient(
              x + w * 0.5, y + h * 0.46, Math.min(w, h) * 0.22,
              x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.72
            );
            vig.addColorStop(0, "rgba(0,0,0,0)");
            vig.addColorStop(1, "rgba(6,4,3,0.48)");
            ctx.fillStyle = vig;
            ctx.fillRect(x, y, w, h);
          }

          function drawDistressedStamp(ctx, cx, cy, text, rot, seed, color = "#9c251d") {
            const rnd = mulberry32(seed);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot);

            ctx.font = '400 52px "Bebas Neue", sans-serif';
            const tw = ctx.measureText(text).width;
            const bw = tw + 36;
            const bh = 64;

            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 5;
            ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
            ctx.lineWidth = 1.6;
            ctx.strokeRect(-bw / 2 + 6, -bh / 2 + 6, bw - 12, bh - 12);

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(text, 0, 4);

            ctx.fillStyle = "rgba(240, 232, 218, 0.34)";
            for (let i = 0; i < 85; i++) {
              ctx.fillRect((rnd() - 0.5) * bw, (rnd() - 0.5) * bh, 1.4 + rnd() * 3.0, 1.2 + rnd() * 2.2);
            }
            ctx.restore();
          }

          /* ========================================================================
             MOODY EDITORIAL ARTWORK FOR EACH ARCHIVE CATEGORY
             ======================================================================== */
          function paintHeroPhoto(ctx, style, x, y, w, h, customImg) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(x, y, w, h);
            ctx.clip();

            if (customImg) {
              drawImageCover(ctx, customImg, x, y, w, h);
              addFilmGrainAndVignette(ctx, x, y, w, h, 501);
              ctx.restore();
              return;
            }

            if (style === "brand") {
              const bg = ctx.createRadialGradient(x + w * 0.54, y + h * 0.34, 24, x + w * 0.5, y + h * 0.5, w * 0.92);
              bg.addColorStop(0, "#4c433c");
              bg.addColorStop(0.48, "#29231f");
              bg.addColorStop(1, "#110d0b");
              ctx.fillStyle = bg;
              ctx.fillRect(x, y, w, h);

              ctx.save();
              ctx.translate(x + w * 0.50, y + h * 0.48);
              ctx.rotate(-0.04);
              const coverG = ctx.createLinearGradient(-90, -130, 108, 120);
              coverG.addColorStop(0, "#5c1a14");
              coverG.addColorStop(0.5, "#40100c");
              coverG.addColorStop(1, "#230806");
              ctx.fillStyle = coverG;
              ctx.fillRect(-90, -130, 180, 240);
              ctx.strokeStyle = "rgba(226, 190, 126, 0.78)";
              ctx.lineWidth = 2;
              ctx.strokeRect(-74, -114, 148, 208);
              ctx.fillStyle = "#f5d99c";
              ctx.font = '700 44px "Playfair Display", serif';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText("G", 0, -24);
              ctx.font = '500 12px "IBM Plex Mono", monospace';
              ctx.fillText("BRAND SYSTEM", 0, 38);
              ctx.restore();
            } else if (style === "campaigns") {
              const skyG = ctx.createLinearGradient(x, y, x, y + h * 0.74);
              skyG.addColorStop(0, "#1c2430");
              skyG.addColorStop(0.35, "#5a3d38");
              skyG.addColorStop(0.68, "#bd683c");
              skyG.addColorStop(1, "#f2c685");
              ctx.fillStyle = skyG;
              ctx.fillRect(x, y, w, h);

              const sunG = ctx.createRadialGradient(x + w * 0.5, y + h * 0.58, 6, x + w * 0.5, y + h * 0.58, 120);
              sunG.addColorStop(0, "rgba(255, 244, 210, 0.96)");
              sunG.addColorStop(0.3, "rgba(255, 198, 120, 0.62)");
              sunG.addColorStop(1, "rgba(0, 0, 0, 0)");
              ctx.fillStyle = sunG;
              ctx.fillRect(x, y, w, h);

              ctx.fillStyle = "#18110e";
              ctx.fillRect(x, y + h * 0.68, w, h * 0.32);

              ctx.fillStyle = "#120c0a";
              ctx.beginPath();
              ctx.rect(x, y, w, h);
              ctx.moveTo(x + 34, y + h);
              ctx.lineTo(x + 34, y + 145);
              ctx.arc(x + w * 0.5, y + 145, w * 0.5 - 34, Math.PI, 0, false);
              ctx.lineTo(x + w - 34, y + h);
              ctx.closePath();
              ctx.fill("evenodd");
            } else if (style === "digital") {
              // Warm Editorial Social Media Feed & Portrait Frame (Ref 3 inspiration!)
              const bg = ctx.createLinearGradient(x, y, x + w, y + h);
              bg.addColorStop(0, "#3a352f");
              bg.addColorStop(0.45, "#5b4837");
              bg.addColorStop(1, "#1e1915");
              ctx.fillStyle = bg;
              ctx.fillRect(x, y, w, h);

              // Warm architectural floor diagonal stripe (like the yellow line in Ref 3!)
              ctx.strokeStyle = "rgba(226, 178, 72, 0.72)";
              ctx.lineWidth = 18;
              ctx.beginPath();
              ctx.moveTo(x - 20, y + h * 0.42);
              ctx.lineTo(x + w + 20, y + h * 0.84);
              ctx.stroke();

              // Editorial Social UI Story Card & Grid floating inside scene
              ctx.save();
              ctx.translate(x + w * 0.56, y + h * 0.48);
              ctx.rotate(-0.06);
              ctx.fillStyle = "rgba(10, 8, 6, 0.62)";
              ctx.fillRect(-132, -182, 276, 376);

              ctx.fillStyle = "#f4ede0";
              ctx.fillRect(-138, -188, 276, 376);

              // Story header bar
              ctx.fillStyle = "#221a15";
              ctx.fillRect(-138, -188, 276, 44);
              ctx.fillStyle = "#e6cfa4";
              ctx.font = '600 13px "IBM Plex Mono", monospace';
              ctx.textAlign = "left";
              ctx.fillText("@GRAPHIC.WORLD · STORY", -122, -161);

              // Featured carousel cover frame
              const cardG = ctx.createLinearGradient(-120, -128, 120, 48);
              cardG.addColorStop(0, "#682219");
              cardG.addColorStop(1, "#2a120e");
              ctx.fillStyle = cardG;
              ctx.fillRect(-120, -128, 240, 176);

              ctx.strokeStyle = "rgba(240, 223, 196, 0.58)";
              ctx.lineWidth = 1.6;
              ctx.strokeRect(-108, -116, 216, 152);

              ctx.fillStyle = "#f6ebd6";
              ctx.font = 'italic 700 34px "Playfair Display", serif';
              ctx.textAlign = "center";
              ctx.fillText("Visual Feed", 0, -44);
              ctx.font = '500 11px "IBM Plex Mono", monospace';
              ctx.fillStyle = "#e2b86d";
              ctx.fillText("CAROUSEL SERIES · 03", 0, -14);

              // 3 bottom grid thumbnails
              const tiles = ["#3a4a45", "#c7a97b", "#2a231e"];
              tiles.forEach((col, ti) => {
                ctx.fillStyle = col;
                ctx.fillRect(-120 + ti * 82, 62, 76, 108);
              });
              ctx.restore();
            } else {
              // Print & Graphic Editorial Flatlay (Ref 4 inspiration!)
              const bg = ctx.createRadialGradient(x + w * 0.45, y + h * 0.35, 20, x + w * 0.5, y + h * 0.5, w * 0.95);
              bg.addColorStop(0, "#4f4034");
              bg.addColorStop(0.55, "#2b221b");
              bg.addColorStop(1, "#140f0c");
              ctx.fillStyle = bg;
              ctx.fillRect(x, y, w, h);

              ctx.save();
              ctx.translate(x + w * 0.50, y + h * 0.50);
              ctx.rotate(-0.04);

              const leftP = ctx.createLinearGradient(-146, 0, 0, 0);
              leftP.addColorStop(0, "#e5d7be");
              leftP.addColorStop(0.85, "#f2e8d6");
              leftP.addColorStop(1, "#9a866e");
              ctx.fillStyle = leftP;
              ctx.fillRect(-146, -112, 146, 224);

              const rightP = ctx.createLinearGradient(0, 0, 146, 0);
              rightP.addColorStop(0, "#7d6b57");
              rightP.addColorStop(0.18, "#f4ecdc");
              rightP.addColorStop(1, "#dfd0b6");
              ctx.fillStyle = rightP;
              ctx.fillRect(0, -112, 146, 224);

              ctx.fillStyle = "#1c1511";
              ctx.font = '400 40px "Bebas Neue", sans-serif';
              ctx.textAlign = "left";
              ctx.fillText("PRINT 04", -126, -58);
              ctx.fillStyle = "#5c4a3a";
              for (let l = 0; l < 6; l++) {
                ctx.fillRect(-126, -38 + l * 14, l === 5 ? 68 : 104, 4);
              }
              ctx.fillStyle = "#8f241e";
              ctx.fillRect(-126, 62, 52, 28);

              ctx.fillStyle = "#24302c";
              ctx.fillRect(18, -90, 110, 150);
              ctx.fillStyle = "#c97942";
              ctx.beginPath(); ctx.arc(73, -32, 32, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#ead8ba";
              ctx.fillRect(36, 6, 74, 42);
              ctx.restore();
            }

            addFilmGrainAndVignette(ctx, x, y, w, h, 900 + style.length * 41);
            ctx.restore();
          }

          /* ========================================================================
             ORGANIC 3D PAPER GEOMETRY & CUSTOM 3D HARDWARE (CLIPS, PINS, TAPE)
             ======================================================================== */
          function createOrganicPaperGeo(w, h, seed, curlStrength = 1.0) {
            const geo = new THREE.PlaneGeometry(w, h, 24, 34);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position;
            const phase = seed * 1.7;

            for (let i = 0; i < pos.count; i++) {
              const x = pos.getX(i);
              const z = pos.getZ(i);
              const nx = x / (w * 0.5);
              const nz = z / (h * 0.5);

              let y = Math.sin(nx * 2.1 + phase) * Math.cos(nz * 1.7 - phase) * 0.008 * curlStrength;
              y += Math.sin(nz * 3.8 + nx * 1.3 + phase) * 0.004 * curlStrength;
              const creaseDist = Math.abs(nz - 0.01);
              y += Math.exp(-(creaseDist * creaseDist) / 0.004) * 0.006 * curlStrength;

              const br = Math.max(0, (nx + nz - 1.08));
              y += br * br * 0.052 * curlStrength;
              const bl = Math.max(0, (-nx + nz - 1.25));
              y += bl * bl * 0.022 * curlStrength;
              const tr = Math.max(0, (nx - nz - 1.30));
              y += tr * tr * 0.016 * curlStrength;

              pos.setY(i, y);
            }
            geo.computeVertexNormals();
            return geo;
          }

          function createMiniBinderClip3D(isSilver = false) {
            const g = new THREE.Group();
            const bodyMat = isSilver
              ? new THREE.MeshStandardMaterial({ color: "#bfc4cc", roughness: 0.28, metalness: 0.88, envMapIntensity: 1.25 })
              : new THREE.MeshStandardMaterial({ color: "#1b1917", roughness: 0.38, metalness: 0.72, envMapIntensity: 0.9 });
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.06, 0.20), bodyMat);
            body.position.set(0, 0.025, 0.05);
            body.castShadow = true;
            g.add(body);

            const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.305, 12), bodyMat);
            ridge.rotation.z = Math.PI / 2;
            ridge.position.set(0, 0.036, 0.145);
            g.add(ridge);

            const armCurve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.08, 0.038, -0.04),
              new THREE.Vector3(-0.10, 0.044, -0.21),
              new THREE.Vector3(0.0, 0.048, -0.27),
              new THREE.Vector3(0.10, 0.044, -0.21),
              new THREE.Vector3(0.08, 0.038, -0.04)
            ]);
            const wire = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 24, 0.011, 8, false), chromeWireMat);
            wire.castShadow = true;
            g.add(wire);
            return g;
          }

          function createSlimPaperclip3D(scale = 1.0) {
            const pts = [
              new THREE.Vector3(-0.028, 0.004, -0.095),
              new THREE.Vector3(-0.028, 0.005, 0.088),
              new THREE.Vector3(-0.010, 0.005, 0.118),
              new THREE.Vector3(0.014, 0.005, 0.118),
              new THREE.Vector3(0.030, 0.005, 0.088),
              new THREE.Vector3(0.030, 0.006, -0.105),
              new THREE.Vector3(0.010, 0.007, -0.132),
              new THREE.Vector3(-0.010, 0.007, -0.132),
              new THREE.Vector3(-0.022, 0.007, -0.105),
              new THREE.Vector3(-0.022, 0.007, 0.054),
              new THREE.Vector3(-0.006, 0.007, 0.076),
              new THREE.Vector3(0.010, 0.007, 0.076),
              new THREE.Vector3(0.018, 0.007, 0.054),
              new THREE.Vector3(0.018, 0.007, -0.064)
            ].map((v) => v.multiplyScalar(scale));
            const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35);
            const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.0065 * Math.sqrt(scale), 8, false), chromeWireMat);
            mesh.castShadow = true;
            return mesh;
          }

          const ginghamTapeTex = makeCanvasTex(256, 64, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = "rgba(235, 226, 208, 0.88)";
            ctx.fillRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = "rgba(138, 108, 76, 0.28)";
            for (let x = 4; x < w - 4; x += 14) ctx.fillRect(x, 4, 7, h - 8);
            for (let y = 4; y < h - 4; y += 14) ctx.fillRect(4, y, w - 8, 7);
          });

          const ginghamTapeMat = new THREE.MeshStandardMaterial({
            map: ginghamTapeTex, transparent: true, opacity: 0.90, roughness: 0.82, metalness: 0.0, depthWrite: false
          });

          /* ========================================================================
             BACK DIE-CUT JACKETS (EACH FOLDER HAS ITS OWN TAB POSITION & TONE)
             ======================================================================== */
          function makeManilaJacketTexture(d, idx) {
            const W = 640, H = 960;
            const isDark = idx === 1;
            return makeCanvasTex(W, H, (ctx) => {
              ctx.clearRect(0, 0, W, H);
              const tabH = 66;
              const bodyY = tabH;
              const r = 16;
              const tabW = 216;
              const tabPad = 24;
              const slotSpan = (W - tabPad * 2 - tabW) / 3;
              const tabX = tabPad + d.tabSlot * slotSpan;

              ctx.save();
              ctx.beginPath();
              ctx.moveTo(14, bodyY + r);
              ctx.quadraticCurveTo(14, bodyY, 14 + r, bodyY);
              ctx.lineTo(Math.max(14 + r, tabX - 16), bodyY);
              ctx.quadraticCurveTo(tabX - 4, bodyY, tabX + 4, bodyY - 12);
              ctx.lineTo(tabX + 14, 14);
              ctx.quadraticCurveTo(tabX + 20, 4, tabX + 34, 4);
              ctx.lineTo(tabX + tabW - 34, 4);
              ctx.quadraticCurveTo(tabX + tabW - 20, 4, tabX + tabW - 14, 14);
              ctx.lineTo(tabX + tabW - 4, bodyY - 12);
              ctx.quadraticCurveTo(tabX + tabW + 4, bodyY, tabX + tabW + 16, bodyY);
              ctx.lineTo(W - 14 - r, bodyY);
              ctx.quadraticCurveTo(W - 14, bodyY, W - 14, bodyY + r);
              ctx.lineTo(W - 14, H - 14 - r);
              ctx.quadraticCurveTo(W - 14, H - 14, W - 14 - r, H - 14);
              ctx.lineTo(14 + r, H - 14);
              ctx.quadraticCurveTo(14, H - 14, 14, H - 14 - r);
              ctx.closePath();
              ctx.clip();

              fillNaturalPaperSurface(ctx, 0, 0, W, H, d.jacketTint, 2300 + idx * 37, isDark ? 0.55 : 1.02);

              ctx.fillStyle = isDark ? "rgba(236, 214, 182, 0.86)" : "rgba(44, 28, 14, 0.84)";
              ctx.font = '600 22px "IBM Plex Mono", monospace';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(d.tabCode, tabX + tabW * 0.5, 38);

              ctx.strokeStyle = isDark ? "rgba(236, 214, 182, 0.25)" : "rgba(74, 50, 24, 0.34)";
              ctx.lineWidth = 2.5;
              ctx.stroke();
              ctx.restore();
            });
          }

          function makeGraphPeekTexture(idx) {
            return makeCanvasTex(512, 720, (ctx, w, h) => {
              ctx.clearRect(0, 0, w, h);
              ctx.save();
              traceOrganicPaperRect(ctx, 6, 6, w - 12, h - 12, 3200 + idx * 23, 3.0);
              ctx.clip();
              const tints = [
                ["#f7f3ea", "#ede5d6", "#e0d5c0"],
                ["#ebe3d4", "#dfd4c1", "#cfc1aa"],
                ["#f5f2ec", "#eae5dc", "#dcd5c8"],
                ["#f4ece0", "#e9decb", "#dbccb4"]
              ];
              fillNaturalPaperSurface(ctx, 0, 0, w, h, tints[idx % 4], 3300 + idx * 29, 0.78);

              if (idx === 0) {
                // Giant Vertical Watermark "IDENTITY" on left protruding sheet (Ref 2!)
                ctx.save();
                ctx.translate(64, h * 0.52);
                ctx.rotate(-Math.PI / 2);
                ctx.fillStyle = "rgba(86, 72, 54, 0.26)";
                ctx.font = '700 104px "IBM Plex Mono", monospace';
                ctx.textAlign = "center";
                ctx.fillText("IDENTITY", 0, 0);
                ctx.restore();
              } else {
                ctx.strokeStyle = "rgba(104, 88, 68, 0.18)";
                ctx.lineWidth = 1.1;
                for (let x = 14; x < w - 10; x += 20) {
                  ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x, h - 10); ctx.stroke();
                }
                for (let y = 14; y < h - 10; y += 20) {
                  ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(w - 10, y); ctx.stroke();
                }
              }
              ctx.restore();
            });
          }

          /* ========================================================================
             4 COMPLETELY DIFFERENT COVER COMPOSITIONS (INSPIRED BY YOUR 4 REFERENCES!)
             ======================================================================== */
          function makeMainDossierPBR(d, idx) {
            const W = 1024, H = 1320;
            const cAlb = document.createElement("canvas"); cAlb.width = W; cAlb.height = H;
            const ctx = cAlb.getContext("2d");
            const cBump = document.createElement("canvas"); cBump.width = 512; cBump.height = 660;
            const ctxB = cBump.getContext("2d");
            const cRough = document.createElement("canvas"); cRough.width = 512; cRough.height = 660;
            const ctxR = cRough.getContext("2d");

            const isDark = idx === 1;
            const stops = isDark ? ["#241d19", "#1a1411", "#120d0b"] : ["#f3ede0", "#eae1cf", "#ded2bc"];
            fillNaturalPaperSurface(ctx, 0, 0, W, H, stops, 600 + idx * 17, 0.85);
            ctxB.fillStyle = "#888888"; ctxB.fillRect(0, 0, 512, 660);
            ctxR.fillStyle = "#e6e6e6"; ctxR.fillRect(0, 0, 512, 660);

            const drawCleanThumb = (img, x, y, w, h, rot = 0, borderCol = "#faf5ea") => {
              ctx.save();
              ctx.translate(x + w * 0.5, y + h * 0.5);
              ctx.rotate(rot);
              ctx.shadowColor = "rgba(8,5,2,0.34)";
              ctx.shadowBlur = 22;
              ctx.shadowOffsetY = 10;
              ctx.fillStyle = borderCol;
              ctx.fillRect(-w * 0.5 - 12, -h * 0.5 - 12, w + 24, h + 34);
              ctx.shadowColor = "transparent";
              if (img && img.width) {
                const ir = img.width / img.height, br = w / h;
                let sw = img.width, sh = img.height, sx = 0, sy = 0;
                if (ir > br) { sw = sh * br; sx = (img.width - sw) * 0.5; }
                else { sh = sw / br; sy = (img.height - sh) * 0.5; }
                ctx.drawImage(img, sx, sy, sw, sh, -w * 0.5, -h * 0.5, w, h);
              } else {
                paintHeroPhoto(ctx, idx === 0 ? "brand" : idx === 1 ? "campaigns" : "digital", -w * 0.5, -h * 0.5, w, h, null);
              }
              ctx.restore();
            };

            if (idx === 0) {
              ctx.strokeStyle = "rgba(38,24,14,0.22)";
              ctx.lineWidth = 3;
              ctx.strokeRect(56, 56, W - 112, H - 112);

              ctx.fillStyle = "#7a241c";
              ctx.font = '700 32px "IBM Plex Mono", monospace';
              ctx.textAlign = "left";
              ctx.fillText("ARCHIVE 01  //  IDENTITY", 94, 134);

              ctx.fillStyle = "#18110c";
              ctx.font = '400 168px "Bebas Neue", sans-serif';
              ctx.fillText("BRAND", 90, 316);
              ctx.fillText("IDENTITY", 90, 466);

              ctx.strokeStyle = "#7a241c";
              ctx.lineWidth = 6;
              ctx.beginPath(); ctx.moveTo(94, 514); ctx.lineTo(310, 514); ctx.stroke();

              drawCleanThumb(loadedImages[0].polaroid || loadedImages[0].hero, 540, 620, 355, 385, 0.035);

              ctx.fillStyle = "#261b12";
              ctx.font = '600 34px "IBM Plex Mono", monospace';
              ["01  HOMA SHOES", "02  ARAD HOLDING", "03  HONARBAN", "04  DUBAI TRIPS", "05  PAKAT SHOP"].forEach((ln, li) => {
                ctx.fillText(ln, 94, 675 + li * 66);
              });

              ctx.fillStyle = "rgba(44,30,18,0.65)";
              ctx.font = '600 28px "IBM Plex Mono", monospace';
              ctx.fillText("05 CURATED BRAND SYSTEMS", 94, 1185);
            } else if (idx === 1) {
              ctx.strokeStyle = "rgba(220,188,136,0.24)";
              ctx.lineWidth = 3;
              ctx.strokeRect(56, 56, W - 112, H - 112);

              ctx.fillStyle = "#e0b068";
              ctx.font = '700 32px "IBM Plex Mono", monospace';
              ctx.textAlign = "left";
              ctx.fillText("ARCHIVE 02  //  CAMPAIGNS", 94, 134);

              ctx.fillStyle = "#f7f0e2";
              ctx.font = '700 132px "Playfair Display", Georgia, serif';
              ctx.fillText("Advertising", 88, 306, W - 176);
              ctx.font = 'italic 600 116px "Cormorant Garamond", Georgia, serif';
              ctx.fillStyle = "#e8caa0";
              ctx.fillText("& Campaigns", 92, 424, W - 176);

              ctx.strokeStyle = "#e0b068";
              ctx.lineWidth = 5;
              ctx.beginPath(); ctx.moveTo(94, 480); ctx.lineTo(310, 480); ctx.stroke();

              drawCleanThumb(loadedImages[1].hero, 540, 610, 355, 385, -0.03, "#efe6d6");

              ctx.fillStyle = "#f4ecdc";
              ctx.font = '600 34px "IBM Plex Mono", monospace';
              ["01  GAMING", "02  TRAVEL", "03  CAFE", "04  CULTURE"].forEach((ln, li) => {
                ctx.fillText(ln, 94, 685 + li * 76);
              });

              ctx.fillStyle = "rgba(232,202,160,0.72)";
              ctx.font = '600 28px "IBM Plex Mono", monospace';
              ctx.fillText("04 COLLECTIONS · 43 WORKS", 94, 1185);
            } else {
              ctx.strokeStyle = "rgba(32,45,97,0.22)";
              ctx.lineWidth = 3;
              ctx.strokeRect(56, 56, W - 112, H - 112);

              ctx.fillStyle = "#202d61";
              ctx.font = '700 32px "IBM Plex Mono", monospace';
              ctx.textAlign = "left";
              ctx.fillText("ARCHIVE 03  //  DIGITAL", 94, 134);

              ctx.fillStyle = "#141828";
              ctx.font = '400 176px "Bebas Neue", sans-serif';
              ctx.fillText("SOCIAL", 90, 318);
              ctx.fillText("MEDIA", 90, 472);

              ctx.strokeStyle = "#202d61";
              ctx.lineWidth = 6;
              ctx.beginPath(); ctx.moveTo(94, 520); ctx.lineTo(310, 520); ctx.stroke();

              drawCleanThumb(loadedImages[2]?.hero || null, 540, 620, 355, 385, 0.03, "#ffffff");

              ctx.fillStyle = "#1c2238";
              ctx.font = '600 34px "IBM Plex Mono", monospace';
              ["01  POSTS  (12)", "02  STORIES  (12)", "03  BANNERS  (02)"].forEach((ln, li) => {
                ctx.fillText(ln, 94, 695 + li * 82);
              });

              ctx.fillStyle = "rgba(32,45,97,0.72)";
              ctx.font = '600 28px "IBM Plex Mono", monospace';
              ctx.fillText("26 ORIGINAL VISUAL DESIGNS", 94, 1185);
            }

            applyInkIntoPaperFinish(ctx, 0, 0, W, H, 770 + idx * 19, isDark);

            const diffuseTex = new THREE.CanvasTexture(cAlb);
            diffuseTex.encoding = THREE.sRGBEncoding;
            diffuseTex.anisotropy = maxAniso;
            const bumpTex = new THREE.CanvasTexture(cBump);
            const roughTex = new THREE.CanvasTexture(cRough);
            return { diffuseTex, bumpTex, roughTex };
          }

          const dossierShadowTex = makeCanvasTex(512, 256, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = "rgba(8, 4, 1, 0.72)";
            ctx.filter = "blur(18px)";
            ctx.fillRect(36, 40, w - 72, h - 72);
            ctx.filter = "none";
          });

          const sharedPaperBump = new THREE.CanvasTexture(paperPulp.bumpCanvas);
          sharedPaperBump.wrapS = sharedPaperBump.wrapT = THREE.RepeatWrapping;
          sharedPaperBump.repeat.set(2.5, 3.5);

          function buildArchiveDossiers() {
            const sheetW = DOSSIER_SHEET_W;
            const sheetH = DOSSIER_SHEET_H;

            ARCHIVE_DOSSIERS.filter((d) => d.folderId !== "folder-04").forEach((d, idx) => {
              const root = new THREE.Group();
              const posX = (idx - 1) * 2.48;
              root.position.set(posX, d.baseY, d.baseZ);
              root.rotation.y = d.rotY;
              drawerGroup.add(root);

              const shadowMat = new THREE.MeshBasicMaterial({
                map: dossierShadowTex,
                transparent: true,
                opacity: 0.40,
                depthWrite: false
              });
              const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(sheetW + 0.44, sheetH + 0.56), shadowMat);
              shadowPlane.rotation.x = -Math.PI / 2;
              shadowPlane.position.set(0.04, -0.012, 0.04);
              drawerGroup.add(shadowPlane);
              shadowPlane.position.add(root.position);

              const liftGroup = new THREE.Group();
              root.add(liftGroup);

              // LAYER 1: Back Jacket with Unique Die-Cut Tab
              const jacketGeo = createOrganicPaperGeo(sheetW * 1.07, sheetH * 1.12, 11 + idx * 7, 0.45);
              const jacketMesh = new THREE.Mesh(
                jacketGeo,
                new THREE.MeshStandardMaterial({
                  map: makeManilaJacketTexture(d, idx),
                  bumpMap: sharedPaperBump,
                  bumpScale: 0.014,
                  transparent: true,
                  alphaTest: 0.25,
                  roughness: 0.94,
                  metalness: 0.0
                })
              );
              jacketMesh.position.set(0, 0.002, -0.10);
              jacketMesh.castShadow = true;
              jacketMesh.receiveShadow = true;
              liftGroup.add(jacketMesh);

              // LAYER 2: Protruding Inner Sheet (different offset per folder)
              const graphGeo = createOrganicPaperGeo(sheetW * 1.01, sheetH * 0.99, 29 + idx * 11, 0.65);
              const graphMesh = new THREE.Mesh(
                graphGeo,
                new THREE.MeshStandardMaterial({
                  map: makeGraphPeekTexture(idx),
                  bumpMap: sharedPaperBump,
                  bumpScale: 0.010,
                  transparent: true,
                  alphaTest: 0.2,
                  roughness: 0.94,
                  metalness: 0.0
                })
              );
              graphMesh.position.set(idx % 2 === 0 ? -0.06 : 0.06, 0.018, 0.018);
              graphMesh.rotation.y = idx % 2 === 0 ? 0.024 : -0.022;
              graphMesh.castShadow = true;
              graphMesh.receiveShadow = true;
              liftGroup.add(graphMesh);

              // LAYER 3: Bespoke Front Folder Artwork (100% unique per category!)
              const topSheetGroup = new THREE.Group();
              topSheetGroup.position.set(0, 0.036, 0);
              topSheetGroup.rotation.y = idx % 2 === 0 ? -0.006 : 0.006;
              const lidPivot = new THREE.Group();
              lidPivot.position.set(-sheetW * 0.50, 0.033, 0);
              liftGroup.add(lidPivot);
              topSheetGroup.position.sub(lidPivot.position);
              lidPivot.add(topSheetGroup);

              const pbr = makeMainDossierPBR(d, idx);
              const topGeo = createOrganicPaperGeo(sheetW, sheetH, 53 + idx * 17, 0.85);
              const topMesh = new THREE.Mesh(
                topGeo,
                new THREE.MeshStandardMaterial({
                  map: pbr.diffuseTex,
                  bumpMap: pbr.bumpTex,
                  bumpScale: 0.015,
                  roughnessMap: pbr.roughTex,
                  roughness: idx === 2 ? 0.68 : 0.96,
                  metalness: 0.0,
                  transparent: true,
                  alphaTest: 0.2
                })
              );
              topMesh.castShadow = true;
              topMesh.receiveShadow = true;
              topSheetGroup.add(topMesh);

              // The existing artwork is the cover. A paper reverse becomes visible as it opens.
              const backing = new THREE.Mesh(topGeo, new THREE.MeshStandardMaterial({
                color: d.manilaTint[0],
                bumpMap: sharedPaperBump,
                bumpScale: 0.009,
                roughness: 0.94,
                side: THREE.BackSide
              }));
              backing.material.map = makeCanvasTex(128, 192, (ctx, w, h) => {
                ctx.fillStyle = d.manilaTint[0];
                ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = "rgba(101,68,42,.2)";
                ctx.strokeRect(4, 4, w - 8, h - 8);
              });
              backing.position.y = -0.006;
              topSheetGroup.add(backing);

              // LAYER 4: BESPOKE 3D CLIPS & TAPE PER FOLDER (NO TWO FOLDERS SHARE HARDWARE!)
              if (idx === 0) {
                // Folder 01 (Brand Identity): Top-Center Black Binder Clip + Left Silver Wire Paperclip
                const topClip = createMiniBinderClip3D(false);
                topClip.position.set(0.18, 0.006, -sheetH * 0.48);
                topSheetGroup.add(topClip);

                const sideClip = createSlimPaperclip3D(1.15);
                sideClip.position.set(-0.36, 0.024, 0.34);
                sideClip.rotation.y = 0.62;
                topSheetGroup.add(sideClip);
              } else if (idx === 1) {
                // Folder 02 (Advertising Campaigns): Notebook Paperclip Left + Giant Bottom-Right Wire Loop Clip
                const nbClip = createSlimPaperclip3D(1.1);
                nbClip.position.set(-0.72, 0.024, -0.34);
                nbClip.rotation.y = 0.34;
                topSheetGroup.add(nbClip);

                const bigBottomClip = createSlimPaperclip3D(2.35);
                bigBottomClip.position.set(0.58, 0.024, sheetH * 0.44);
                bigBottomClip.rotation.y = -0.36;
                topSheetGroup.add(bigBottomClip);
              } else if (idx === 2) {
                // Folder 03 (Digital / Social): Giant Top-Left Paperclip + Right-Edge Black Binder Clip
                const giantTopClip = createSlimPaperclip3D(2.15);
                giantTopClip.position.set(-0.68, 0.024, -sheetH * 0.42);
                giantTopClip.rotation.y = 0.04;
                topSheetGroup.add(giantTopClip);

                const rightBinder = createMiniBinderClip3D(false);
                rightBinder.position.set(sheetW * 0.48, 0.008, -0.18);
                rightBinder.rotation.y = -Math.PI / 2;
                topSheetGroup.add(rightBinder);
              } else {
                // Folder 04 (Print & Graphic): Silver Bulldog Clip Top-Left + Gingham Masking Tape Strips
                const silverClip = createMiniBinderClip3D(true);
                silverClip.position.set(-0.56, 0.008, -sheetH * 0.48);
                topSheetGroup.add(silverClip);

                const tapeTop = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.11), ginghamTapeMat);
                tapeTop.rotation.x = -Math.PI / 2;
                tapeTop.rotation.z = -0.08;
                tapeTop.position.set(0.24, 0.026, -0.96);
                topSheetGroup.add(tapeTop);

                const tapeBot = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.10), ginghamTapeMat);
                tapeBot.rotation.x = -Math.PI / 2;
                tapeBot.rotation.z = 0.06;
                tapeBot.position.set(-0.74, 0.026, 0.68);
                topSheetGroup.add(tapeBot);
              }

              // Invisible Hitbox
              const hitMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(sheetW * 1.08, sheetH * 1.14),
                new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
              );
              hitMesh.rotation.x = -Math.PI / 2;
              hitMesh.position.set(0, 0.075, -0.06);
              hitMesh.userData.folderIdx = idx;
              liftGroup.add(hitMesh);
              archiveFolderHitMeshes.push(hitMesh);

              archiveFolderEntries.push({
                data: d,
                root,
                liftGroup,
                lidPivot,
                shadowPlane,
                shadowMat,
                basePosition: root.position.clone(),
                baseScale: root.scale.clone()
              });
            });
          }
          buildArchiveDossiers();

          // Paint has its own full-size, layered portfolio inside the studio drawer.
          function buildPaintFolder() {
            const root = new THREE.Group();
            root.position.set(0, 1.148, -0.23);
            root.visible = false;
            drawerGroup.add(root);
            const W = 7.45, D = 3.55;
            const cover = new THREE.MeshStandardMaterial({color: "#593b32", roughness: .76});
            const spine = new THREE.MeshStandardMaterial({color: "#33231f", roughness: .8});
            const paper = new THREE.MeshStandardMaterial({color: "#d6c8ae", roughness: .94});
            const brass = new THREE.MeshStandardMaterial({color: "#b69158", roughness: .45, metalness: .52});
            function slab(parent, w, h, d, material, x, y, z) {
              const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
              mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true;
              parent.add(mesh); return mesh;
            }
            const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W + .65, D + .65),
              new THREE.MeshBasicMaterial({map: dossierShadowTex, transparent: true, opacity: .65, depthWrite: false}));
            shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.025; root.add(shadow);
            slab(root, W, .09, D, cover, 0, .025, 0);
            // Offset paper signatures give the folder a substantial, bound edge.
            for (let i = 0; i < 14; i++) {
              slab(root, W - .29, .018, D - .25, paper,
                .035 + Math.sin(i * 1.7) * .012, .083 + i * .023, Math.cos(i * 1.3) * .012);
            }
            slab(root, .22, .43, D - .05, spine, -W / 2 + .12, .22, 0);
            const lid = new THREE.Group();
            lid.position.set(-W / 2, .435, 0); root.add(lid);
            slab(lid, W, .10, D, cover, W / 2, 0, 0);
            const coverArt = makeCanvasTex(1024, 734, (ctx, w, h) => {
              const wash = ctx.createLinearGradient(0, 0, w, h);
              wash.addColorStop(0, "#704c40"); wash.addColorStop(1, "#4b3029");
              ctx.fillStyle = wash; ctx.fillRect(0, 0, w, h);
              ctx.strokeStyle = "#b18e64"; ctx.lineWidth = 2;
              ctx.strokeRect(36, 35, w - 72, h - 70);
              ctx.strokeStyle = "#a3805a"; ctx.lineWidth = 1;
              ctx.strokeRect(45, 44, w - 90, h - 88);
              ctx.fillStyle = "#d6bc90"; ctx.textAlign = "left";
              ctx.font = "500 22px 'Courier New', monospace";
              ctx.fillText("ATELIER ARCHIVE / 04", 85, 112);
              ctx.fillText("COLLECTION  /  PAINT", 85, h - 87);
              ctx.font = "400 120px Georgia, serif";
              ctx.fillText("PAINT", 76, h * .53);
              ctx.fillStyle = "#e1cba3"; ctx.font = "italic 46px Georgia, serif";
              ctx.fillText("Portfolio", 85, h * .66);
              ctx.strokeStyle = "#bb986d"; ctx.beginPath();
              ctx.moveTo(w * .72, 122); ctx.lineTo(w * .72, h - 117); ctx.stroke();
              ctx.font = "500 18px 'Courier New', monospace";
              ctx.fillText("01 / DIGITAL", w * .75, h * .47);
              ctx.fillText("02 / HAND", w * .75, h * .54);
            });
            const face = new THREE.Mesh(new THREE.PlaneGeometry(W - .015, D - .015),
              new THREE.MeshStandardMaterial({map: coverArt, roughness: .83}));
            face.rotation.x = -Math.PI / 2; face.position.set(W / 2, .052, 0); lid.add(face);
            [-1.15, 1.15].forEach(z => {
              const clasp = new THREE.Mesh(new THREE.BoxGeometry(.13, .025, .30), brass);
              clasp.position.set(.12, .055, z); lid.add(clasp);
            });
            const hit = new THREE.Mesh(new THREE.PlaneGeometry(W + .10, D + .10),
              new THREE.MeshBasicMaterial({transparent: true, opacity: 0, depthWrite: false}));
            hit.rotation.x = -Math.PI / 2; hit.position.y = .50; root.add(hit);
            return {root, lid, hit, opening: false};
          }
          paintFolder = buildPaintFolder();
          paintOpenButton = document.getElementById("paint-folder-open");
          function openPaintFolder() {
            if (activeIdx !== 4 || viewState !== "archive" || drawerSlide < .85 || paintFolder.opening) return;
            paintFolder.opening = true;
            window.dispatchEvent(new Event("paint-archive:open"));
          }
          window.addEventListener("paint-archive:close", () => { paintFolder.opening = false; });
          paintOpenButton.addEventListener("click", openPaintFolder);
          function pickPaintFolder(e) {
            if (activeIdx !== 4 || viewState !== "archive" || drawerSlide < .85) return false;
            const rect = canvas.getBoundingClientRect();
            pointerNdc.x = (e.clientX - rect.left) / rect.width * 2 - 1;
            pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointerNdc, camera);
            return raycaster.intersectObject(paintFolder.hit, false).length > 0;
          }
          canvas.addEventListener("pointermove", e => {
            if (activeIdx === 4 && viewState === "archive")
              canvas.style.cursor = pickPaintFolder(e) ? "pointer" : "default";
          }, {passive: true});
          canvas.addEventListener("click", e => { if (pickPaintFolder(e)) openPaintFolder(); });
          // Photography is a physical 35 mm reel, seated in the existing drawer.
          function buildPhotographyReel() {
            const root = new THREE.Group(), wheel = new THREE.Group();
            root.position.set(0, 1.105, -0.20);
            root.visible = false;
            root.add(wheel); drawerGroup.add(root);
            const steel = new THREE.MeshStandardMaterial({
              color: 0x969696, metalness: .88, roughness: .28
            });
            const edge = new THREE.MeshStandardMaterial({
              color: 0xc8c8c8, metalness: .9, roughness: .24
            });
            const dark = new THREE.MeshStandardMaterial({
              color: 0x222222, metalness: .35, roughness: .52
            });
            const film = new THREE.MeshStandardMaterial({
              color: 0x151515, metalness: .18, roughness: .46
            });
            function mesh(geo, mat, x, y, z) {
              const m = new THREE.Mesh(geo, mat);
              m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
              wheel.add(m); return m;
            }
            function ring(radius, tube, y, mat) {
              const m = mesh(new THREE.TorusGeometry(radius, tube, 8, 80), mat, 0, y, 0);
              m.rotation.x = Math.PI / 2;
            }
            // Six machined oval openings in each pressed-steel flange.
            const plate = new THREE.Shape();
            plate.absarc(0, 0, 1.90, 0, Math.PI * 2, false);
            const hubHole = new THREE.Path();
            hubHole.absarc(0, 0, .22, 0, Math.PI * 2, true);
            plate.holes.push(hubHole);
            for (let i = 0; i < 6; i++) {
              const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
              const pt = (u, v) => [1.18*c + u*c - v*s, 1.18*s + u*s + v*c];
              const hole = new THREE.Path();
              hole.moveTo(...pt(.43, 0));
              hole.bezierCurveTo(...pt(.43, -.33), ...pt(.24, -.55), ...pt(0, -.55));
              hole.bezierCurveTo(...pt(-.25, -.55), ...pt(-.43, -.32), ...pt(-.43, 0));
              hole.bezierCurveTo(...pt(-.43, .32), ...pt(-.25, .55), ...pt(0, .55));
              hole.bezierCurveTo(...pt(.24, .55), ...pt(.43, .33), ...pt(.43, 0));
              plate.holes.push(hole);
            }
            const flange = new THREE.ExtrudeGeometry(plate, {
              depth: .035, bevelEnabled: true, bevelThickness: .018,
              bevelSize: .018, bevelSegments: 2, curveSegments: 48
            });
            flange.rotateX(-Math.PI / 2);
            mesh(flange, steel, 0, .015, 0);
            mesh(flange, steel, 0, .30, 0);
            mesh(new THREE.CylinderGeometry(1.60, 1.60, .23, 80), film, 0, .18, 0);
            mesh(new THREE.CylinderGeometry(.37, .37, .33, 40), dark, 0, .18, 0);
            mesh(new THREE.CylinderGeometry(.24, .24, .035, 32), edge, 0, .355, 0);
            mesh(new THREE.CylinderGeometry(.105, .105, .04, 24), film, 0, .376, 0);
            ring(1.88, .026, .343, edge);
            ring(1.77, .012, .344, dark);
            ring(.43, .021, .34, edge);
            for (let i = 0; i < 6; i++) {
              const a = (i + .5) * Math.PI / 3;
              const x = Math.cos(a), z = Math.sin(a);
              mesh(new THREE.CylinderGeometry(.060, .060, .018, 12), edge, .59*x, .35, .59*z);
              const rib = mesh(new THREE.BoxGeometry(.46, .018, .045), edge, 1.22*x, .347, 1.22*z);
              rib.rotation.y = -a;
            }
            // Rolled edges suggest wound celluloid between the flanges.
            for (let i = 0; i < 4; i++) ring(1.603, .008, .09 + i * .055, dark);
            const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.65, 4.65),
              new THREE.MeshBasicMaterial({map: dossierShadowTex, transparent: true, opacity: .6, depthWrite: false}));
            shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.015; root.add(shadow);
            const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.96, 1.96, .48, 48),
              new THREE.MeshBasicMaterial({transparent: true, opacity: 0, depthWrite: false}));
            hit.position.y = .20; root.add(hit);
            return {root, wheel, hit, opening: false};
          }
          photoReel = buildPhotographyReel();
          photoOpenButton = document.getElementById("photography-reel-open");
          function openPhotographyReel() {
            if (activeIdx !== 3 || viewState !== "archive" || drawerSlide < .85 || photoReel.opening) return;
            photoReel.opening = true;
            setTimeout(() => {
              if (activeIdx === 3 && viewState === "archive" && photoReel.opening)
                window.dispatchEvent(new Event("photography-archive:open"));
            }, 420);
          }
          function pickPhotographyReel(e) {
            if (activeIdx !== 3 || viewState !== "archive" || drawerSlide < .85) return false;
            const r = canvas.getBoundingClientRect();
            pointerNdc.x = (e.clientX - r.left) / r.width * 2 - 1;
            pointerNdc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
            raycaster.setFromCamera(pointerNdc, camera);
            return raycaster.intersectObject(photoReel.hit, false).length > 0;
          }
          photoReel.pick = pickPhotographyReel;
          photoOpenButton.addEventListener("click", openPhotographyReel);
          window.addEventListener("photography-archive:close", () => { photoReel.opening = false; });
          canvas.addEventListener("click", e => { if (pickPhotographyReel(e)) openPhotographyReel(); });


          // Local reflections reproduce the two warm light sources on the reference brass and steel.
          const reflections = makeCanvasTex(512, 256, (ctx, w, h) => {
            ctx.fillStyle = "#160e09";
            ctx.fillRect(0, 0, w, h);
            for (const [x, y, rx, ry, color] of [
              [w * 0.37, h * 0.19, w * 0.15, h * 0.20, "#e5a65e"],
              [w * 0.76, h * 0.29, w * 0.17, h * 0.10, "#9c6e3e"]
            ]) {
              ctx.save();
              ctx.translate(x, y);
              ctx.scale(rx, ry);
              const glow = ctx.createRadialGradient(0, 0, 0.15, 0, 0, 1);
              glow.addColorStop(0, color);
              glow.addColorStop(1, "rgba(22, 14, 9, 0)");
              ctx.fillStyle = glow;
              ctx.fillRect(-1, -1, 2, 2);
              ctx.restore();
            }
          });
          reflections.mapping = THREE.EquirectangularReflectionMapping;
          const metalMaterials = new Set();
          archiveRoot.traverse((object) => {
            if (object.isMesh && object.material.metalness > 0.4) metalMaterials.add(object.material);
          });
          metalMaterials.forEach((material) => { material.envMap = reflections; });

          // Keep the studio's shadow configuration stable as the archive fill brightens.
          const archiveSpot = new THREE.SpotLight(0xffbd75, 0.0, 36, Math.PI / 2.85, 0.78, 1.05);
          archiveSpot.position.set(6.2, 11.4, -4.4);
          archiveSpot.target.position.set(-0.2, 0.6, 0.35);
          archiveRoot.add(archiveSpot, archiveSpot.target);

          return { tray: drawerGroup, light: archiveSpot };
        }
        drawerAssembly = buildPhysicalArchiveDrawer(archiveImages);
        { const ART=["assets/embedded/e-3bf57b1f50.jpg", "assets/embedded/e-2a01fa8e9d.jpg", "assets/embedded/e-56d28a384d.jpg", "assets/embedded/e-e8b0322d90.jpg", "assets/embedded/e-889da9e08e.jpg", "assets/embedded/e-510f567d98.jpg", "assets/embedded/e-d9e78e0558.jpg"], U3=[{"name": "Keymode", "kind": "Mobile bookstore app", "bg": "#1d3b34", "fg": "#f4efe2", "ac": "#d9a441"}, {"name": "receD", "kind": "Recipe web app", "bg": "#140c08", "fg": "#f6ead9", "ac": "#f8c38a"}, {"name": "iWallet", "kind": "Banking website and app", "bg": "#08227a", "fg": "#ffffff", "ac": "#35bdf5"}, {"name": "Axis", "kind": "Productivity dashboard", "bg": "#fff0b8", "fg": "#1d1d1d", "ac": "#5d5a57"}, {"name": "Moodly", "kind": "Music website", "bg": "#0c0c10", "fg": "#e4e2dc", "ac": "#4a3bff"}, {"name": "Maply", "kind": "Workout map app", "bg": "#3b2158", "fg": "#ffffff", "ac": "#ff0aa8"}, {"name": "Arcade", "kind": "Four small games", "bg": "#a8322f", "fg": "#fff4e0", "ac": "#ffd23f"}], g=new THREE.Group(), hits=[], boxes=[]; let hover=-1, opening=-1; drawerAssembly.tray.add(g);
          const slots=[[-3.78,.25,2.3,4.6],[-1.26,-.95],[1.26,-.95],[3.78,-.95],[-1.26,1.45],[1.26,1.45],[3.78,1.45]];
          const noise=makeCanvasTex(256,256,(c,W,H)=>{c.fillStyle="#808080";c.fillRect(0,0,W,H);for(let y=0;y<H;y+=2){c.fillStyle=`rgba(${y%4?255:0},${y%4?255:0},${y%4?255:0},.22)`;c.fillRect(0,y,W,1);}for(let x=0;x<W;x+=2){c.fillStyle=`rgba(${x%4?255:0},${x%4?255:0},${x%4?255:0},.18)`;c.fillRect(x,0,1,H);}for(let n=0;n<5000;n++){c.fillStyle=n%2?"rgba(255,255,255,.35)":"rgba(0,0,0,.35)";c.fillRect(Math.random()*W,Math.random()*H,1,2);}},false);
          noise.wrapS=noise.wrapT=THREE.RepeatWrapping; noise.repeat.set(2.5,2.5);
          const cloth=c=>new THREE.MeshStandardMaterial({color:c,roughness:.94,metalness:0,bumpMap:noise,bumpScale:.012});
          const brass=new THREE.MeshStandardMaterial({color:"#8d6b37",roughness:.62,metalness:.6});
          const slab=(w,h,d,m)=>{const r=.07,b=.025,x=w/2-b,y=d/2-b,sh=new THREE.Shape();sh.moveTo(-x+r,-y);sh.lineTo(x-r,-y);sh.quadraticCurveTo(x,-y,x,-y+r);sh.lineTo(x,y-r);sh.quadraticCurveTo(x,y,x-r,y);sh.lineTo(-x+r,y);sh.quadraticCurveTo(-x,y,-x,y-r);sh.lineTo(-x,-y+r);sh.quadraticCurveTo(-x,-y,-x+r,-y);
            const geo=new THREE.ExtrudeGeometry(sh,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:6});geo.rotateX(-Math.PI/2);geo.translate(0,b-h/2,0);const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;return o;};
          const flat=(w,d,map,extra)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map,color:"#c4bcae",toneMapped:false,fog:false}));o.rotation.x=-Math.PI/2;return o;};
          const CL=["#18271f","#2b1a12","#131d33","#4a3e29","#141318","#2a1a2d","#40180f"];
          const boxSlots=[[-3.78,-.17,2.3,4.28],[-1.26,-1.27],[1.26,-1.27],[3.78,-1.27],[-1.26,.93],[1.26,.93],[3.78,.93]];
          const uxFrameMat=new THREE.MeshStandardMaterial({color:"#1a1412",roughness:.36,metalness:.22,envMapIntensity:1.1});
          const uxGlassMat=new THREE.MeshStandardMaterial({color:"#dce8f8",roughness:.10,metalness:.14,transparent:true,opacity:.22,envMapIntensity:1.8,depthWrite:false});
          const uxGlowMatBase=new THREE.MeshBasicMaterial({color:0xf5c97a,transparent:true,opacity:0,depthWrite:false});
          U3.forEach((p,i)=>{const [x,z,w=2.3,d=2.06]=boxSlots[i], tall=d>3;
            const shadowPad=new THREE.Mesh(new THREE.PlaneGeometry(w+.38,d+.38),new THREE.MeshBasicMaterial({color:0x050302,transparent:true,opacity:.52,depthWrite:false}));
            shadowPad.rotation.x=-Math.PI/2; shadowPad.position.set(x,1.132,z);
            const traySeat=slab(w-.08,.06,d-.08,uxFrameMat); traySeat.position.set(x,1.160,z);

            const frameGroup=new THREE.Group(); frameGroup.position.set(x,1.245,z); frameGroup.userData={baseY:1.245,baseZ:z};
            const backBoard=slab(w,.12,d,uxFrameMat); backBoard.userData.i=i; frameGroup.add(backBoard);

            const rimH=.19, rimT=.07;
            [[0,d/2-rimT/2,w,rimT],[0,-d/2+rimT/2,w,rimT],[-w/2+rimT/2,0,rimT,d],[w/2-rimT/2,0,rimT,d]].forEach(([rx,rz,rw,rd])=>{
              const bar=new THREE.Mesh(new THREE.BoxGeometry(rw,rimH,rd),brass);
              bar.position.set(rx,.05,rz); bar.castShadow=true; frameGroup.add(bar);
            });

            const glowMat=uxGlowMatBase.clone();
            const glowRing=new THREE.Mesh(new THREE.PlaneGeometry(w+.22,d+.22),glowMat);
            glowRing.rotation.x=-Math.PI/2; glowRing.position.y=-.06; frameGroup.add(glowRing);
            frameGroup.userData.glowMat=glowMat;

            const pw=w-.34, ph=tall?2.72:1.22, pc=makeCanvasTex(512,Math.round(512*ph/pw),()=>{});
            const paint=img=>{const c=pc.image.getContext("2d"),W=pc.image.width,H=pc.image.height;c.fillStyle="#f2ece0";c.fillRect(0,0,W,H);const q=14,aw=W-2*q,ah=H-2*q;c.fillStyle="#181310";c.fillRect(q,q,aw,ah);if(img){c.save();c.beginPath();c.rect(q,q,aw,ah);c.clip();const k=Math.max(aw/img.width,ah/img.height);c.drawImage(img,q+(aw-img.width*k)/2,q,img.width*k,img.height*k);c.restore();}pc.needsUpdate=true;};
            paint(null); if(ART[i]){const im=new Image();im.onload=()=>paint(im);im.src=ART[i];}
            const print=flat(pw,ph,pc,{emissive:0xffffff,emissiveMap:pc,emissiveIntensity:.10}); print.position.set(0,.085,-d/2+.16+ph/2); frameGroup.add(print);

            const lw=Math.min(w-.38,1.92), lz=d/2-.34, card=makeCanvasTex(512,Math.round(512*.42/lw),(c,W,H)=>{c.fillStyle="#191412";c.fillRect(0,0,W,H);c.strokeStyle="#c89b54";c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);c.fillStyle="#f4e7cf";c.textAlign="center";c.textBaseline="middle";c.font="700 66px Georgia";c.fillText(p.name,W/2,H*.40,W-34);c.fillStyle="#d6ae68";c.font="600 22px 'Courier New'";c.fillText(p.kind.toUpperCase(),W/2,H*.78,W-34);});
            const label=flat(lw,.42,card); label.position.set(0,.09,lz); frameGroup.add(label);

            const glass=new THREE.Mesh(new THREE.PlaneGeometry(w-.16,d-.16),uxGlassMat);
            glass.rotation.x=-Math.PI/2; glass.position.y=.148; frameGroup.add(glass);

            g.add(shadowPad,traySeat,frameGroup); hits.push(backBoard); boxes.push(frameGroup); });

          const pick=e=>{ if(activeIdx!==1||viewState!=="archive"||drawerSlide<.85) return -1; const b=canvas.getBoundingClientRect(); pointerNdc.x=(e.clientX-b.left)/b.width*2-1; pointerNdc.y=1-(e.clientY-b.top)/b.height*2; raycaster.setFromCamera(pointerNdc,camera); const h=raycaster.intersectObjects(hits,false); return h.length?h[0].object.userData.i:-1; };
          canvas.addEventListener("pointermove",e=>{ if(activeIdx!==1||viewState!=="archive") return; hover=pick(e); canvas.style.cursor=hover<0?"default":"pointer"; });
          canvas.addEventListener("click",e=>{ const i=pick(e); if(i<0||opening>=0) return; opening=i; setTimeout(()=>window.openUxExhibit(i),360); });
          window.resetUxBoxes=()=>{opening=-1;hover=-1};
          uxDrawerStep=()=>{ const ux=activeIdx===1, paint=activeIdx===4, photo=activeIdx===3; g.visible=ux; paintFolder.root.visible=paint; photoReel.root.visible=photo; archiveFolderEntries.forEach(f=>{f.root.visible=!ux&&!paint&&!photo; f.shadowPlane.visible=!ux&&!paint&&!photo;}); if(ux){ boxes.forEach((b,i)=>{ const isOp=i===opening, isHv=i===hover&&opening<0; const tY=b.userData.baseY+(isOp?.95:isHv?.20:0); const tRx=isOp?-.24:isHv?-.07:0; const tSc=isOp?1.10:isHv?1.04:1.0; b.position.y+=(tY-b.position.y)*.16; b.rotation.x+=(tRx-b.rotation.x)*.16; b.scale.x+=(tSc-b.scale.x)*.16; b.scale.z+=(tSc-b.scale.z)*.16; if(b.userData.glowMat){ const tOp=isOp?.42:isHv?.24:0; b.userData.glowMat.opacity+=(tOp-b.userData.glowMat.opacity)*.16; } }); } };
          uxDrawerStep();
        }

        /* ------------------------------------------------------------------------
           6. HIGH-DETAIL 2D ARTWORK TEXTURES FOR THE 6 DISCIPLINES
           ------------------------------------------------------------------------ */
        function makeGraphicDesignTex() {
          return makeCanvasTex(1024, 768, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8d7bc", "#d2ba95", 101);

            ctx.fillStyle = "#c8b090";
            ctx.fillRect(528, 22, 464, 710);

            const redGrad = ctx.createRadialGradient(745, 200, 12, 755, 205, 135);
            redGrad.addColorStop(0, "#9b3326");
            redGrad.addColorStop(1, "#722218");
            ctx.fillStyle = redGrad;
            ctx.beginPath(); ctx.arc(756, 204, 124, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "#b57452";
            ctx.globalAlpha = 0.42;
            ctx.beginPath(); ctx.arc(872, 168, 72, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1;

            ctx.fillStyle = "#5c1f17";
            ctx.fillRect(610, 368, 344, 304);

            const olGrad = ctx.createRadialGradient(690, 520, 20, 690, 520, 140);
            olGrad.addColorStop(0, "rgba(68, 78, 62, 0.92)");
            olGrad.addColorStop(1, "rgba(38, 44, 36, 0.85)");
            ctx.fillStyle = olGrad;
            ctx.beginPath(); ctx.arc(680, 528, 128, 0, Math.PI * 2); ctx.fill();

            ctx.strokeStyle = "rgba(238, 224, 198, 0.22)";
            ctx.lineWidth = 2;
            ctx.strokeRect(552, 46, 412, 650);

            ctx.fillStyle = "#79241b";
            ctx.font = "700 296px 'Playfair Display', Georgia, serif";
            ctx.fillText("Aa", 42, 294);

            ctx.fillStyle = "#36281e";
            ctx.font = "500 25px 'Playfair Display', Georgia, serif";
            ctx.fillText("A B C D E F G H I J K L M N", 58, 372);
            ctx.fillText("O P Q R S T U V W X Y Z", 58, 414);
            ctx.font = "400 23px 'IBM Plex Mono', monospace";
            ctx.fillText("0 1 2 3 4 5 6 7 8 9  ·  & § †", 58, 456);

            ctx.strokeStyle = "rgba(54, 40, 30, 0.35)";
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(58, 480); ctx.lineTo(486, 480); ctx.stroke();

            ctx.fillStyle = "rgba(54, 40, 30, 0.56)";
            ctx.font = "400 17px 'IBM Plex Mono', monospace";
            ctx.fillText("SERIF PROPORTION · SWISS GRID", 58, 512);
          });
        }

        function makeGraphicPortraitClipTex() {
          return makeCanvasTex(360, 460, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#dcd2c0", "#bfb09a", 113);
            const rnd = mulberry32(119);

            const bg = ctx.createRadialGradient(w * 0.55, h * 0.42, 16, w * 0.5, h * 0.48, 195);
            bg.addColorStop(0, "#d2c9ba");
            bg.addColorStop(0.55, "#787065");
            bg.addColorStop(1, "#2a2521");
            ctx.fillStyle = bg;
            ctx.fillRect(18, 18, w - 36, h - 36);

            ctx.fillStyle = "#3a342f";
            ctx.beginPath();
            ctx.moveTo(42, 438);
            ctx.quadraticCurveTo(96, 336, 178, 332);
            ctx.quadraticCurveTo(264, 336, 322, 438);
            ctx.fill();

            ctx.fillStyle = "#b5ac9d";
            ctx.fillRect(148, 258, 66, 86);

            ctx.fillStyle = "#cac2b4";
            ctx.beginPath();
            ctx.moveTo(116, 152);
            ctx.quadraticCurveTo(118, 92, 186, 94);
            ctx.quadraticCurveTo(246, 98, 248, 168);
            ctx.quadraticCurveTo(246, 244, 192, 274);
            ctx.quadraticCurveTo(132, 272, 116, 204);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#322d28";
            for (let i = 0; i < 16; i++) {
              const a = -Math.PI * 1.04 + (i / 15) * Math.PI * 1.4;
              ctx.beginPath();
              ctx.arc(178 + Math.cos(a) * 68, 148 + Math.sin(a) * 64, 18 + (i % 3) * 6, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.strokeStyle = "#25211e";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(138, 168); ctx.quadraticCurveTo(156, 160, 174, 168);
            ctx.moveTo(192, 168); ctx.quadraticCurveTo(212, 160, 232, 170);
            ctx.stroke();

            ctx.fillStyle = "#26211d";
            ctx.beginPath(); ctx.ellipse(158, 178, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(210, 178, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();

            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(182, 168); ctx.lineTo(176, 214); ctx.lineTo(192, 218); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(164, 238); ctx.quadraticCurveTo(184, 245, 204, 238); ctx.stroke();

            ctx.strokeStyle = "rgba(24, 20, 16, 0.22)";
            ctx.lineWidth = 1.1;
            for (let y = 24; y < h - 24; y += 5) {
              ctx.beginPath();
              ctx.moveTo(22, y);
              ctx.lineTo(w - 22, y + (rnd() - 0.5) * 3);
              ctx.stroke();
            }
          });
        }

        function makeUiWireframeTex() {
          return makeCanvasTex(1024, 768, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8d8bd", "#d2ba96", 202);
            const rnd = mulberry32(209);

            function sketchLine(x1, y1, x2, y2, lw = 2.2) {
              ctx.lineWidth = lw;
              ctx.beginPath();
              ctx.moveTo(x1 + (rnd() - 0.5) * 2, y1 + (rnd() - 0.5) * 2);
              ctx.quadraticCurveTo(
                (x1 + x2) * 0.5 + (rnd() - 0.5) * 3,
                (y1 + y2) * 0.5 + (rnd() - 0.5) * 3,
                x2 + (rnd() - 0.5) * 2,
                y2 + (rnd() - 0.5) * 2
              );
              ctx.stroke();
            }
            function sketchRect(x, y, rw, rh, lw = 2.2) {
              sketchLine(x, y, x + rw, y, lw);
              sketchLine(x + rw, y, x + rw, y + rh, lw);
              sketchLine(x + rw, y + rh, x, y + rh, lw);
              sketchLine(x, y + rh, x, y, lw);
            }

            ctx.fillStyle = "rgba(60, 46, 34, 0.14)";
            for (let gx = 46; gx < w - 46; gx += 30) {
              for (let gy = 46; gy < h - 46; gy += 30) ctx.fillRect(gx, gy, 2, 2);
            }

            ctx.strokeStyle = "#2d241d";
            ctx.fillStyle = "#2d241d";

            sketchLine(110, 68, 595, 68, 1.8);
            [170, 320, 480].forEach((nx) => {
              ctx.beginPath(); ctx.arc(nx, 68, 5, 0, Math.PI * 2); ctx.fill();
            });
            ctx.font = "600 48px 'Caveat', cursive";
            ctx.fillText("User Flow →", 622, 80);

            for (let i = 0; i < 3; i++) {
              const mx = 112 + i * 280;
              const my = 118;
              const mw = 224, mh = 464;

              ctx.lineWidth = 3;
              ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 24); ctx.stroke();
              ctx.lineWidth = 1.4;
              ctx.beginPath(); ctx.roundRect(mx + 2, my + 2, mw - 4, mh - 4, 22); ctx.stroke();

              sketchLine(mx + 78, my + 22, mx + 146, my + 22, 2.4);
              sketchLine(mx + 18, my + 44, mx + mw - 18, my + 44, 1.3);

              sketchRect(mx + 20, my + 60, mw - 40, 108, 1.8);
              if (i === 0) {
                sketchLine(mx + 20, my + 60, mx + mw - 20, my + 168, 1.3);
                sketchLine(mx + mw - 20, my + 60, mx + 20, my + 168, 1.3);
                sketchRect(mx + 20, my + 186, mw - 40, 56, 1.6);
                for (let l = 0; l < 4; l++) {
                  sketchLine(mx + 22, my + 268 + l * 32, mx + mw - 28 - (l % 2) * 42, my + 268 + l * 32, 2);
                }
                sketchRect(mx + 20, my + 394, 96, 32, 2);
              } else if (i === 1) {
                sketchLine(mx + 34, my + 96, mx + 150, my + 96, 2.4);
                sketchLine(mx + 34, my + 124, mx + 122, my + 124, 1.6);
                for (let r = 0; r < 5; r++) {
                  const ry = my + 186 + r * 48;
                  sketchRect(mx + 20, ry, mw - 40, 36, 1.6);
                  ctx.beginPath(); ctx.arc(mx + 40, ry + 18, 9, 0, Math.PI * 2); ctx.stroke();
                  sketchLine(mx + 60, ry + 14, mx + 168, ry + 14, 1.6);
                  sketchLine(mx + 60, ry + 24, mx + 132, ry + 24, 1.2);
                }
              } else {
                sketchLine(mx + 34, my + 114, mx + 184, my + 114, 1.8);
                for (let gx = 0; gx < 2; gx++) {
                  for (let gy = 0; gy < 2; gy++) {
                    const cx = mx + 20 + gx * 98;
                    const cy = my + 188 + gy * 108;
                    sketchRect(cx, cy, 86, 92, 1.7);
                    sketchLine(cx + 10, cy + 72, cx + 68, cy + 72, 1.4);
                  }
                }
              }

              sketchLine(mx + 18, my + mh - 36, mx + mw - 18, my + mh - 36, 1.4);
              for (let t = 0; t < 4; t++) {
                ctx.beginPath(); ctx.arc(mx + 44 + t * 45, my + mh - 18, 6, 0, Math.PI * 2); ctx.stroke();
              }

              if (i < 2) {
                sketchLine(mx + mw + 8, my + 236, mx + mw + 48, my + 236, 2.2);
                sketchLine(mx + mw + 36, my + 225, mx + mw + 48, my + 236, 2.2);
                sketchLine(mx + mw + 36, my + 247, mx + mw + 48, my + 236, 2.2);
              }
            }
          });
        }

        function makeDarkUiCardTex() {
          return makeCanvasTex(320, 560, (ctx, w, h) => {
            ctx.fillStyle = "#e2d6c0";
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = "#191716";
            ctx.beginPath(); ctx.roundRect(18, 18, w - 36, h - 216, 12); ctx.fill();

            ctx.fillStyle = "#d9c8ae";
            ctx.font = "500 22px 'IBM Plex Mono', monospace";
            ctx.fillText("UI", 36, 58);
            ctx.beginPath(); ctx.arc(w - 46, 50, 7, 0, Math.PI * 2); ctx.strokeStyle = "#8a7f74"; ctx.lineWidth = 2; ctx.stroke();

            const mg = ctx.createLinearGradient(0, 82, 0, 306);
            mg.addColorStop(0, "#46403a");
            mg.addColorStop(0.55, "#23201e");
            mg.addColorStop(1, "#12100f");
            ctx.fillStyle = mg;
            ctx.fillRect(32, 82, w - 64, 220);

            ctx.fillStyle = "#141211";
            ctx.beginPath();
            ctx.moveTo(32, 302); ctx.lineTo(108, 184); ctx.lineTo(168, 244); ctx.lineTo(226, 170); ctx.lineTo(w - 32, 302);
            ctx.fill();

            ctx.fillStyle = "#3a342e";
            ctx.fillRect(32, 368, 134, 14);
            ctx.fillStyle = "#7a7064";
            for (let i = 0; i < 4; i++) {
              ctx.fillRect(32, 400 + i * 24, w - 64 - (i % 2) * 48, 8);
            }
            ctx.fillStyle = "#8f3b2c";
            ctx.beginPath(); ctx.roundRect(32, 500, 92, 24, 6); ctx.fill();
          });
        }

        function makeUxBackingScrapTex() {
          return makeCanvasTex(300, 320, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#c6ac86", "#a88b64", 219);
            ctx.fillStyle = "#261d16";
            ctx.font = "700 84px 'IBM Plex Mono', monospace";
            ctx.fillText("UX", 32, 236);
            ctx.strokeStyle = "rgba(38, 29, 22, 0.42)";
            ctx.lineWidth = 3;
            ctx.strokeRect(24, 28, w - 48, 110);
          });
        }

        function makeStickyNoteTex() {
          return makeCanvasTex(320, 340, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8cb82", "#d0ab58", 214);
            ctx.fillStyle = "#281e15";
            ctx.font = "600 40px 'Caveat', cursive";
            ctx.fillText("• Research ✓", 26, 88);
            ctx.fillText("• Wireframe ✓", 26, 148);
            ctx.fillText("• Prototype", 26, 208);
            ctx.fillText("• Test", 26, 268);
          });
        }

        function makeProductSketchTex() {
          return makeCanvasTex(1024, 768, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8d8bd", "#d1ba96", 303);

            const sh = ctx.createLinearGradient(150, 140, 415, 390);
            sh.addColorStop(0, "rgba(62, 52, 42, 0.16)");
            sh.addColorStop(0.45, "rgba(62, 52, 42, 0.04)");
            sh.addColorStop(1, "rgba(62, 52, 42, 0.2)");
            ctx.fillStyle = sh;
            ctx.beginPath(); ctx.roundRect(156, 168, 252, 198, 38); ctx.fill();

            ctx.strokeStyle = "rgba(86, 68, 52, 0.35)";
            ctx.lineWidth = 1.4;
            ctx.setLineDash([8, 6]);
            ctx.beginPath();
            ctx.moveTo(282, 108); ctx.lineTo(282, 668);
            ctx.moveTo(116, 186); ctx.lineTo(448, 186);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.strokeStyle = "#241d17";
            ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.ellipse(282, 186, 126, 46, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.lineWidth = 2.0;
            ctx.beginPath(); ctx.ellipse(282, 184, 100, 32, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(282, 180, 62, 18, 0, 0, Math.PI * 2); ctx.stroke();

            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(156, 186); ctx.lineTo(156, 336);
            ctx.quadraticCurveTo(156, 386, 282, 386);
            ctx.quadraticCurveTo(408, 386, 408, 336);
            ctx.lineTo(408, 186);
            ctx.stroke();

            ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.ellipse(282, 224, 126, 40, 0, 0, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(282, 332, 124, 42, 0, 0.1, Math.PI - 0.1); ctx.stroke();

            ctx.strokeStyle = "rgba(38, 30, 24, 0.38)";
            ctx.lineWidth = 1.4;
            for (let i = 0; i < 8; i++) {
              const hx = 172 + i * 11;
              ctx.beginPath(); ctx.moveTo(hx, 238); ctx.lineTo(hx, 344); ctx.stroke();
            }

            ctx.strokeStyle = "#2a221c";
            ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(254, 488, 92, 30, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(254, 514, 92, 30, 0, 0, Math.PI); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(162, 488); ctx.lineTo(162, 622);
            ctx.ellipse(254, 622, 92, 30, 0, Math.PI, 0, true);
            ctx.lineTo(346, 488);
            ctx.stroke();

            ctx.strokeStyle = "rgba(122, 42, 30, 0.72)";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(116, 186); ctx.lineTo(116, 376);
            ctx.moveTo(104, 186); ctx.lineTo(128, 186);
            ctx.moveTo(104, 376); ctx.lineTo(128, 376);
            ctx.stroke();

            ctx.fillStyle = "#2b2119";
            ctx.font = "700 46px 'Caveat', cursive";
            ctx.fillText("Product Concept", 514, 124);
            ctx.beginPath(); ctx.moveTo(514, 134); ctx.lineTo(756, 134); ctx.strokeStyle = "#2b2119"; ctx.lineWidth = 1.6; ctx.stroke();
            ctx.font = "500 34px 'Caveat', cursive";
            ctx.fillText("• Matte stoneware", 516, 184);
            ctx.fillText("• Recessed lid lip", 516, 228);
            ctx.fillText("• Ø 84mm ergonomic", 516, 272);
            ctx.fillText("• Raw clay base", 516, 316);
          });
        }

        function makeProductProtoPhotoTex() {
          return makeCanvasTex(440, 440, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#eae0cc", "#d1bfa4", 315);
            const p = 22;
            const bg = ctx.createLinearGradient(0, p, 0, h - p);
            bg.addColorStop(0, "#9a8e7e");
            bg.addColorStop(0.62, "#685e52");
            bg.addColorStop(0.66, "#50483f");
            bg.addColorStop(1, "#2d2722");
            ctx.fillStyle = bg;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            const sh = ctx.createRadialGradient(204, 332, 16, 210, 336, 124);
            sh.addColorStop(0, "rgba(18, 14, 10, 0.72)");
            sh.addColorStop(0.6, "rgba(18, 14, 10, 0.34)");
            sh.addColorStop(1, "rgba(18, 14, 10, 0)");
            ctx.fillStyle = sh;
            ctx.beginPath(); ctx.ellipse(212, 336, 126, 36, -0.05, 0, Math.PI * 2); ctx.fill();

            const bodyG = ctx.createLinearGradient(116, 150, 322, 190);
            bodyG.addColorStop(0, "#a89c8d");
            bodyG.addColorStop(0.24, "#f0e7d8");
            bodyG.addColorStop(0.55, "#d8ccb8");
            bodyG.addColorStop(0.84, "#7a6f62");
            bodyG.addColorStop(1, "#4c433a");
            ctx.fillStyle = bodyG;
            ctx.beginPath();
            ctx.moveTo(124, 178);
            ctx.quadraticCurveTo(124, 140, 220, 140);
            ctx.quadraticCurveTo(316, 140, 316, 178);
            ctx.lineTo(310, 296);
            ctx.quadraticCurveTo(306, 338, 220, 338);
            ctx.quadraticCurveTo(134, 338, 130, 296);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#e2d6c2";
            ctx.beginPath(); ctx.ellipse(220, 158, 80, 24, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#b5a895";
            ctx.beginPath(); ctx.ellipse(220, 156, 54, 15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#ebe1d0";
            ctx.beginPath(); ctx.ellipse(220, 150, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
          });
        }

        function makeContactSheetTex() {
          return makeCanvasTex(540, 760, (ctx, w, h) => {
            ctx.fillStyle = "#141312";
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = "#d8ccb8";
            for (let s = 0; s < 17; s++) {
              ctx.beginPath(); ctx.roundRect(14, 18 + s * 43, 15, 22, 3); ctx.fill();
              ctx.beginPath(); ctx.roundRect(w - 29, 18 + s * 43, 15, 22, 3); ctx.fill();
            }
            ctx.fillStyle = "rgba(218, 198, 164, 0.52)";
            ctx.font = "500 13px 'IBM Plex Mono', monospace";
            ["11A", "12A", "13A"].forEach((code, r) => {
              ctx.fillText(`HP5 400 · ${code}`, 54, 24 + r * 238);
            });

            for (let r = 0; r < 3; r++) {
              for (let c = 0; c < 2; c++) {
                const fx = 52 + c * 222;
                const fy = 32 + r * 238;
                const fw = 204, fh = 204;

                const fg = ctx.createLinearGradient(fx, fy, fx, fy + fh);
                fg.addColorStop(0, "#d4cfc5");
                fg.addColorStop(0.5, "#746f67");
                fg.addColorStop(1, "#1a1816");
                ctx.fillStyle = fg;
                ctx.fillRect(fx, fy, fw, fh);

                const shiftX = (c === 0 ? -6 : 6) + (r - 1) * 4;
                for (let d = 0; d < 3; d++) {
                  const inset = d * 24;
                  ctx.fillStyle = d === 0 ? "#141312" : (d === 1 ? "#2b2926" : "#4a4640");
                  ctx.fillRect(fx + inset, fy, 26 - d * 5, fh);
                  ctx.fillRect(fx + fw - inset - (26 - d * 5), fy, 26 - d * 5, fh);
                  ctx.beginPath();
                  ctx.arc(fx + fw * 0.5 + shiftX * d * 0.3, fy + 82 + d * 12, 76 - inset, Math.PI, 0);
                  ctx.lineTo(fx + fw - inset, fy);
                  ctx.lineTo(fx + inset, fy);
                  ctx.closePath();
                  ctx.fill();
                }

                ctx.fillStyle = "rgba(242, 238, 230, 0.5)";
                ctx.beginPath();
                ctx.moveTo(fx + 74, fy + fh);
                ctx.lineTo(fx + 94, fy + 114);
                ctx.lineTo(fx + 112, fy + 114);
                ctx.lineTo(fx + 138, fy + fh);
                ctx.fill();
              }
            }
          });
        }

        function makeAlleyPrintTex() {
          return makeCanvasTex(660, 780, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8e0d0", "#ccc0ac", 412);
            const p = 26;
            const sky = ctx.createLinearGradient(0, p, 0, h - p);
            sky.addColorStop(0, "#e2ddd2");
            sky.addColorStop(0.45, "#989288");
            sky.addColorStop(0.68, "#4c4842");
            sky.addColorStop(1, "#161412");
            ctx.fillStyle = sky;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            ctx.fillStyle = "#2d2a26";
            ctx.beginPath(); ctx.moveTo(p, p); ctx.lineTo(256, 206); ctx.lineTo(256, 548); ctx.lineTo(p, h - p); ctx.fill();
            ctx.fillStyle = "#47433e";
            ctx.beginPath(); ctx.moveTo(156, 122); ctx.lineTo(256, 206); ctx.lineTo(256, 548); ctx.lineTo(156, 636); ctx.fill();

            ctx.fillStyle = "#141210";
            for (let row = 0; row < 3; row++) {
              for (let col = 0; col < 3; col++) {
                ctx.fillRect(54 + col * 58, 160 + row * 126 + col * 36, 30 - col * 5, 64 - col * 10);
              }
            }

            ctx.fillStyle = "#1d1b18";
            ctx.beginPath(); ctx.moveTo(w - p, p); ctx.lineTo(392, 224); ctx.lineTo(392, 548); ctx.lineTo(w - p, h - p); ctx.fill();
            ctx.fillStyle = "#0e0d0c";
            for (let row = 0; row < 3; row++) {
              for (let col = 0; col < 2; col++) {
                ctx.fillRect(442 + col * 72, 230 + row * 112 - col * 24, 34, 62);
              }
            }

            ctx.fillStyle = "rgba(225, 220, 212, 0.24)";
            ctx.beginPath(); ctx.moveTo(260, 548); ctx.lineTo(388, 548); ctx.lineTo(486, h - p); ctx.lineTo(164, h - p); ctx.fill();

            ctx.strokeStyle = "#11100f";
            ctx.lineWidth = 8;
            ctx.beginPath(); ctx.moveTo(324, 616); ctx.lineTo(324, 216); ctx.stroke();

            const halo = ctx.createRadialGradient(324, 198, 8, 324, 198, 104);
            halo.addColorStop(0, "rgba(255, 250, 238, 0.94)");
            halo.addColorStop(0.32, "rgba(240, 232, 218, 0.34)");
            halo.addColorStop(1, "rgba(240, 232, 218, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath(); ctx.arc(324, 198, 104, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "#fffaf0";
            ctx.beginPath(); ctx.moveTo(308, 178); ctx.lineTo(340, 178); ctx.lineTo(334, 214); ctx.lineTo(314, 214); ctx.closePath(); ctx.fill();
          });
        }

        function makeDigitalPortraitTex() {
          return makeCanvasTex(768, 920, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8d8bd", "#d0b892", 505);
            const p = 28;
            const rnd = mulberry32(517);

            ctx.save();
            ctx.beginPath();
            ctx.rect(p, p, w - p * 2, h - p * 2);
            ctx.clip();

            const bg = ctx.createLinearGradient(p, p, w - p, h - p);
            bg.addColorStop(0, "#e5ca9f");
            bg.addColorStop(0.42, "#d2966c");
            bg.addColorStop(0.76, "#984b34");
            bg.addColorStop(1, "#3b2017");
            ctx.fillStyle = bg;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            const bgPalette = ["rgba(244, 218, 178, 0.2)", "rgba(192, 110, 74, 0.2)", "rgba(132, 54, 38, 0.2)", "rgba(58, 30, 22, 0.16)"];
            for (let i = 0; i < 120; i++) {
              ctx.fillStyle = bgPalette[i % bgPalette.length];
              ctx.save();
              ctx.translate(p + rnd() * (w - p * 2), p + rnd() * (h - p * 2));
              ctx.rotate(-0.45 + (rnd() - 0.5) * 0.9);
              ctx.beginPath();
              ctx.ellipse(0, 0, 28 + rnd() * 90, 8 + rnd() * 22, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }

            const rimGlow = ctx.createRadialGradient(545, 315, 20, 545, 315, 290);
            rimGlow.addColorStop(0, "rgba(255, 232, 192, 0.58)");
            rimGlow.addColorStop(0.55, "rgba(232, 168, 112, 0.2)");
            rimGlow.addColorStop(1, "rgba(232, 168, 112, 0)");
            ctx.fillStyle = rimGlow;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            // Framed high so full face & hair sit cleanly above the parchment card
            ctx.save();
            ctx.translate(0, -112);

            const shG = ctx.createLinearGradient(200, 620, 580, 880);
            shG.addColorStop(0, "#6d3927");
            shG.addColorStop(0.48, "#c98560");
            shG.addColorStop(0.85, "#e6b48c");
            shG.addColorStop(1, "#7b402c");
            ctx.fillStyle = shG;
            ctx.beginPath();
            ctx.moveTo(156, 895);
            ctx.quadraticCurveTo(220, 668, 336, 636);
            ctx.lineTo(446, 636);
            ctx.quadraticCurveTo(548, 668, 614, 895);
            ctx.closePath();
            ctx.fill();

            const neckG = ctx.createLinearGradient(316, 470, 460, 640);
            neckG.addColorStop(0, "#7c422c");
            neckG.addColorStop(0.55, "#d4946c");
            neckG.addColorStop(1, "#f0c49a");
            ctx.fillStyle = neckG;
            ctx.beginPath();
            ctx.moveTo(318, 494);
            ctx.quadraticCurveTo(334, 578, 324, 658);
            ctx.quadraticCurveTo(400, 688, 464, 646);
            ctx.quadraticCurveTo(442, 576, 456, 496);
            ctx.closePath();
            ctx.fill();

            const faceG = ctx.createLinearGradient(330, 265, 535, 505);
            faceG.addColorStop(0, "#874830");
            faceG.addColorStop(0.42, "#cf8d66");
            faceG.addColorStop(0.78, "#eab68d");
            faceG.addColorStop(1, "#f8dcba");
            ctx.fillStyle = faceG;
            ctx.beginPath();
            ctx.moveTo(372, 266);
            ctx.quadraticCurveTo(466, 254, 502, 316);
            ctx.quadraticCurveTo(510, 344, 508, 356);
            ctx.lineTo(540, 412);
            ctx.quadraticCurveTo(536, 426, 514, 428);
            ctx.lineTo(524, 446);
            ctx.lineTo(514, 455);
            ctx.lineTo(520, 468);
            ctx.quadraticCurveTo(512, 480, 514, 498);
            ctx.quadraticCurveTo(504, 526, 460, 528);
            ctx.quadraticCurveTo(378, 528, 334, 466);
            ctx.quadraticCurveTo(318, 346, 372, 266);
            ctx.closePath();
            ctx.fill();

            const blush = ctx.createRadialGradient(454, 434, 8, 454, 434, 58);
            blush.addColorStop(0, "rgba(182, 78, 56, 0.34)");
            blush.addColorStop(1, "rgba(182, 78, 56, 0)");
            ctx.fillStyle = blush;
            ctx.beginPath(); ctx.arc(454, 434, 58, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "#5c2c1e";
            ctx.beginPath();
            ctx.moveTo(476, 368);
            ctx.quadraticCurveTo(494, 360, 506, 368);
            ctx.quadraticCurveTo(494, 376, 476, 368);
            ctx.fill();
            ctx.fillStyle = "#2b140d";
            ctx.beginPath(); ctx.arc(496, 368, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fff1da";
            ctx.beginPath(); ctx.arc(498, 366, 1.8, 0, Math.PI * 2); ctx.fill();

            ctx.strokeStyle = "#482418";
            ctx.lineWidth = 5;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(462, 350);
            ctx.quadraticCurveTo(488, 340, 508, 348);
            ctx.stroke();

            ctx.fillStyle = "#9c4734";
            ctx.beginPath();
            ctx.moveTo(500, 452);
            ctx.quadraticCurveTo(516, 444, 524, 452);
            ctx.quadraticCurveTo(516, 466, 500, 456);
            ctx.closePath();
            ctx.fill();

            const hairG = ctx.createRadialGradient(320, 340, 28, 300, 380, 210);
            hairG.addColorStop(0, "#683722");
            hairG.addColorStop(0.55, "#3b1d14");
            hairG.addColorStop(1, "#22100b");
            ctx.fillStyle = hairG;
            ctx.beginPath();
            ctx.moveTo(474, 272);
            ctx.quadraticCurveTo(378, 224, 284, 282);
            ctx.quadraticCurveTo(212, 336, 226, 448);
            ctx.quadraticCurveTo(258, 514, 348, 496);
            ctx.quadraticCurveTo(368, 408, 396, 354);
            ctx.quadraticCurveTo(444, 304, 474, 272);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath(); ctx.ellipse(208, 434, 68, 62, -0.3, 0, Math.PI * 2); ctx.fill();

            for (let s = 0; s < 32; s++) {
              ctx.strokeStyle = s % 3 === 0 ? "rgba(232, 174, 122, 0.4)" : "rgba(118, 64, 42, 0.45)";
              ctx.lineWidth = 2 + rnd() * 4;
              ctx.beginPath();
              const sx = 200 + rnd() * 220;
              const sy = 260 + rnd() * 210;
              ctx.moveTo(sx, sy);
              ctx.quadraticCurveTo(sx + 48, sy - 38, sx + 108, sy + (rnd() - 0.5) * 48);
              ctx.stroke();
            }

            ctx.restore();
            ctx.restore();
          });
        }

        function makeMiniOilLandscapeTex() {
          return makeCanvasTex(320, 420, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e4d5bc", "#cab490", 522);
            const p = 18;
            const g = ctx.createLinearGradient(0, p, 0, h - p);
            g.addColorStop(0, "#7c8d92");
            g.addColorStop(0.5, "#caa274");
            g.addColorStop(0.75, "#5c4a35");
            g.addColorStop(1, "#2a2016");
            ctx.fillStyle = g;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);
            ctx.fillStyle = "rgba(248, 220, 172, 0.55)";
            ctx.beginPath(); ctx.arc(w * 0.65, h * 0.42, 32, 0, Math.PI * 2); ctx.fill();
          });
        }

        function makeSwatchStripTex() {
          return makeCanvasTex(240, 680, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e6d6bc", "#ceb794", 531);
            const swatches = ["#e2caa8", "#c8845a", "#9c4d36", "#6b3124", "#3d4645"];
            swatches.forEach((col, i) => {
              ctx.fillStyle = col;
              ctx.fillRect(28, 32 + i * 124, w - 56, 104);
            });
          });
        }

        function makeCharcoalBustTex() {
          return makeCanvasTex(720, 900, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#e8dcc4", "#d0be9e", 606);
            const rnd = mulberry32(614);

            ctx.save();
            ctx.translate(-12, -56);

            const halo = ctx.createRadialGradient(360, 360, 40, 360, 390, 310);
            halo.addColorStop(0, "rgba(56, 48, 40, 0.16)");
            halo.addColorStop(1, "rgba(56, 48, 40, 0)");
            ctx.fillStyle = halo;
            ctx.fillRect(0, 0, w, h);

            const neckG = ctx.createLinearGradient(230, 510, 480, 720);
            neckG.addColorStop(0, "rgba(42, 36, 30, 0.36)");
            neckG.addColorStop(0.5, "rgba(74, 66, 58, 0.14)");
            neckG.addColorStop(1, "rgba(248, 240, 224, 0.18)");
            ctx.fillStyle = neckG;
            ctx.beginPath();
            ctx.moveTo(274, 506);
            ctx.quadraticCurveTo(260, 626, 178, 728);
            ctx.lineTo(536, 728);
            ctx.quadraticCurveTo(454, 636, 444, 506);
            ctx.closePath();
            ctx.fill();

            const faceShade = ctx.createLinearGradient(252, 250, 488, 460);
            faceShade.addColorStop(0, "rgba(46, 40, 34, 0.42)");
            faceShade.addColorStop(0.38, "rgba(72, 64, 56, 0.18)");
            faceShade.addColorStop(0.76, "rgba(255, 248, 236, 0.36)");
            faceShade.addColorStop(1, "rgba(64, 56, 48, 0.22)");
            ctx.fillStyle = faceShade;
            ctx.beginPath();
            ctx.moveTo(278, 256);
            ctx.quadraticCurveTo(368, 228, 462, 268);
            ctx.quadraticCurveTo(492, 328, 482, 406);
            ctx.quadraticCurveTo(472, 496, 412, 538);
            ctx.quadraticCurveTo(328, 546, 272, 468);
            ctx.quadraticCurveTo(246, 362, 278, 256);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = "rgba(48, 41, 35, 0.56)";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(476, 396);
            ctx.quadraticCurveTo(470, 494, 412, 538);
            ctx.quadraticCurveTo(336, 546, 276, 474);
            ctx.stroke();

            ctx.strokeStyle = "rgba(42, 36, 30, 0.78)";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(302, 324); ctx.quadraticCurveTo(348, 312, 392, 326);
            ctx.moveTo(418, 326); ctx.quadraticCurveTo(450, 314, 478, 326);
            ctx.stroke();

            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(324, 348); ctx.quadraticCurveTo(350, 336, 374, 348);
            ctx.moveTo(426, 348); ctx.quadraticCurveTo(448, 336, 468, 348);
            ctx.stroke();

            ctx.fillStyle = "rgba(42, 36, 30, 0.65)";
            ctx.beginPath(); ctx.arc(352, 349, 5.5, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(448, 349, 5.5, 0, Math.PI * 2); ctx.fill();

            ctx.strokeStyle = "rgba(42, 36, 30, 0.72)";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(408, 330); ctx.lineTo(422, 418); ctx.quadraticCurveTo(410, 434, 388, 424);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(356, 466); ctx.quadraticCurveTo(402, 473, 442, 464);
            ctx.stroke();

            // Sculpted Renaissance hair locks
            ctx.fillStyle = "rgba(52, 45, 38, 0.32)";
            ctx.beginPath();
            ctx.moveTo(272, 468);
            ctx.bezierCurveTo(188, 434, 174, 306, 224, 226);
            ctx.bezierCurveTo(278, 138, 438, 136, 494, 222);
            ctx.bezierCurveTo(516, 256, 504, 312, 484, 322);
            ctx.quadraticCurveTo(476, 246, 392, 232);
            ctx.quadraticCurveTo(286, 228, 274, 332);
            ctx.quadraticCurveTo(266, 408, 272, 468);
            ctx.closePath();
            ctx.fill();

            const locks = [
              [224, 296, 56, 28, -0.7], [250, 230, 62, 30, -0.4], [312, 184, 66, 32, -0.1],
              [386, 176, 68, 32, 0.2], [452, 200, 58, 28, 0.55], [486, 252, 44, 24, 0.85],
              [216, 362, 54, 26, -0.95], [234, 424, 48, 24, -0.6], [284, 234, 48, 24, -0.25],
              [352, 212, 54, 26, 0.05], [420, 224, 48, 24, 0.35], [252, 312, 42, 22, -0.8]
            ];
            locks.forEach(([lx, ly, rx, ry, ang]) => {
              ctx.save();
              ctx.translate(lx, ly);
              ctx.rotate(ang);
              const lg = ctx.createLinearGradient(-rx, -ry, rx, ry);
              lg.addColorStop(0, "rgba(244, 234, 214, 0.54)");
              lg.addColorStop(0.52, "rgba(154, 140, 118, 0.34)");
              lg.addColorStop(1, "rgba(38, 32, 26, 0.56)");
              ctx.fillStyle = lg;
              ctx.beginPath();
              ctx.moveTo(-rx * 0.8, 0);
              ctx.bezierCurveTo(-rx * 0.4, -ry, rx * 0.5, -ry * 0.8, rx * 0.85, 0);
              ctx.bezierCurveTo(rx * 0.35, ry * 0.9, -rx * 0.45, ry * 0.8, -rx * 0.8, 0);
              ctx.fill();
              ctx.restore();
            });

            ctx.strokeStyle = "rgba(40, 34, 28, 0.16)";
            ctx.lineWidth = 1.2;
            for (let i = 0; i < 64; i++) {
              const hx = 220 + (i % 16) * 14 + (rnd() - 0.5) * 6;
              const hy = 270 + Math.floor(i / 16) * 90 + (rnd() - 0.5) * 14;
              ctx.beginPath();
              ctx.moveTo(hx, hy);
              ctx.lineTo(hx + 28, hy + 40);
              ctx.stroke();
            }
            ctx.restore();
          });
        }

        function makeWatercolorLandscapeTex() {
          return makeCanvasTex(520, 520, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#ebe0ca", "#d4c2a4", 633);
            const p = 24;
            const sky = ctx.createLinearGradient(0, p, 0, h - p);
            sky.addColorStop(0, "#e2d4b8");
            sky.addColorStop(0.42, "#d8a86a");
            sky.addColorStop(0.68, "#8c8c5e");
            sky.addColorStop(1, "#4c5238");
            ctx.fillStyle = sky;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            const sun = ctx.createRadialGradient(w * 0.68, h * 0.38, 8, w * 0.68, h * 0.38, 120);
            sun.addColorStop(0, "rgba(255, 240, 200, 0.78)");
            sun.addColorStop(1, "rgba(255, 240, 200, 0)");
            ctx.fillStyle = sun;
            ctx.fillRect(p, p, w - p * 2, h - p * 2);

            ctx.fillStyle = "rgba(92, 96, 62, 0.58)";
            ctx.beginPath();
            ctx.moveTo(p, h * 0.66);
            ctx.quadraticCurveTo(w * 0.3, h * 0.52, w * 0.56, h * 0.62);
            ctx.quadraticCurveTo(w * 0.8, h * 0.54, w - p, h * 0.64);
            ctx.lineTo(w - p, h - p);
            ctx.lineTo(p, h - p);
            ctx.fill();

            ctx.fillStyle = "rgba(56, 62, 38, 0.76)";
            [
              [110, 315, 36, 48], [148, 305, 42, 58], [395, 310, 38, 54], [435, 322, 30, 42]
            ].forEach(([tx, ty, rx, ry]) => {
              ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
            });
          });
        }

        // Clean straight-edged warm archival parchment title card (NO jagged/folded corners)
        function makeParchmentCardTex(d) {
          return makeCanvasTex(768, 440, (ctx, w, h) => {
            paintArchivalPaper(ctx, w, h, "#eed9b4", "#d6b685", d.index.charCodeAt(1) * 97);

            // Crisp Editorial Index ("01" – "04")
            ctx.fillStyle = "#7a2218";
            ctx.font = "700 56px 'Playfair Display', Georgia, serif";
            ctx.fillText(d.index, 42, 86);

            // Oversized, Ultra-Legible Editorial Serif Title in Deep Espresso Ink
            ctx.fillStyle = "#120c08";
            const maxW = w - 82;
            if (d.titleLines.length === 1) {
              ctx.font = "800 112px 'Playfair Display', Georgia, serif";
              ctx.fillText(d.titleLines[0], 42, 248, maxW);
            } else {
              ctx.font = "800 102px 'Playfair Display', Georgia, serif";
              ctx.fillText(d.titleLines[0], 42, 198, maxW);
              ctx.fillText(d.titleLines[1], 42, 304, maxW);
            }

            // Confident horizontal accent rule bottom-left
            ctx.strokeStyle = "rgba(24, 16, 10, 0.62)";
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(44, 378);
            ctx.lineTo(164, 378);
            ctx.stroke();

            // Bold minimal right arrow bottom-right
            ctx.fillStyle = "#120c08";
            ctx.font = "600 66px 'IBM Plex Mono', monospace";
            ctx.fillText("→", w - 110, 396);
          });
        }

        const kraftTex = makeCanvasTex(512, 512, (ctx, w, h) => paintArchivalPaper(ctx, w, h, "#9a7a55", "#765a3c", 901));
        const backingTex = makeCanvasTex(512, 512, (ctx, w, h) => paintArchivalPaper(ctx, w, h, "#c8ae86", "#a48862", 909));
        const kraftMat = new THREE.MeshStandardMaterial({ map: kraftTex, roughness: 0.96, metalness: 0 });
        const backingMat = new THREE.MeshStandardMaterial({ map: backingTex, roughness: 0.96, metalness: 0 });

        const tapeTex = makeCanvasTex(256, 96, (ctx, w, h) => paintArchivalPaper(ctx, w, h, "rgba(226, 200, 158, 0.82)", "rgba(204, 176, 132, 0.74)", 955));
        const maskingTapeMat = new THREE.MeshStandardMaterial({
          map: tapeTex,
          transparent: true,
          opacity: 0.8,
          roughness: 0.9,
          metalness: 0,
          depthWrite: false
        });

        /* ------------------------------------------------------------------------
           7. BUILD LARGE DOMINANT 2×3 DESKTOP DISCIPLINE CLUSTERS
           ------------------------------------------------------------------------ */
        // Only these four portfolios are placed on the desktop.
        const gridCoords = {
          "graphic-design":   [-3.45, -2.26],
          "ui-ux-design":     [ 3.45, -2.26],
          "digital-painting": [-3.45,  2.36],
          "photography":      [ 3.45,  2.36]
        };

        function addPaperSheet(parent, w, h, tex, x, y, z, rotY, curlAmt = 0.012, seed = 1) {
          const mat = new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.95,
            metalness: 0.0
          });
          const mesh = new THREE.Mesh(createSheetGeo(w, h, curlAmt, seed), mat);
          mesh.position.set(x, y, z);
          mesh.rotation.y = rotY;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          parent.add(mesh);
          return mesh;
        }

        function addBinderClip3D(parent, x, y, z, rotY = 0) {
          const g = new THREE.Group();
          g.position.set(x, y, z);
          g.rotation.y = rotY;
          const darkMetal = new THREE.MeshStandardMaterial({ color: "#191716", roughness: 0.36, metalness: 0.72 });
          const wireMetal = new THREE.MeshStandardMaterial({ color: "#c2bbb0", roughness: 0.24, metalness: 0.92 });

          const body = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.11, 0.28), darkMetal);
          body.castShadow = true;
          g.add(body);

          const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.40, 12), darkMetal);
          ridge.rotation.z = Math.PI / 2;
          ridge.position.set(0, 0.032, 0.13);
          g.add(ridge);

          const armShape = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.11, 0.03, -0.11),
            new THREE.Vector3(-0.14, 0.035, -0.34),
            new THREE.Vector3(0.0, 0.04, -0.44),
            new THREE.Vector3(0.14, 0.035, -0.34),
            new THREE.Vector3(0.11, 0.03, -0.11)
          ]);
          const wire = new THREE.Mesh(new THREE.TubeGeometry(armShape, 24, 0.015, 8, false), wireMetal);
          wire.castShadow = true;
          g.add(wire);

          parent.add(g);
        }

        DISCIPLINES.forEach((d, idx) => {
          const position = gridCoords[d.id];
          if (!position) return;
          const root = new THREE.Group();
          root.position.set(position[0], 0, position[1]);
          scene.add(root);

          // Thin L-shaped Brass Corner Crop Marks: HIDDEN at rest (opacity 0), fade in ONLY on hover
          const bracketMat = new THREE.MeshStandardMaterial({
            color: "#d4a65a",
            emissive: 0x7c4f18,
            emissiveIntensity: 0.35,
            roughness: 0.3,
            metalness: 0.85,
            transparent: true,
            opacity: 0.0
          });
          const bx = 2.95, bz = 2.24, len = 0.36, thick = 0.024;
          const cornerSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
          const brackets = [];
          cornerSigns.forEach(([sx, sz]) => {
            const cg = new THREE.Group();
            cg.position.set(sx * bx, 0.015, sz * bz);
            const hBar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.01, thick), bracketMat);
            hBar.position.x = -sx * (len * 0.5 - thick * 0.5);
            const vBar = new THREE.Mesh(new THREE.BoxGeometry(thick, 0.01, len), bracketMat);
            vBar.position.z = -sz * (len * 0.5 - thick * 0.5);
            cg.add(hBar, vBar);
            root.add(cg);
            brackets.push({ group: cg, sx, sz, baseX: sx * bx, baseZ: sz * bz });
          });

          const stackGroup = new THREE.Group();
          stackGroup.scale.setScalar(1.52);
          root.add(stackGroup);

          // Layered archival folder & cotton paper under-stack
          const b0 = new THREE.Mesh(createSheetGeo(3.48, 2.62, 0.01, idx * 19 + 1), kraftMat);
          b0.position.set(-0.05, 0.016, 0.04);
          b0.rotation.y = (idx % 2 === 0 ? -0.042 : 0.038);
          b0.castShadow = true; b0.receiveShadow = true;
          stackGroup.add(b0);

          const b1 = new THREE.Mesh(createSheetGeo(3.36, 2.52, 0.012, idx * 19 + 2), backingMat);
          b1.position.set(0.05, 0.036, -0.03);
          b1.rotation.y = (idx % 2 === 0 ? 0.028 : -0.032);
          b1.castShadow = true; b1.receiveShadow = true;
          stackGroup.add(b1);

          const b2 = new THREE.Mesh(createSheetGeo(3.24, 2.42, 0.012, idx * 19 + 3), backingMat);
          b2.position.set(-0.03, 0.054, 0.02);
          b2.rotation.y = (idx % 2 === 0 ? -0.018 : 0.02);
          b2.castShadow = true; b2.receiveShadow = true;
          stackGroup.add(b2);

          if (d.id === "graphic-design") {
            addPaperSheet(stackGroup, 3.16, 2.34, makeGraphicDesignTex(), 0.04, 0.078, -0.05, -0.012, 0.014, 11);
            addPaperSheet(stackGroup, 0.94, 1.22, makeGraphicPortraitClipTex(), -1.18, 0.122, 0.32, 0.038, 0.012, 12);
            addBinderClip3D(stackGroup, -0.14, 0.15, -1.18, -0.04);
          } else if (d.id === "ui-ux-design") {
            addPaperSheet(stackGroup, 0.95, 1.05, makeUxBackingScrapTex(), -1.24, 0.072, 0.54, -0.028, 0.01, 20);
            addPaperSheet(stackGroup, 3.08, 2.28, makeUiWireframeTex(), 0.02, 0.082, -0.04, 0.01, 0.014, 21);
            addPaperSheet(stackGroup, 0.78, 1.32, makeDarkUiCardTex(), -1.36, 0.125, -0.12, -0.03, 0.01, 22);
            addPaperSheet(stackGroup, 0.72, 0.76, makeStickyNoteTex(), 1.40, 0.132, -0.06, 0.035, 0.014, 23);
          } else if (d.id === "product-design") {
            addPaperSheet(stackGroup, 3.18, 2.32, makeProductSketchTex(), -0.05, 0.078, -0.04, -0.012, 0.014, 31);
            addPaperSheet(stackGroup, 1.18, 1.16, makeProductProtoPhotoTex(), 0.98, 0.128, -0.22, 0.042, 0.012, 32);
          } else if (d.id === "photography") {
            // Empty film apertures are a graphic motif, not sample photographs.
            const strip = makeCanvasTex(900, 340, (ctx, w, h) => {
              ctx.fillStyle = "#252525"; ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = "#aaaaaa";
              for (let x = 20; x < w - 18; x += 34) {
                ctx.fillRect(x, 14, 16, 17); ctx.fillRect(x, h - 31, 16, 17);
              }
              for (let x = 30; x < w - 150; x += 214) {
                ctx.fillStyle = "#474747"; ctx.fillRect(x, 52, 190, h - 104);
                ctx.strokeStyle = "#777777"; ctx.lineWidth = 2;
                ctx.strokeRect(x, 52, 190, h - 104);
              }
            });
            addPaperSheet(stackGroup, 3.12, 1.18, strip, 0, 0.09, 0, -.035, .014, 41);
          } else if (d.id === "digital-painting") {
            addPaperSheet(stackGroup, 0.84, 1.12, makeMiniOilLandscapeTex(), -1.22, 0.078, 0.40, -0.068, 0.012, 50);
            addPaperSheet(stackGroup, 0.68, 1.92, makeSwatchStripTex(), 1.20, 0.088, 0.04, 0.028, 0.012, 51);
            addPaperSheet(stackGroup, 2.08, 2.40, makeDigitalPortraitTex(), -0.16, 0.12, -0.04, -0.03, 0.014, 52);
            const tape = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.22), maskingTapeMat);
            tape.rotation.x = -Math.PI / 2;
            tape.rotation.z = -0.08;
            tape.position.set(1.24, 0.14, -0.16);
            stackGroup.add(tape);
          } else if (d.id === "traditional-art") {
            addPaperSheet(stackGroup, 1.86, 2.36, makeCharcoalBustTex(), -0.64, 0.088, 0.02, -0.028, 0.014, 61);
            addPaperSheet(stackGroup, 1.54, 1.58, makeWatercolorLandscapeTex(), 0.80, 0.122, -0.18, 0.045, 0.014, 62);
            const tape1 = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.18), maskingTapeMat);
            tape1.rotation.x = -Math.PI / 2; tape1.rotation.z = -0.06;
            tape1.position.set(-0.68, 0.14, -1.14);
            const tape2 = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), maskingTapeMat);
            tape2.rotation.x = -Math.PI / 2; tape2.rotation.z = 0.08;
            tape2.position.set(0.76, 0.145, -0.94);
            stackGroup.add(tape1, tape2);
          }

          // Clean Physical Parchment Title Card on lower half
          const cardGroup = new THREE.Group();
          cardGroup.position.set(0.06, 0.176, 0.70);
          cardGroup.rotation.y = d.cardRot;
          const cardMat = new THREE.MeshStandardMaterial({
            map: makeParchmentCardTex(d),
            roughness: 0.94,
            metalness: 0.0
          });
          const cardMesh = new THREE.Mesh(createSheetGeo(2.14, 1.24, 0.01, idx * 31 + 5), cardMat);
          cardMesh.castShadow = true;
          cardMesh.receiveShadow = true;
          cardGroup.add(cardMesh);

          if (d.hasPin) {
            const tack = new THREE.Mesh(
              new THREE.SphereGeometry(0.056, 16, 12),
              new THREE.MeshStandardMaterial({ color: "#e5b867", roughness: 0.24, metalness: 0.92 })
            );
            tack.scale.y = 0.45;
            tack.position.set(0.86, 0.032, -0.46);
            tack.castShadow = true;
            cardGroup.add(tack);
          }
          stackGroup.add(cardGroup);

          const hit = new THREE.Mesh(
            new THREE.PlaneGeometry(5.95, 4.55),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
          );
          hit.rotation.x = -Math.PI / 2;
          hit.position.y = 0.36;
          hit.userData.discIndex = idx;
          root.add(hit);
          hitMeshes.push(hit);

          clusterEntries[idx] = {
            index: idx,
            data: d,
            root,
            stackGroup,
            cardGroup,
            baseCardY: 0.176,
            bracketMat,
            brackets
          };
        });

        /* ------------------------------------------------------------------------
           8. BUG-FREE ANTIQUE BRASS DESK LAMP (TOP-RIGHT CORNER)
           Uses clean outward-normal SphereGeometry + BackSide warm amber lining
           + TorusGeometry rolled rim + recessed bulb + gooseneck arm & base.
           castShadow = false on all shade meshes (zero black crescent bug!).
           ------------------------------------------------------------------------ */
        // Shared grounded ambient-occlusion contact shadow helper so every prop sits heavily on the walnut desk
        const propShadowTex = makeCanvasTex(256, 256, (ctx, w, h) => {
          const g = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.14, w * 0.5, h * 0.5, w * 0.50);
          g.addColorStop(0.0, "rgba(4, 2, 1, 0.78)");
          g.addColorStop(0.55, "rgba(4, 2, 1, 0.42)");
          g.addColorStop(1.0, "rgba(4, 2, 1, 0.0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        });
        function addDeskShadow(parent, x, z, w, d, opacity = 0.72, rotY = 0) {
          const m = new THREE.Mesh(
            new THREE.PlaneGeometry(w, d),
            new THREE.MeshBasicMaterial({ map: propShadowTex, transparent: true, opacity, depthWrite: false })
          );
          m.rotation.x = -Math.PI / 2;
          m.rotation.z = -rotY;
          m.position.set(x, 0.007, z);
          parent.add(m);
        }

        function buildBrassLamp() {
          // HANNIBAL LECTER'S LARGE, BOLD ARTICULATED BRASS COUNTERWEIGHT DESK LAMP (exact scale & form of reference!)
          const lampRoot = new THREE.Group();
          scene.add(lampRoot);

          const brushedBrassTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const rnd = mulberry32(7109);
            const g = ctx.createLinearGradient(0, 0, w, h);
            g.addColorStop(0.0, "#68481c");
            g.addColorStop(0.28, "#b08238");
            g.addColorStop(0.54, "#e0b664");
            g.addColorStop(0.80, "#8c6226");
            g.addColorStop(1.0, "#543814");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 420; i++) {
              const y = rnd() * h;
              ctx.strokeStyle = rnd() > 0.5 ? "rgba(255, 240, 198, 0.10)" : "rgba(38, 22, 6, 0.16)";
              ctx.lineWidth = 1 + rnd() * 1.8;
              ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            }
          });

          const brassIntTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0.0, "#fff4cc");
            g.addColorStop(0.45, "#f2b856");
            g.addColorStop(0.85, "#cf8224");
            g.addColorStop(1.0, "#a86418");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
          });

          const satinBrassMat = new THREE.MeshStandardMaterial({
            color: "#d4a654",
            map: brushedBrassTex,
            metalness: 0.89,
            roughness: 0.23,
            envMapIntensity: 1.50,
            side: THREE.FrontSide
          });

          const antiqueBrassMat = new THREE.MeshStandardMaterial({
            color: "#a87c34",
            map: brushedBrassTex,
            metalness: 0.87,
            roughness: 0.29,
            envMapIntensity: 1.35
          });

          const innerBrassMat = new THREE.MeshStandardMaterial({
            map: brassIntTex,
            emissiveMap: brassIntTex,
            emissive: new THREE.Color("#ffb648"),
            emissiveIntensity: 1.45,
            roughness: 0.36,
            metalness: 0.20,
            side: THREE.BackSide
          });

          // 1. Heavy Sculpted Stepped Solid-Brass Pedestal Base pushed cleanly toward the far right corner
          const basePos = new THREE.Vector3(13.45, 0, -3.95);
          addDeskShadow(lampRoot, basePos.x, basePos.z, 4.2, 3.6, 0.82);

          const baseGroup = new THREE.Group();
          baseGroup.position.copy(basePos);
          const b0 = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.50, 0.16, 48), antiqueBrassMat);
          b0.position.y = 0.08; b0.castShadow = true;
          const b1 = new THREE.Mesh(new THREE.CylinderGeometry(1.10, 1.30, 0.20, 48), satinBrassMat);
          b1.position.y = 0.26;
          const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.98, 0.24, 40), antiqueBrassMat);
          b2.position.y = 0.48;
          const b3 = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.52, 0.36, 36), satinBrassMat);
          b3.position.y = 0.78;
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 1.12, 24), satinBrassMat);
          stem.position.y = 1.46;
          const pivotYoke = new THREE.Mesh(new THREE.SphereGeometry(0.28, 26, 20), satinBrassMat);
          pivotYoke.position.y = 2.08;
          baseGroup.add(b0, b1, b2, b3, stem, pivotYoke);
          lampRoot.add(baseGroup);

          // 2. Sweeping Articulated Twin Balance Arms + Heavy Rear Counterweight Sphere
          const pivotPt = new THREE.Vector3(13.45, 2.08, -3.95);
          const headJointPt = new THREE.Vector3(10.05, 5.50, -3.05);
          const counterPt = new THREE.Vector3(15.05, 0.72, -4.38);

          function addBrassRod(pA, pB, r) {
            const dir = new THREE.Vector3().subVectors(pB, pA);
            const len = dir.length();
            const rod = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 20), satinBrassMat);
            rod.position.copy(pA).addScaledVector(dir, 0.5);
            rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
            lampRoot.add(rod);
          }

          addBrassRod(counterPt, headJointPt, 0.090);
          addBrassRod(
            counterPt.clone().add(new THREE.Vector3(0, 0.23, 0.08)),
            headJointPt.clone().add(new THREE.Vector3(0, 0.21, 0.08)),
            0.052
          );
          const braceCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(13.45, 1.42, -3.95),
            new THREE.Vector3(12.68, 2.58, -3.72),
            new THREE.Vector3(11.68, 3.76, -3.45)
          ]);
          const brace = new THREE.Mesh(new THREE.TubeGeometry(braceCurve, 24, 0.064, 12, false), antiqueBrassMat);
          lampRoot.add(brace);

          const counterCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.32, 24), antiqueBrassMat);
          counterCollar.position.copy(counterPt).lerp(pivotPt, 0.14);
          counterCollar.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3().subVectors(pivotPt, counterPt).normalize()
          );
          const counterBall = new THREE.Mesh(new THREE.SphereGeometry(0.44, 28, 22), satinBrassMat);
          counterBall.position.copy(counterPt);
          lampRoot.add(counterCollar, counterBall);

          const headKnuckle = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 18), satinBrassMat);
          headKnuckle.position.copy(headJointPt);
          const neckDrop = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.19, 0.52, 20), antiqueBrassMat);
          neckDrop.position.copy(headJointPt).add(new THREE.Vector3(-0.20, -0.32, 0.10));
          neckDrop.rotation.z = -0.38;
          lampRoot.add(headKnuckle, neckDrop);

          // 3. Large Spun Satin-Brass Domed Shade framing the right flank cleanly
          const shadeGroup = new THREE.Group();
          shadeGroup.position.set(9.28, 3.38, -2.82);
          shadeGroup.rotation.order = "YXZ";
          shadeGroup.rotation.z = -0.46;
          shadeGroup.rotation.x = -0.22;

          const outerR = 2.02;
          const outerTheta = Math.PI * 0.51;
          const outerDome = new THREE.Mesh(
            new THREE.SphereGeometry(outerR, 52, 34, 0, Math.PI * 2, 0, outerTheta),
            satinBrassMat
          );
          const innerDome = new THREE.Mesh(
            new THREE.SphereGeometry(outerR - 0.06, 52, 24, 0, Math.PI * 2, 0, Math.PI * 0.50),
            innerBrassMat
          );
          const rimY = outerR * Math.cos(outerTheta);
          const rimR = outerR * Math.sin(outerTheta);
          const rimRing = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.062, 16, 64), antiqueBrassMat);
          rimRing.rotation.x = Math.PI / 2;
          rimRing.position.y = rimY;

          const bulbMat = new THREE.MeshStandardMaterial({
            color: "#d8cdb8",
            emissive: new THREE.Color("#ffd278"),
            emissiveIntensity: 1.90,
            roughness: 0.18
          });
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 18), bulbMat);
          bulb.position.y = 0.72;

          hannibalLampMats = { innerBrassMat, bulbMat };

          const finialCap = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.54, 0.30, 32), antiqueBrassMat);
          finialCap.position.y = outerR + 0.04;
          shadeGroup.add(outerDome, innerDome, rimRing, bulb, finialCap);
          lampRoot.add(shadeGroup);

          // Invisible generous click/hover hit targets on the brass lamp shade & base
          const lampHitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
          const shadeHit = new THREE.Mesh(new THREE.SphereGeometry(2.35, 16, 12), lampHitMat);
          shadeHit.position.set(9.28, 3.65, -2.82);
          const baseHit = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 2.8, 16), lampHitMat);
          baseHit.position.set(13.45, 1.40, -3.95);
          lampRoot.add(shadeHit, baseHit);
          lampHitMeshes.push(shadeHit, baseHit);
        }
        buildBrassLamp();

        /* ------------------------------------------------------------------------
           9. MUSEUM-GRADE HANNIBAL LECTER EXECUTIVE DESK PROPS
           ------------------------------------------------------------------------ */
        const steamPuffs = [];

        // --- A. TOP-CENTER: Gold-Rimmed Porcelain Teacup (with Steam) & Brass Pocket Watch ---
        function buildHannibalTeacupAndWatch() {
          const g = new THREE.Group();
          g.position.set(-1.75, 0.02, -5.40);
          g.scale.setScalar(0.84);
          addDeskShadow(g, 0, 0, 2.1, 2.1, 0.65);

          const saucerMat = new THREE.MeshStandardMaterial({ color: "#2d1d17", roughness: 0.36, metalness: 0.08 });
          const porcelainMat = new THREE.MeshStandardMaterial({ color: "#dfd5c3", roughness: 0.22, metalness: 0.04 });
          const goldTrimMat = new THREE.MeshStandardMaterial({ color: "#cfa14e", roughness: 0.22, metalness: 0.90 });

          const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.58, 0.09, 44), saucerMat);
          saucer.position.y = 0.045;
          saucer.castShadow = true; saucer.receiveShadow = true;
          g.add(saucer);

          const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.016, 10, 44), goldTrimMat);
          saucerRim.rotation.x = Math.PI / 2;
          saucerRim.position.y = 0.092;
          g.add(saucerRim);

          const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.40, 0.56, 44, 1, true), porcelainMat);
          cup.position.y = 0.36;
          cup.castShadow = true;
          g.add(cup);

          const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.032, 12, 44), goldTrimMat);
          cupRim.rotation.x = Math.PI / 2;
          cupRim.position.y = 0.64;
          g.add(cupRim);

          const handle = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.044, 12, 24, Math.PI * 1.25), porcelainMat);
          handle.rotation.z = Math.PI * 0.52;
          handle.rotation.y = 0.42;
          handle.position.set(-0.60, 0.42, 0.16);
          g.add(handle);

          const teaTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            const rg = ctx.createRadialGradient(w * 0.46, h * 0.46, 10, w * 0.5, h * 0.5, w * 0.5);
            rg.addColorStop(0.0, "#8f4a1c");
            rg.addColorStop(0.60, "#4f210a");
            rg.addColorStop(1.0, "#220c04");
            ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
          });
          const teaSurf = new THREE.Mesh(
            new THREE.CircleGeometry(0.54, 40),
            new THREE.MeshStandardMaterial({ map: teaTex, roughness: 0.14, metalness: 0.08 })
          );
          teaSurf.rotation.x = -Math.PI / 2;
          teaSurf.position.y = 0.58;
          g.add(teaSurf);

          const steamTex = makeCanvasTex(128, 128, (ctx, w, h) => {
            const sg = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
            sg.addColorStop(0, "rgba(245, 236, 224, 0.18)");
            sg.addColorStop(1, "rgba(245, 236, 224, 0)");
            ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
          });
          for (let i = 0; i < 4; i++) {
            const sm = new THREE.Mesh(
              new THREE.PlaneGeometry(0.56, 0.56),
              new THREE.MeshBasicMaterial({ map: steamTex, transparent: true, opacity: 0.18, depthWrite: false })
            );
            sm.rotation.x = -Math.PI / 2;
            sm.position.set((i - 1.5) * 0.07, 0.76 + i * 0.16, 0);
            g.add(sm);
            steamPuffs.push({ mesh: sm, phase: i * 1.55 });
          }
          scene.add(g);

          // Antique Brass Pocket Watch & Chain
          const pw = new THREE.Group();
          pw.position.set(1.55, 0.07, -5.36);
          pw.scale.setScalar(0.86);
          addDeskShadow(pw, 0, 0, 1.5, 1.5, 0.58);
          const caseBrass = new THREE.MeshStandardMaterial({ color: "#b88e44", roughness: 0.26, metalness: 0.88 });
          const watchBody = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.54, 0.14, 36), caseBrass);
          watchBody.castShadow = true;
          pw.add(watchBody);

          const dialTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#e4d8c0"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#221810"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
            for (let i = 0; i < 12; i++) {
              const a = (i / 12) * Math.PI * 2;
              ctx.lineWidth = (i % 3 === 0) ? 5 : 2.5;
              ctx.beginPath();
              ctx.moveTo(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84);
              ctx.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102);
              ctx.stroke();
            }
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 - 44, 128 - 32); ctx.stroke();
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + 62, 128 - 22); ctx.stroke();
          });
          const dial = new THREE.Mesh(
            new THREE.CircleGeometry(0.45, 32),
            new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.38 })
          );
          dial.rotation.x = -Math.PI / 2;
          dial.position.y = 0.078;
          pw.add(dial);

          const crown = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 10, 20), caseBrass);
          crown.rotation.x = Math.PI / 2;
          crown.position.set(0, 0.02, -0.62);
          pw.add(crown);

          const chainCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.0, 0.03, -0.72),
            new THREE.Vector3(-0.46, 0.02, -0.94),
            new THREE.Vector3(-0.96, 0.02, -0.58),
            new THREE.Vector3(-1.08, 0.02, -0.10)
          ]);
          const chain = new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 26, 0.022, 8, false), caseBrass);
          pw.add(chain);
          scene.add(pw);
        }
        buildHannibalTeacupAndWatch();

        // --- B. BACK-RIGHT & FRONT-RIGHT: Hannibal's Brass Ring Desk Clock, Mahogany Box, Crystal Wine Tumbler & Inkwell ---
        function buildRightSideExecutiveProps() {
          const brassMat = new THREE.MeshStandardMaterial({ color: "#bd9046", roughness: 0.25, metalness: 0.88, envMapIntensity: 1.45 });
          const darkWalnutMat = new THREE.MeshStandardMaterial({ color: "#28150c", roughness: 0.40, metalness: 0.06, envMapIntensity: 0.78 });

          // 1. Hannibal's Antique Brass Ring Desk Clock on Walnut Plinth (exact prop beside lamp in anzu-okada!)
          const dClk = new THREE.Group();
          dClk.position.set(10.45, 0.01, -4.85);
          dClk.rotation.y = -0.34;
          dClk.scale.setScalar(0.88);
          addDeskShadow(dClk, 0, 0, 3.1, 1.8, 0.78);

          const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.36, 1.05), darkWalnutMat);
          plinthBase.position.y = 0.18;
          plinthBase.castShadow = true; plinthBase.receiveShadow = true;
          const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.06, 1.12), brassMat);
          plinthTrim.position.y = 0.05;
          dClk.add(plinthBase, plinthTrim);

          // Upright turned brass circular clock frame
          const ringR = 0.86;
          const ringBody = new THREE.Mesh(new THREE.CylinderGeometry(ringR, ringR, 0.26, 40), brassMat);
          ringBody.rotation.x = Math.PI / 2;
          ringBody.position.set(0, 0.36 + ringR - 0.04, 0);
          ringBody.castShadow = true;
          const ringBezel = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.08, 16, 40), brassMat);
          ringBezel.position.set(0, 0.36 + ringR - 0.04, 0.13);
          const deskClockTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#dfd2b8"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#221810"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
            for (let i = 0; i < 12; i++) {
              const a = (i / 12) * Math.PI * 2;
              ctx.lineWidth = (i % 3 === 0) ? 5 : 2.5;
              ctx.beginPath();
              ctx.moveTo(128 + Math.cos(a) * 82, 128 + Math.sin(a) * 82);
              ctx.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102);
              ctx.stroke();
            }
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + 48, 128 - 44); ctx.stroke();
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 - 64, 128 - 18); ctx.stroke();
          });
          const dDial = new THREE.Mesh(
            new THREE.CircleGeometry(ringR - 0.07, 36),
            new THREE.MeshStandardMaterial({ map: deskClockTex, roughness: 0.42 })
          );
          dDial.position.set(0, 0.36 + ringR - 0.04, 0.145);
          dClk.add(ringBody, ringBezel, dDial);
          scene.add(dClk);

          // 2. Hannibal's Dark Mahogany Cigar / Keepsake Box (front-right, exact placement in anzu-okada!)
          const boxG = new THREE.Group();
          boxG.position.set(13.35, 0.01, 2.05);
          boxG.rotation.y = -0.16;
          boxG.scale.setScalar(0.88);
          addDeskShadow(boxG, 0, 0, 5.2, 3.8, 0.82);

          const mahogBoxTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            const rnd = mulberry32(8301);
            const g = ctx.createLinearGradient(0, 0, w, h);
            g.addColorStop(0, "#3b1b11");
            g.addColorStop(0.5, "#2a120a");
            g.addColorStop(1, "#1c0b06");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 180; i++) {
              ctx.strokeStyle = rnd() > 0.5 ? "rgba(116, 58, 34, 0.14)" : "rgba(10, 4, 2, 0.28)";
              ctx.lineWidth = 0.9 + rnd() * 2.0;
              const y = rnd() * h;
              ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + (rnd() - 0.5) * 14); ctx.stroke();
            }
            ctx.strokeStyle = "rgba(182, 136, 68, 0.32)";
            ctx.lineWidth = 6;
            ctx.strokeRect(24, 24, w - 48, h - 48);
          });
          const mahogMat = new THREE.MeshStandardMaterial({
            map: mahogBoxTex,
            roughness: 0.34,
            metalness: 0.08,
            envMapIntensity: 0.95
          });
          const boxBase = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.92, 2.85), mahogMat);
          boxBase.position.y = 0.46;
          boxBase.castShadow = true; boxBase.receiveShadow = true;
          const boxLid = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.22, 2.98), mahogMat);
          boxLid.position.y = 1.02;
          boxLid.castShadow = true;
          const boxSeam = new THREE.Mesh(new THREE.BoxGeometry(4.30, 0.04, 3.00), brassMat);
          boxSeam.position.y = 0.91;
          const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.05), brassMat);
          lockPlate.position.set(0, 0.72, 1.44);
          boxG.add(boxBase, boxLid, boxSeam, lockPlate);
          scene.add(boxG);

          // 3. Fluted Crystal Tumbler with Deep Burgundy Wine on Brass-Rimmed Leather Coaster (front-right)
          const glassG = new THREE.Group();
          glassG.position.set(10.05, 0.01, 3.35);
          glassG.scale.setScalar(0.92);
          addDeskShadow(glassG, 0, 0, 2.2, 2.2, 0.70);

          const coaster = new THREE.Mesh(
            new THREE.CylinderGeometry(0.76, 0.78, 0.07, 36),
            new THREE.MeshStandardMaterial({ color: "#260c0e", roughness: 0.64 })
          );
          coaster.position.y = 0.035;
          const coasterRim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.022, 10, 36), brassMat);
          coasterRim.rotation.x = Math.PI / 2;
          coasterRim.position.y = 0.068;
          glassG.add(coaster, coasterRim);

          const crystalMat = new THREE.MeshStandardMaterial({
            color: "#dce8f6",
            roughness: 0.08,
            metalness: 0.14,
            transparent: true,
            opacity: 0.34,
            envMapIntensity: 1.95
          });
          const heavyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.46, 0.24, 16), crystalMat);
          heavyBase.position.y = 0.19;
          const glassWall = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.50, 1.08, 16, 1, true), crystalMat);
          glassWall.position.y = 0.85;
          const glassRim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.022, 10, 32), crystalMat);
          glassRim.rotation.x = Math.PI / 2;
          glassRim.position.y = 1.39;
          // Deep ruby-oxblood wine liquid inside the tumbler
          const wineBody = new THREE.Mesh(
            new THREE.CylinderGeometry(0.51, 0.47, 0.44, 28),
            new THREE.MeshStandardMaterial({ color: "#4c060c", roughness: 0.12, metalness: 0.08, envMapIntensity: 1.25 })
          );
          wineBody.position.y = 0.53;
          glassG.add(heavyBase, glassWall, glassRim, wineBody);
          scene.add(glassG);

          // 4. Cut-Crystal Inkwell & Ebony-and-Gold Fountain Pen resting on an Oxblood Leather Pen Tray
          const penArea = new THREE.Group();
          penArea.position.set(10.15, 0.01, -0.45);
          penArea.rotation.y = 0.20;
          penArea.scale.setScalar(0.92);
          addDeskShadow(penArea, 0, 0, 3.2, 2.2, 0.62);

          const inkwell = new THREE.Mesh(
            new THREE.CylinderGeometry(0.46, 0.54, 0.56, 8),
            new THREE.MeshStandardMaterial({ color: "#141d2a", roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.86, envMapIntensity: 1.7 })
          );
          inkwell.position.set(0.75, 0.28, -0.35);
          inkwell.castShadow = true;
          const inkLid = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.20, 24), brassMat);
          inkLid.position.set(0.75, 0.66, -0.35);
          penArea.add(inkwell, inkLid);

          const penG = new THREE.Group();
          penG.position.set(-0.35, 0.08, 0.38);
          penG.rotation.y = 0.36;
          const ebonyMat = new THREE.MeshStandardMaterial({ color: "#121014", roughness: 0.22, metalness: 0.16 });
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 2.35, 16), ebonyMat);
          barrel.rotation.z = Math.PI / 2;
          const goldBand = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.14, 16), brassMat);
          goldBand.rotation.z = Math.PI / 2;
          goldBand.position.x = -0.38;
          const nib = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.34, 8), brassMat);
          nib.rotation.z = Math.PI / 2;
          nib.position.x = -1.32;
          penG.add(barrel, goldBand, nib);
          penArea.add(penG);
          scene.add(penArea);
        }
        buildRightSideExecutiveProps();

        // --- C. LEFT SIDE: Curved-Page Antique Anatomical Folio, Leather Book Stack & Archival Notes (matching anzu-okada!) ---
        function buildLeftSideExecutiveProps() {
          // Helper: genuine curved arched book page geometry (smooth spine dip + organic page arch — NEVER boxy!)
          function createArchedPageGeo(w, d, sideSign) {
            const geo = new THREE.PlaneGeometry(w, d, 20, 6);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
              const x = pos.getX(i);
              // u = 0 at book spine, 1 at outer page edge
              const u = sideSign < 0 ? (w * 0.5 - x) / w : (x + w * 0.5) / w;
              const arch = Math.sin(u * Math.PI * 0.92) * 0.24 + u * 0.04;
              pos.setY(i, arch);
            }
            geo.computeVertexNormals();
            return geo;
          }

          // 1. Open Large Antique Leather Folio with Curved Arching Engraved Pages (front-left)
          const folio = new THREE.Group();
          folio.position.set(-12.25, 0.02, 2.05);
          folio.rotation.y = 0.16;
          folio.scale.setScalar(0.86);
          addDeskShadow(folio, 0, 0.08, 6.2, 4.4, 0.82);

          const wornLeatherTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            const rnd = mulberry32(9201);
            ctx.fillStyle = "#2b1210"; ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 3200; i++) {
              ctx.fillStyle = rnd() > 0.5 ? "rgba(92, 42, 30, 0.10)" : "rgba(10, 4, 3, 0.18)";
              ctx.fillRect(rnd() * w, rnd() * h, 2, 2);
            }
          });
          const leatherMat = new THREE.MeshStandardMaterial({ map: wornLeatherTex, roughness: 0.62, metalness: 0.05 });

          const cover = new THREE.Mesh(new THREE.BoxGeometry(5.55, 0.12, 3.85), leatherMat);
          cover.position.y = 0.06;
          cover.castShadow = true; cover.receiveShadow = true;
          folio.add(cover);

          // Layered deckled page-block thickness under left & right spreads
          const pageEdgeMat = new THREE.MeshStandardMaterial({ color: "#b5a488", roughness: 0.92 });
          const leftBlock = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.18, 3.58), pageEdgeMat);
          leftBlock.position.set(-1.32, 0.19, 0);
          const rightBlock = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.18, 3.58), pageEdgeMat);
          rightBlock.position.set(1.32, 0.19, 0);
          folio.add(leftBlock, rightBlock);

          // Left curved page: Antique Florentine / Anatomical Sketch Engraving in sepia & charcoal
          const leftPageTex = makeCanvasTex(512, 640, (ctx, w, h) => {
            const rnd = mulberry32(9101);
            ctx.fillStyle = "#d5c6ab"; ctx.fillRect(0, 0, w, h);
            const eg = ctx.createLinearGradient(0, 0, w, 0);
            eg.addColorStop(0.0, "rgba(44, 28, 14, 0.24)");
            eg.addColorStop(0.14, "rgba(0,0,0,0)");
            eg.addColorStop(0.84, "rgba(0,0,0,0)");
            eg.addColorStop(1.0, "rgba(22, 12, 6, 0.55)");
            ctx.fillStyle = eg; ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 2800; i++) {
              ctx.fillStyle = `rgba(74, 52, 28, ${rnd() * 0.09})`;
              ctx.fillRect(rnd() * w, rnd() * h, 2, 2);
            }
            // Delicate antique double-line engraving border
            ctx.strokeStyle = "rgba(48, 32, 20, 0.45)";
            ctx.lineWidth = 2; ctx.strokeRect(42, 46, w - 84, h - 92);
            // Architectural / anatomical compass diagram + fine sepia cross-hatching
            ctx.save();
            ctx.translate(w * 0.49, h * 0.46);
            ctx.strokeStyle = "#281a12"; ctx.fillStyle = "rgba(110, 32, 28, 0.16)";
            ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.arc(0, 0, 134, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeRect(-114, -114, 228, 228);
            // Anatomical heart study inside compass circle
            ctx.beginPath();
            ctx.moveTo(0, 96);
            ctx.bezierCurveTo(-88, 52, -92, -46, -34, -74);
            ctx.bezierCurveTo(-6, -88, 32, -74, 62, -38);
            ctx.bezierCurveTo(92, 4, 58, 74, 0, 96);
            ctx.fill(); ctx.stroke();
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(-20, -68); ctx.bezierCurveTo(-36, -132, 38, -138, 26, -66); ctx.stroke();
            ctx.strokeStyle = "rgba(104, 20, 22, 0.65)"; ctx.lineWidth = 1.8;
            for (let b = 0; b < 7; b++) {
              const bx = -36 + b * 12;
              ctx.beginPath(); ctx.moveTo(bx * 0.5, -36); ctx.quadraticCurveTo(bx, 10, bx * 0.6, 68); ctx.stroke();
            }
            ctx.restore();
            ctx.strokeStyle = "rgba(44, 28, 16, 0.48)"; ctx.lineWidth = 1.8;
            [528, 548, 566].forEach((ly, li) => {
              ctx.beginPath(); ctx.moveTo(64, ly); ctx.lineTo(w - 86 - li * 42, ly); ctx.stroke();
            });
          });

          // Right curved page: Handwritten Psychiatric Case Notes & Fine Stag Antler Margin Sketch
          const rightPageTex = makeCanvasTex(512, 640, (ctx, w, h) => {
            const rnd = mulberry32(9102);
            ctx.fillStyle = "#d8c9af"; ctx.fillRect(0, 0, w, h);
            const eg = ctx.createLinearGradient(0, 0, w, 0);
            eg.addColorStop(0.0, "rgba(22, 12, 6, 0.55)");
            eg.addColorStop(0.16, "rgba(0,0,0,0)");
            eg.addColorStop(0.86, "rgba(0,0,0,0)");
            eg.addColorStop(1.0, "rgba(44, 28, 14, 0.24)");
            ctx.fillStyle = eg; ctx.fillRect(0, 0, w, h);
            // Neat classical cursive note blocks
            ctx.strokeStyle = "rgba(40, 26, 16, 0.52)";
            ctx.lineWidth = 1.6;
            for (let ly = 86; ly <= 340; ly += 22) {
              ctx.beginPath();
              let x = 68;
              ctx.moveTo(x, ly);
              const endX = w - 68 - (ly % 66 === 0 ? 90 : rnd() * 35);
              while (x < endX) {
                x += 12 + rnd() * 14;
                ctx.quadraticCurveTo(x - 6, ly + (rnd() - 0.5) * 7, x, ly + (rnd() - 0.5) * 3);
              }
              ctx.stroke();
            }
            // Delicate charcoal stag-skull sketch in lower half
            ctx.save();
            ctx.translate(w * 0.52, h * 0.74);
            ctx.strokeStyle = "rgba(38, 24, 16, 0.78)";
            ctx.lineWidth = 2.4;
            [-1, 1].forEach((s) => {
              ctx.beginPath();
              ctx.moveTo(s * 14, -22);
              ctx.bezierCurveTo(s * 84, -36, s * 116, -86, s * 84, -124);
              ctx.moveTo(s * 54, -46); ctx.lineTo(s * 44, -90);
              ctx.moveTo(s * 86, -68); ctx.lineTo(s * 114, -92);
              ctx.stroke();
            });
            ctx.beginPath();
            ctx.moveTo(0, 48); ctx.lineTo(-22, -16); ctx.lineTo(0, -28); ctx.lineTo(22, -16); ctx.closePath();
            ctx.stroke();
            ctx.restore();
          });

          const leftPageMesh = new THREE.Mesh(
            createArchedPageGeo(2.58, 3.54, -1),
            new THREE.MeshStandardMaterial({ map: leftPageTex, roughness: 0.90 })
          );
          leftPageMesh.position.set(-1.30, 0.27, 0);
          leftPageMesh.castShadow = true; leftPageMesh.receiveShadow = true;

          const rightPageMesh = new THREE.Mesh(
            createArchedPageGeo(2.58, 3.54, 1),
            new THREE.MeshStandardMaterial({ map: rightPageTex, roughness: 0.90 })
          );
          rightPageMesh.position.set(1.30, 0.27, 0);
          rightPageMesh.castShadow = true; rightPageMesh.receiveShadow = true;
          folio.add(leftPageMesh, rightPageMesh);

          // Oxblood silk bookmark ribbon curving gracefully out the bottom edge
          const ribCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0.25, 0.4),
            new THREE.Vector3(0.06, 0.20, 1.75),
            new THREE.Vector3(0.18, 0.04, 2.22),
            new THREE.Vector3(0.32, 0.015, 2.68)
          ]);
          const rib = new THREE.Mesh(
            new THREE.TubeGeometry(ribCurve, 20, 0.045, 6, false),
            new THREE.MeshStandardMaterial({ color: "#681016", roughness: 0.65 })
          );
          rib.scale.set(1.8, 0.22, 1.0);
          folio.add(rib);
          scene.add(folio);

          // 2. Stack of 4 Dark Antique Leather-Bound Books on Far-Left (exact landmark in anzu-okada!)
          const bookStack = new THREE.Group();
          bookStack.position.set(-13.40, 0.01, -3.70);
          bookStack.rotation.y = 0.20;
          bookStack.scale.setScalar(0.90);
          addDeskShadow(bookStack, 0, 0, 4.4, 3.3, 0.82);

          const goldBandMat = new THREE.MeshStandardMaterial({ color: "#b68c44", roughness: 0.30, metalness: 0.85 });
          const bookSpecs = [
            { w: 3.45, h: 0.48, d: 2.48, color: "#2d1113", rot: 0.00, dx: 0.00, dz: 0.00 },
            { w: 3.22, h: 0.42, d: 2.32, color: "#192622", rot: 0.08, dx: -0.06, dz: 0.04 },
            { w: 3.05, h: 0.38, d: 2.18, color: "#1c1922", rot: -0.05, dx: 0.04, dz: -0.02 },
            { w: 2.82, h: 0.34, d: 2.02, color: "#361e12", rot: 0.11, dx: -0.04, dz: 0.05 }
          ];
          let curY = 0;
          bookSpecs.forEach((bk, bi) => {
            const bg = new THREE.Group();
            bg.position.set(bk.dx, curY, bk.dz);
            bg.rotation.y = bk.rot;
            const bTex = makeCanvasTex(256, 256, (ctx, w, h) => {
              const rnd = mulberry32(9300 + bi);
              ctx.fillStyle = bk.color; ctx.fillRect(0, 0, w, h);
              for (let i = 0; i < 1800; i++) {
                ctx.fillStyle = rnd() > 0.5 ? "rgba(255,235,210,0.03)" : "rgba(0,0,0,0.14)";
                ctx.fillRect(rnd() * w, rnd() * h, 2, 2);
              }
            });
            const bMat = new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.58, metalness: 0.05 });
            const body = new THREE.Mesh(new THREE.BoxGeometry(bk.w, bk.h, bk.d), bMat);
            body.position.y = bk.h * 0.5;
            body.castShadow = true; body.receiveShadow = true;
            const pages = new THREE.Mesh(new THREE.BoxGeometry(bk.w - 0.16, bk.h - 0.10, bk.d - 0.12), pageEdgeMat);
            pages.position.set(0.09, bk.h * 0.5, 0.02);
            bg.add(body, pages);
            // Gold spine bands along left spine edge
            [-0.58, 0.0, 0.58].forEach((sz) => {
              const band = new THREE.Mesh(new THREE.BoxGeometry(0.06, bk.h + 0.01, 0.07), goldBandMat);
              band.position.set(-bk.w * 0.5, bk.h * 0.5, sz);
              bg.add(band);
            });
            bookStack.add(bg);
            curY += bk.h;
          });
          scene.add(bookStack);

          // 3. Loose Archival Manuscript Sheets & Antique Brass Wax-Seal Stamp (mid-left, bridging books & cards)
          const notesG = new THREE.Group();
          notesG.position.set(-9.65, 0.015, -3.85);
          notesG.scale.setScalar(0.84);
          addDeskShadow(notesG, 0, 0, 3.3, 3.6, 0.45);
          const noteTex = makeCanvasTex(384, 480, (ctx, w, h) => {
            ctx.fillStyle = "#d8cab0"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "rgba(44, 30, 18, 0.48)"; ctx.lineWidth = 1.6;
            for (let y = 70; y < 400; y += 26) {
              ctx.beginPath(); ctx.moveTo(46, y); ctx.lineTo(w - 56 - ((y * 17) % 80), y); ctx.stroke();
            }
          });
          const n1 = new THREE.Mesh(
            createSheetGeo(2.35, 2.95, 0.014, 31),
            new THREE.MeshStandardMaterial({ map: noteTex, roughness: 0.90 })
          );
          n1.rotation.y = -0.14; n1.position.y = 0.01;
          n1.castShadow = true; n1.receiveShadow = true;
          const n2 = new THREE.Mesh(
            createSheetGeo(2.30, 2.85, 0.016, 47),
            new THREE.MeshStandardMaterial({ map: noteTex, roughness: 0.90 })
          );
          n2.rotation.y = 0.08; n2.position.set(0.28, 0.032, 0.14);
          n2.castShadow = true; n2.receiveShadow = true;
          notesG.add(n1, n2);

          // Brass Wax-Seal Stamp weighting the corner of the notes + dark crimson wax seal
          const brassMat = new THREE.MeshStandardMaterial({ color: "#b88c44", roughness: 0.28, metalness: 0.88 });
          const sealBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.18, 24), brassMat);
          sealBase.position.set(0.85, 0.12, 0.95);
          const sealHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 0.68, 20), leatherMat);
          sealHandle.position.set(0.85, 0.54, 0.95);
          const sealKnob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), leatherMat);
          sealKnob.position.set(0.85, 0.92, 0.95);
          const waxDot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.36, 0.05, 24),
            new THREE.MeshStandardMaterial({ color: "#681014", roughness: 0.32, metalness: 0.05 })
          );
          waxDot.position.set(0.18, 0.06, 1.05);
          notesG.add(sealBase, sealHandle, sealKnob, waxDot);
          scene.add(notesG);
        }
        buildLeftSideExecutiveProps();

        /* ------------------------------------------------------------------------
           10. DRIFTING GOLDEN DUST MOTES IN THE LAMP BEAM
           ------------------------------------------------------------------------ */
        const moteCount = 52;
        const moteGeo = new THREE.BufferGeometry();
        const motePositions = new Float32Array(moteCount * 3);
        const moteSeeds = new Float32Array(moteCount);
        const rndMote = mulberry32(6042);

        for (let i = 0; i < moteCount; i++) {
          motePositions[i * 3] = -2.0 + rndMote() * 10.5;
          motePositions[i * 3 + 1] = 0.55 + rndMote() * 2.4;
          motePositions[i * 3 + 2] = -4.2 + rndMote() * 8.4;
          moteSeeds[i] = rndMote() * Math.PI * 2;
        }
        moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));

        const moteTex = makeCanvasTex(64, 64, (ctx, w, h) => {
          const mg = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
          mg.addColorStop(0, "rgba(255, 224, 162, 0.92)");
          mg.addColorStop(0.4, "rgba(240, 188, 108, 0.36)");
          mg.addColorStop(1, "rgba(240, 188, 108, 0)");
          ctx.fillStyle = mg;
          ctx.fillRect(0, 0, w, h);
        });
        const moteMat = new THREE.PointsMaterial({
          map: moteTex,
          size: 0.12,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        scene.add(new THREE.Points(moteGeo, moteMat));

        /* ------------------------------------------------------------------------
           11. RESPONSIVE THREE-QUARTER FRAMING — DESKTOP, FRONT APRON & DRAWER
           ------------------------------------------------------------------------ */
        function updateResponsiveFraming() {
          const w = Math.max(1, window.innerWidth);
          const h = Math.max(1, window.innerHeight);
          const aspect = w / h;
          // Limit supersampling on high density screens before any camera motion begins.
          const pixelBudgetRatio = Math.max(1, Math.sqrt((LITE_GPU ? 2200000 : 4200000) / (w * h)));
          const pixelRatio = Math.min(window.devicePixelRatio || 1, LITE_GPU ? 1.5 : 2, pixelBudgetRatio);
          if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
          renderer.setSize(w, h);
          camera.aspect = aspect;

          // Sleek wide rectangular Hannibal study framing: full 31.6×12.8 executive desk, giant brass lamp, Will's clock & stag window
          STUDIO_FOV = aspect < 0.82 ? 64 : 50;
          const narrowScale = aspect < 1.48 ? Math.min(1.45, 1.48 / Math.max(aspect, 0.55)) : 1.0;
          baseCamY = 25.0 * narrowScale;
          studioHomeTarget.set(0, 0.35, -1.8);
          studioHomePosition.set(0, 15.2 * narrowScale, 23.6 * narrowScale);

          archiveCameraPose = getArchiveCameraPose();
          camera.far = Math.max(130, baseCamY + 95, archiveCameraPose.distance + 95);
          const progress = archiveTransition ? archiveTransition.progress : (viewState === "studio" ? 0 : 1);
          applyArchiveProgress(progress);
          refreshCanvasRect();
        }
        updateResponsiveFraming();

        /* ------------------------------------------------------------------------
           12. LIGHTING PRESETS (CANDLELIGHT DEFAULT) & INTERACTION
           ------------------------------------------------------------------------ */
        // Vivid Midnight-Blue Room (0 streaks on desk!) + Cozy Warm Honey Reading Lamp (Screenshot 1347 feel!)
        const LIGHTING_PRESETS = [
          {
            id: "reading", lampOn: true, label: "Lamp On", cls: "lamp-on",
            exposure: 0.66, keyInt: 0.05, keyColor: 0x5c90dc,
            skyColor: 0x3564b5, groundColor: 0x12060a, hemiInt: 0.09,
            spotInt: 2.95, spotColor: 0xffb252, spotAngle: Math.PI / 3.1, spotPen: 0.85,
            bulbInt: 0.62, coneOp: 0.07,
            moonInt: 4.5, moonColor: 0x8a6d8e, wallL: 3.8, wallR: 3.8,
            winTint: 0xe6bfc8, beamOp: 0.10, fogHex: 0x071124,
            filter: "contrast(1.12) saturate(1.04) brightness(0.95)", fade: 0.0
          },
          {
            id: "night", lampOn: false, label: "Lamp Off", cls: "lamp-off",
            exposure: 0.60, keyInt: 0.04, keyColor: 0x4c7cc8,
            skyColor: 0x2d58a2, groundColor: 0x0e0407, hemiInt: 0.07,
            spotInt: 0.0, spotColor: 0xffb252, spotAngle: Math.PI / 3.1, spotPen: 0.85,
            bulbInt: 0.0, coneOp: 0.0,
            moonInt: 4.3, moonColor: 0x7d6182, wallL: 3.5, wallR: 3.5,
            winTint: 0xdcb4be, beamOp: 0.10, fogHex: 0x060d1c,
            filter: "contrast(1.12) saturate(1.04) brightness(0.92)", fade: 0.0
          }
        ];
        let presetIdx = 1; // Starts dark with Lamp Off

        const MODE_EXTRA = {
          reading: { bg: 0x060e1f, tint: 0.40, moteOp: 0.42, moteSize: 0.11 },
          night:   { bg: 0x050b18, tint: 0.48, moteOp: 0.12, moteSize: 0.10 }
        };

        function applyPreset(p) {
          document.body.classList.remove("lighting-morning", "lighting-night", "lighting-reading");
          document.body.classList.add("lighting-" + p.id);
          const x = MODE_EXTRA[p.id];
          scene.background.setHex(x.bg);
          if (scene.fog) scene.fog.color.setHex(p.fogHex);
          document.getElementById("night-tint").style.opacity = x.tint;
          moteMat.opacity = x.moteOp;
          moteMat.size = x.moteSize;
          lightingToggle.className = p.cls;
          lightingToggle.setAttribute("aria-pressed", p.lampOn ? "true" : "false");
          lightingLabel.textContent = p.label;
          renderer.toneMappingExposure = p.exposure;
          keyLight.color.setHex(p.keyColor);
          lampSpot.color.setHex(p.spotColor);
          lampSpot.angle = p.spotAngle;
          lampSpot.penumbra = p.spotPen;
          hemiLight.color.setHex(p.skyColor);
          hemiLight.groundColor.setHex(p.groundColor);
          hemiLight.intensity = p.hemiInt;
          canvas.style.filter = p.filter;
          document.getElementById("print-fade").style.opacity = p.fade;
          if (hannibalStudyRefs) {
            hannibalStudyRefs.moonFlood.intensity = p.moonInt;
            hannibalStudyRefs.moonFlood.color.setHex(p.moonColor);
            if (hannibalStudyRefs.wallWashLeft)  hannibalStudyRefs.wallWashLeft.intensity  = p.wallL;
            if (hannibalStudyRefs.wallWashRight) hannibalStudyRefs.wallWashRight.intensity = p.wallR;
            hannibalStudyRefs.baseWinColor.setHex(p.winTint);
            hannibalStudyRefs.windowExteriorMat.color.setHex(p.winTint);
            hannibalStudyRefs.beamMat.opacity = p.beamOp;
          }
        }
        applyPreset(LIGHTING_PRESETS[presetIdx]);
        lightingToggle.addEventListener("click", () => {
          presetIdx = presetIdx === 0 ? 1 : 0;
          applyPreset(LIGHTING_PRESETS[presetIdx]);
        });

        function pickCluster(clientX, clientY) {
          const rect = canvas.getBoundingClientRect();
          pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(hitMeshes, false);
          return hits.length ? hits[0].object.userData.discIndex : -1;
        }

        function pickDeskLamp(clientX, clientY) {
          if (!lampHitMeshes.length) return false;
          const rect = canvas.getBoundingClientRect();
          pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNdc, camera);
          return raycaster.intersectObjects(lampHitMeshes, false).length > 0;
        }

        /* ------------------------------------------------------------------------
           13. CONTINUOUS STUDIO ROUTER — ONE SCENE, ONE CAMERA, ONE RENDERER
           ------------------------------------------------------------------------ */
        let dossierViewerInstance = null;

        function setBodyViewClass(mode) {
          document.body.classList.remove("in-studio", "in-archive", "in-dossier");
          document.body.classList.add("in-" + mode);
        }
        setBodyViewClass("studio");

        function getDossierViewer() {
          if (!dossierViewerInstance) {
            dossierViewerInstance = createOpenDossierViewer(closeDossierToDrawer, closeDossierToStudio);
          }
          return dossierViewerInstance;
        }

        function getArchiveCameraPose() {
          const tanHalf = Math.tan(THREE.MathUtils.degToRad(ARCHIVE_FOV) * 0.5);
          const distance = Math.max(7.7, (CAB_W / 0.78) / camera.aspect) / (2 * tanHalf);
          const pitch = THREE.MathUtils.degToRad(36);
          const target = new THREE.Vector3(0, 0.5, -0.1).add(archiveOrigin);
          const position = target.clone().add(new THREE.Vector3(0, distance * Math.cos(pitch), distance * Math.sin(pitch)));
          return { position, target, distance };
        }

        function smoothArchiveStep(value) {
          const t = clamp(value, 0, 1);
          return t * t * t * (t * (6 * t - 15) + 10);
        }

        function applyArchiveProgress(progress) {
          const cameraProgress = smoothArchiveStep(progress);
          // Aim at the drawer before its front reaches the edge of the frame.
          drawerSlide = smoothArchiveStep((progress - 0.14) / 0.86);
          const zoomProgress = smoothArchiveStep((progress - 0.18) / 0.82);
          camera.position.lerpVectors(studioHomePosition, archiveCameraPose.position, cameraProgress);
          cameraLookTarget.lerpVectors(studioHomeTarget, archiveCameraPose.target, cameraProgress);
          camera.fov = THREE.MathUtils.lerp(STUDIO_FOV, ARCHIVE_FOV, zoomProgress);
          camera.updateProjectionMatrix();
          camera.lookAt(cameraLookTarget);
          drawerAssembly.tray.position.z = THREE.MathUtils.lerp(DRAWER_CLOSED_Z, DRAWER_OPEN_Z, drawerSlide);
          drawerAssembly.light.intensity = THREE.MathUtils.lerp(0.0, 1.85, drawerSlide);
        }

        function updateArchiveTransition(dt) {
          if (!archiveTransition) return;
          const transition = archiveTransition;
          const next = clamp(transition.progress + transition.direction * dt / ARCHIVE_TRANSITION_SECONDS, 0, 1);
          const finished = Math.abs(next - transition.end) < 0.000001;
          transition.progress = finished ? transition.end : next;
          applyArchiveProgress(transition.progress);

          if (finished) {
            archiveTransition = null;
            viewState = transition.end === 1 ? "archive" : "studio";
            if (viewState === "studio") activeIdx = -1;
            setBodyViewClass(viewState);
          }
        }

        function finishFolderReturn(entry) {
          drawerAssembly.tray.attach(entry.root);
          entry.root.position.copy(entry.basePosition);
          entry.root.scale.copy(entry.baseScale);
          entry.root.rotation.set(0, entry.data.rotY || 0, 0);
          entry.lidPivot.rotation.z = 0;
          entry.liftGroup.position.set(0, 0, 0);
          entry.liftGroup.rotation.x = 0;
          entry.shadowMat.opacity = 0.36;
          selectedFolderEntry = null;
          folderMotion = null;
        }

        const dossierTransform = document.getElementById("dossier-transform");
        const projectedLeaf = document.getElementById("spread-flip-leaf");
        const leafPose = new THREE.Matrix4();
        const leafToScreen = new THREE.Matrix4();
        const leafReverse = new THREE.Matrix4();
        const sheetToFolder = new THREE.Matrix4().set(
          DOSSIER_SHEET_W * 2 / DOSSIER_WIDTH_PX, 0, 0, -DOSSIER_SHEET_W * 1.5,
          0, 0, DOSSIER_SHEET_W * 2 / DOSSIER_WIDTH_PX, 0.044,
          0, DOSSIER_SHEET_H / DOSSIER_HEIGHT_PX, 0, -DOSSIER_SHEET_H * 0.5,
          0, 0, 0, 1
        );
        const folderToScreen = new THREE.Matrix4();
        const clipToScreen = new THREE.Matrix4();
        const cameraForward = new THREE.Vector3();
        const cameraRight = new THREE.Vector3();
        const cameraUp = new THREE.Vector3();
        const fittedFolderCenter = new THREE.Vector3();
        const routeRotation = new THREE.Euler(0.46, 0, 0);
        let lastDossierMatrix = "";

        function getFolderCenter(panX = 0, panY = 0) {
          const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
          const distance = Math.max(
            DOSSIER_SHEET_H / 0.73,
            (DOSSIER_SHEET_W * 2 + 0.30) / (0.88 * camera.aspect)
          ) / (2 * tanHalfFov);
          const unitsPerPixel = distance * 2 * tanHalfFov / Math.max(window.innerHeight, 1);
          camera.getWorldDirection(cameraForward);
          cameraRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
          cameraUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
          return fittedFolderCenter.copy(camera.position)
            .addScaledVector(cameraForward, distance)
            .addScaledVector(cameraRight, panX * unitsPerPixel)
            .addScaledVector(cameraUp, -panY * unitsPerPixel);
        }

        function placePresentedFolder(entry, unfolded, zoom = 1, panX = 0, panY = 0) {
          entry.root.position.copy(getFolderCenter(panX, panY));
          // The right page is the model origin. Move it half a leaf over as the left cover opens.
          entry.root.position.x += DOSSIER_SHEET_W * 0.5 * unfolded * zoom;
          entry.root.rotation.copy(routeRotation);
          entry.root.scale.setScalar(zoom);
          entry.lidPivot.rotation.z = Math.PI * unfolded;
        }

        function projectMovingPage(turn) {
          const c = Math.cos(turn.angle);
          const s = Math.sin(turn.angle);
          // Turn about the printed spine in folder coordinates, then reuse the live camera projection.
          leafPose.set(
            c, 0, s, turn.spineX,
            0, 1, 0, turn.topY,
            -s, 0, c, 0,
            0, 0, 0, 1
          );
          leafToScreen.copy(folderToScreen).multiply(leafPose);
          const m = leafToScreen.elements;
          // A positive projected winding means the front is facing the camera.
          const winding = m[0] * (m[5] * m[15] - m[13] * m[7])
            - m[4] * (m[1] * m[15] - m[13] * m[3])
            + m[12] * (m[1] * m[7] - m[5] * m[3]);
          if (Math.abs(winding) < Math.abs(m[15] ** 3) * 0.00001) {
            projectedLeaf.style.visibility = "hidden";
            return;
          }
          const front = winding > 0;
          if (!front) {
            leafReverse.set(-1, 0, 0, turn.width, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            leafToScreen.multiply(leafReverse);
          }
          const face = front ? "front" : "back";
          if (projectedLeaf.dataset.face !== face) projectedLeaf.dataset.face = face;
          projectedLeaf.style.transform = `matrix3d(${leafToScreen.elements.map((value) => value.toFixed(9)).join(",")})`;
          projectedLeaf.style.visibility = "visible";
        }

        function projectDossierPages(entry, turn = null) {
          const halfW = window.innerWidth * 0.5;
          const halfH = window.innerHeight * 0.5;
          // Compose the same world, view and projection transforms used to draw the folder.
          clipToScreen.set(
            halfW, 0, 0, halfW,
            0, -halfH, 0, halfH,
            0, 0, 1, 0,
            0, 0, 0, 1
          );
          camera.updateMatrixWorld();
          entry.liftGroup.updateWorldMatrix(true, false);
          folderToScreen.copy(clipToScreen)
            .multiply(camera.projectionMatrix)
            .multiply(camera.matrixWorldInverse)
            .multiply(entry.liftGroup.matrixWorld)
            .multiply(sheetToFolder);
          const matrix = `matrix3d(${folderToScreen.elements.map((value) => value.toFixed(9)).join(",")})`;
          if (matrix !== lastDossierMatrix) {
            dossierTransform.style.transform = matrix;
            lastDossierMatrix = matrix;
          }
          if (turn) projectMovingPage(turn);
        }

        function animateSelectedFolderHome(entry, now, onDone) {
          drawerAssembly.tray.updateWorldMatrix(true, false);
          const targetPosition = entry.basePosition.clone().applyMatrix4(drawerAssembly.tray.matrixWorld);
          folderMotion = {
            mode: "return", entry, start: now, duration: 1060,
            fromPosition: entry.root.position.clone(), toPosition: targetPosition,
            fromScale: entry.root.scale.clone(), toScale: entry.baseScale.clone(),
            fromRotation: entry.root.rotation.clone(),
            toRotation: new THREE.Euler(0, entry.data.rotY || 0, 0),
            onDone
          };
        }

        function openDossierFromDrawer(folderId, categoryId) {
          if (viewState !== "archive" || folderMotion || !drawerAssembly) return;
          const entry = archiveFolderEntries.find((item) => item.data.folderId === folderId);
          if (!entry) return;
          selectedFolderEntry = entry;
          viewState = "extracting-folder";
          hoveredFolderIdx = -1;
          canvas.style.cursor = "default";
          drawerAssembly.tray.updateMatrixWorld(true);
          scene.attach(entry.root);
          entry.root.updateMatrixWorld(true);
          const fromPosition = entry.root.position.clone();
          // Start from the visible hover pose when the dossier is selected.
          fromPosition.add(entry.liftGroup.position);
          entry.root.position.copy(fromPosition);
          entry.liftGroup.position.set(0, 0, 0);
          entry.root.rotation.x = entry.liftGroup.rotation.x;
          entry.liftGroup.rotation.x = 0;
          const fromScale = entry.root.scale.clone();
          folderMotion = {
            mode: "extract", entry, start: performance.now(), duration: 1160,
            fromPosition, fromScale,
            toScale: entry.baseScale.clone(),
            fromRotation: entry.root.rotation.clone(), toRotation: routeRotation
          };
          window.dispatchEvent(new CustomEvent("graphic-archive:folder-open", { detail: { folderId, categoryId } }));
        }

        window.openFolder = openDossierFromDrawer;

        function startFolderReturn(goToStudio) {
          if (viewState !== "dossier" || !selectedFolderEntry) return;
          const viewer = getDossierViewer();
          const { zoom, panX, panY } = viewer.updatePose(0);
          viewer.beginFold();
          viewState = "returning-folder";
          folderMotion = {
            mode: "fold", entry: selectedFolderEntry, start: performance.now(), duration: 690,
            zoom, panX, panY,
            onDone() {
              viewState = "archive";
              setBodyViewClass("archive");
              if (goToStudio) closeDiscipline();
            }
          };
        }

        function closeDossierToDrawer() { startFolderReturn(false); }
        function closeDossierToStudio() { startFolderReturn(true); }

        function openDiscipline(idx) {
          if (viewState !== "studio" || idx < 0 || idx >= clusterEntries.length || !clusterEntries[idx]) return;
          viewState = "opening-drawer";
          activeIdx = idx;
          hoveredIdx = -1;
          canvas.style.cursor = "default";
          archiveTransition = { progress: 0, direction: 1, end: 1 };
        }

        function closeDiscipline() {
          if (folderMotion || (viewState !== "archive" && viewState !== "opening-drawer")) return;
          const progress = archiveTransition ? archiveTransition.progress : 1;
          viewState = "closing-drawer";
          hoveredFolderIdx = -1;
          canvas.style.cursor = "default";
          archiveTransition = { progress, direction: -1, end: 0 };
        }

        document.getElementById("drawer-return-studio").addEventListener("click", () => closeDiscipline());

        function pickArchiveFolder(clientX, clientY) {
          if (activeIdx === 1 || activeIdx === 3 || activeIdx === 4) return -1;
          if (drawerSlide < 0.85 || !archiveFolderHitMeshes.length) return -1;
          const rect = canvas.getBoundingClientRect();
          pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(archiveFolderHitMeshes, false);
          return hits.length ? hits[0].object.userData.folderIdx : -1;
        }

        let pendingMoveEv = null, moveRaf = 0;
        const flushPointerMove = () => {
          moveRaf = 0;
          const e = pendingMoveEv;
          if (!e || !studioRunning) return;
          const rect = cachedCanvasRect || refreshCanvasRect();
          if (rect.width > 0 && rect.height > 0) {
            parallaxTarget.x = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
            parallaxTarget.y = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
          }
          if (archiveTransition || folderMotion) return;
          if (viewState === "studio") {
            hoveredIdx = pickCluster(e.clientX, e.clientY);
            const onLamp = hoveredIdx === -1 && pickDeskLamp(e.clientX, e.clientY);
            canvas.style.cursor = (hoveredIdx !== -1 || onLamp) ? "pointer" : "default";
          } else if (viewState === "archive") {
            hoveredFolderIdx = pickArchiveFolder(e.clientX, e.clientY);
            canvas.style.cursor = hoveredFolderIdx !== -1 || photoReel.pick(e) ? "pointer" : "default";
          }
        };
        canvas.addEventListener("pointermove", (e) => {
          pendingMoveEv = e;
          if (!moveRaf && studioRunning) moveRaf = requestAnimationFrame(flushPointerMove);
        }, { passive: true });

        canvas.addEventListener("pointerleave", () => {
          hoveredIdx = -1;
          hoveredFolderIdx = -1;
          parallaxTarget.x = 0;
          parallaxTarget.y = 0;
          canvas.style.cursor = "default";
        });

        canvas.addEventListener("click", (e) => {
          if (archiveTransition || folderMotion) return;
          if (viewState === "studio") {
            const idx = pickCluster(e.clientX, e.clientY);
            if (idx !== -1) openDiscipline(idx);
            else if (pickDeskLamp(e.clientX, e.clientY)) {
              presetIdx = presetIdx === 0 ? 1 : 0;
              applyPreset(LIGHTING_PRESETS[presetIdx]);
            }
          } else if (viewState === "archive") {
            const folderIdx = pickArchiveFolder(e.clientX, e.clientY);
            if (folderIdx !== -1) {
              const entry = archiveFolderEntries[folderIdx];
              openDossierFromDrawer(entry.data.folderId, entry.data.categoryId);
            }
          }
        });

        document.querySelectorAll("[data-disc]").forEach((btn) => {
          btn.addEventListener("click", () => openDiscipline(Number(btn.dataset.disc)));
        });
        document.querySelectorAll("[data-sr-folder]").forEach((btn) => {
          btn.addEventListener("click", () => openDossierFromDrawer(btn.dataset.srFolder, btn.dataset.srCategory));
        });

        window.addEventListener("keydown", (e) => {
          if (viewState === "dossier") {
            if (e.key === "Escape") {
              if (dossierViewerInstance && dossierViewerInstance.isLightboxOpen()) dossierViewerInstance.closeLightbox();
              else closeDossierToDrawer();
            } else if (dossierViewerInstance) {
              dossierViewerInstance.handleKey(e);
            }
          } else if (e.key === "Escape") {
            closeDiscipline();
          }
        });

        window.addEventListener("resize", () => {
          updateResponsiveFraming();
          if (dossierViewerInstance) dossierViewerInstance.resize();
        }, { passive: true });

        /* ------------------------------------------------------------------------
           14. STUDIO REAL-TIME RENDER LOOP
           ------------------------------------------------------------------------ */
        function animate() {
          if (!studioRunning) return;
          studioRafId = requestAnimationFrame(animate);
          const dt = Math.min(clock.getDelta(), 0.05);
          const t = clock.elapsedTime;
          const now = performance.now();

          const curPreset = LIGHTING_PRESETS[presetIdx];
          lampLevel = damp(lampLevel, curPreset.lampOn ? 1.0 : 0.0, 14.0, dt);
          const flicker = 0.96 + Math.sin(t * 5.6) * 0.025 + Math.sin(t * 10.8) * 0.015;
          const activeSpot = LIGHTING_PRESETS[0].spotInt * lampLevel * flicker;
          const activeBulb = LIGHTING_PRESETS[0].bulbInt * lampLevel * flicker;
          lampSpot.intensity = activeSpot;
          coneMat.opacity = LIGHTING_PRESETS[0].coneOp * lampLevel;
          if (hannibalStudyRefs && hannibalStudyRefs.lampBulbGlow) {
            hannibalStudyRefs.lampBulbGlow.intensity = activeBulb;
          }

          if (hannibalLampMats) {
            hannibalLampMats.innerBrassMat.emissiveIntensity = 1.40 * lampLevel;
            hannibalLampMats.bulbMat.emissiveIntensity = 1.90 * lampLevel;
          }
          keyLight.intensity = curPreset.keyInt;

          updateArchiveTransition(dt);

          // Live 3D studio mouse parallax (zeroes smoothly when opening the archive drawer or viewing dossiers)
          if (viewState === "studio" && !archiveTransition && !folderMotion) {
            parallaxCurr.x = damp(parallaxCurr.x, parallaxTarget.x, 4.2, dt);
            parallaxCurr.y = damp(parallaxCurr.y, parallaxTarget.y, 4.2, dt);
            camera.position.set(
              studioHomePosition.x + parallaxCurr.x * 1.55,
              studioHomePosition.y - parallaxCurr.y * 0.65,
              studioHomePosition.z + Math.abs(parallaxCurr.x) * 0.25
            );
            cameraLookTarget.set(
              studioHomeTarget.x + parallaxCurr.x * 0.42,
              studioHomeTarget.y - parallaxCurr.y * 0.22,
              studioHomeTarget.z
            );
            camera.lookAt(cameraLookTarget);
          } else {
            parallaxCurr.x = damp(parallaxCurr.x, 0, 7.0, dt);
            parallaxCurr.y = damp(parallaxCurr.y, 0, 7.0, dt);
          }
          if (hannibalStudyRefs) {
            const sr = hannibalStudyRefs;
            const pCur = LIGHTING_PRESETS[presetIdx];

            // 1. Eerie fog drifting slowly across the stag silhouette outside the window
            if (sr.mistTex)  sr.mistTex.offset.x  = (t * 0.011) % 1;
            if (sr.mistTex2) sr.mistTex2.offset.x = (1 - ((t * 0.0075) % 1));
            // 2. Slow cold rain streaks creeping down the glass panes
            if (sr.rainStreakTex) sr.rainStreakTex.offset.y = (t * 0.032) % 1;
            // 3. Almost-imperceptible eerie breathing/looming scale on the stag outside
            if (sr.windowExterior) {
              const loom = 1.0 + Math.sin(t * 0.65) * 0.008;
              sr.windowExterior.scale.set(loom, loom, 1);
            }
            // 4. Occasional restrained distant cold storm flicker (every ~14-21s)
            let stormBoost = 0;
            if (t >= sr.nextFlashAt) {
              sr.flashEndAt = t + 0.52;
              sr.nextFlashAt = t + 14.5 + ((Math.sin(t * 7.3) * 0.5 + 0.5) * 7.5);
            }
            if (t < sr.flashEndAt) {
              const rem = (sr.flashEndAt - t) / 0.52;
              stormBoost = Math.max(0, Math.sin(rem * Math.PI * 3.0)) * rem * 0.65;
            }
            sr.windowExteriorMat.color.copy(sr.baseWinColor).multiplyScalar(1.0 + stormBoost * 0.85);
            sr.moonFlood.intensity = pCur.moonInt * (1.0 + stormBoost * 1.15);
            sr.beamMat.opacity = pCur.beamOp * (0.90 + Math.sin(t * 0.55) * 0.10 + stormBoost * 1.4);

            // 5. Will Graham's distorted wall clock — subtle uncanny ticking second hand
            if (sr.willClock && sr.willClock.secPivot) {
              const stepSec = Math.floor(t);
              const frac = t - stepSec;
              const tickAngle = -(stepSec + Math.min(1, frac * 6.5) * 0.12) * (Math.PI / 30);
              sr.willClock.secPivot.rotation.z = tickAngle;
            }
          }

          if (folderMotion) {
            const motion = folderMotion;
            const { entry } = motion;
            const p = clamp((now - motion.start) / motion.duration, 0, 1);
            const eased = easeInOutCubic(p);

            if (motion.mode === "extract" || motion.mode === "return") {
              const extracting = motion.mode === "extract";
              const destination = extracting ? getFolderCenter() : motion.toPosition;
              entry.root.position.lerpVectors(motion.fromPosition, destination, eased);
              entry.root.position.y += Math.sin(Math.PI * eased) * (extracting ? 0.62 : 0.30);
              entry.root.scale.lerpVectors(motion.fromScale, motion.toScale, eased);
              const from = motion.fromRotation;
              const to = motion.toRotation;
              entry.root.rotation.set(
                THREE.MathUtils.lerp(from.x, to.x, eased),
                THREE.MathUtils.lerp(from.y, to.y, eased),
                THREE.MathUtils.lerp(from.z, to.z, eased)
              );
              if (p >= 1) {
                if (extracting) {
                  const viewer = getDossierViewer();
                  viewer.open(entry.data.folderId);
                  viewer.setLidAngle(0);
                  setBodyViewClass("dossier");
                  folderMotion = { mode: "unfold", entry, start: now, duration: 840 };
                  projectDossierPages(entry);
                } else {
                  finishFolderReturn(entry);
                  if (motion.onDone) motion.onDone();
                }
              }
            } else {
              const opening = motion.mode === "unfold";
              const unfolded = opening ? eased : 1 - eased;
              const zoom = opening ? 1 : THREE.MathUtils.lerp(1, motion.zoom, unfolded);
              placePresentedFolder(entry, unfolded, zoom, opening ? 0 : motion.panX * unfolded, opening ? 0 : motion.panY * unfolded);
              const viewer = getDossierViewer();
              viewer.setLidAngle(entry.lidPivot.rotation.z);
              projectDossierPages(entry);
              if (p >= 1) {
                if (opening) {
                  viewState = "dossier";
                  folderMotion = null;
                  viewer.enableInteraction();
                } else {
                  viewer.close();
                  setBodyViewClass("archive");
                  animateSelectedFolderHome(entry, now, motion.onDone);
                }
              }
            }
          } else if (viewState === "dossier" && selectedFolderEntry) {
            const viewer = getDossierViewer();
            const { zoom, panX, panY } = viewer.updatePose(dt);
            placePresentedFolder(selectedFolderEntry, 1, zoom, panX, panY);
            projectDossierPages(selectedFolderEntry, viewer.advancePageTurn(dt));
          }

          const showPhotoControl = activeIdx === 3 && viewState === "archive" && drawerSlide >= .85;
          if (photoOpenButton.hidden !== !showPhotoControl) {
            photoOpenButton.hidden = !showPhotoControl;
            photoOpenButton.style.display = showPhotoControl ? "inline-flex" : "none";
          }
          if (!showPhotoControl) photoReel.opening = false;
          if (showPhotoControl && !reducedMotionMql.matches)
            photoReel.wheel.rotation.y += dt * (photoReel.opening ? 2.8 : .025);

          const showPaintControl = activeIdx === 4 && viewState === "archive" && drawerSlide >= .85;
          if (paintOpenButton.hidden !== !showPaintControl) {
            paintOpenButton.hidden = !showPaintControl;
            paintOpenButton.style.display = showPaintControl ? "inline-flex" : "none";
          }
          if (!showPaintControl) paintFolder.opening = false;
          paintFolder.lid.rotation.z = damp(paintFolder.lid.rotation.z, paintFolder.opening ? 1.10 : 0, 7, dt);

          clusterEntries.forEach((entry) => {
            const isHov = entry.index === hoveredIdx && viewState === "studio";
            const isSelected = entry.index === activeIdx && viewState !== "studio";
            const targetStackY = isHov ? 0.14 : 0.0;
            const targetCardY = entry.baseCardY + (isHov ? 0.09 : isSelected ? 0.22 : 0.0);
            const targetScale = isHov ? 1.57 : isSelected ? 1.545 : 1.52;

            entry.stackGroup.position.y = damp(entry.stackGroup.position.y, targetStackY, 10, dt);
            entry.stackGroup.scale.x = damp(entry.stackGroup.scale.x, targetScale, 10, dt);
            entry.stackGroup.scale.z = damp(entry.stackGroup.scale.z, targetScale, 10, dt);
            entry.cardGroup.position.y = damp(entry.cardGroup.position.y, targetCardY, 11, dt);
            entry.cardGroup.rotation.z = damp(entry.cardGroup.rotation.z, isSelected ? -0.028 : 0, 8, dt);

            // Brass L-brackets are completely hidden at rest (0.0) and fade in ONLY on hover
            const targetBracketOp = isHov ? 0.92 : 0.0;
            const expand = isHov ? 0.08 : 0.0;
            entry.bracketMat.opacity = damp(entry.bracketMat.opacity, targetBracketOp, 10, dt);
            entry.brackets.forEach((b) => {
              b.group.position.x = damp(b.group.position.x, b.baseX + b.sx * expand, 10, dt);
              b.group.position.z = damp(b.group.position.z, b.baseZ + b.sz * expand, 10, dt);
            });
          });

          archiveFolderEntries.forEach((entry, idx) => {
            const inDrawer = entry.root.parent === drawerAssembly.tray;
            const hovered = inDrawer && viewState === "archive" && idx === hoveredFolderIdx;
            entry.shadowMat.opacity = damp(entry.shadowMat.opacity, inDrawer ? (hovered ? 0.56 : 0.36) : 0, 10, dt);
            if (!inDrawer) return;
            entry.liftGroup.position.y = damp(entry.liftGroup.position.y, hovered ? 0.22 : 0, 10, dt);
            entry.liftGroup.position.z = damp(entry.liftGroup.position.z, hovered ? 0.14 : 0, 10, dt);
            entry.liftGroup.rotation.x = damp(entry.liftGroup.rotation.x, hovered ? -0.045 : 0, 9, dt);
          });

          if (hoveredIdx !== -1 && viewState === "studio") {
            const target = clusterEntries[hoveredIdx].root.position;
            hoverLight.position.x = damp(hoverLight.position.x, target.x, 8, dt);
            hoverLight.position.z = damp(hoverLight.position.z, target.z, 8, dt);
            hoverLight.intensity = damp(hoverLight.intensity, 0.45, 8, dt);
          } else {
            hoverLight.intensity = damp(hoverLight.intensity, 0, 8, dt);
          }

          const posAttr = moteGeo.attributes.position;
          for (let i = 0; i < moteCount; i++) {
            let x = posAttr.getX(i) - dt * 0.09;
            let z = posAttr.getZ(i) + Math.sin(t * 0.55 + moteSeeds[i]) * dt * 0.04;
            if (x < -3.2) x = 8.4;
            posAttr.setXYZ(i, x, posAttr.getY(i), z);
          }
          posAttr.needsUpdate = true;

          steamPuffs.forEach((p) => {
            const cycle = (t * 0.24 + p.phase) % 1;
            p.mesh.position.y = 0.72 + cycle * 0.65;
            p.mesh.scale.setScalar(0.65 + cycle * 0.75);
            p.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.2;
          });

          if (uxDrawerStep) uxDrawerStep();
          renderer.render(scene, camera);
        }

        // Smart GPU Power Manager: pauses heavy 3D studio render whenever an overlay modal or another browser tab is active
        function isAnyOverlayActive() {
          if (document.hidden) return true;
          const ux = document.getElementById("ux");
          if (ux && ux.classList.contains("on")) return true;
          const ex = document.getElementById("exhibition-backdrop");
          if (ex && ex.classList.contains("visible")) return true;
          const art = document.querySelector("[data-artshow-host]");
          if (art && art.style.display && art.style.display !== "none") return true;
          const ct = document.getElementById("contact-dialog");
          if (ct && ct.open) return true;
          const pt = document.getElementById("chroma-paint-archive");
          if (pt && pt.shadowRoot && pt.shadowRoot.querySelector("dialog[open]")) return true;
          const ph = document.getElementById("photography-screening-room");
          if (ph && ph.shadowRoot && ph.shadowRoot.querySelector("dialog[open]")) return true;
          return false;
        }
        function syncStudioPower() {
          const shouldRun = !isAnyOverlayActive();
          if (shouldRun && !studioRunning) {
            studioRunning = true;
            clock.getDelta();
            animate();
          } else if (!shouldRun && studioRunning) {
            studioRunning = false;
            if (studioRafId) { cancelAnimationFrame(studioRafId); studioRafId = null; }
          }
        }
        window.__syncStudioPower = syncStudioPower;
        document.addEventListener("visibilitychange", syncStudioPower);
        window.addEventListener("studio:overlay-change", syncStudioPower);
        window.addEventListener("paint-archive:open", () => setTimeout(syncStudioPower, 30));
        window.addEventListener("paint-archive:close", syncStudioPower);
        window.addEventListener("photography-archive:open", () => setTimeout(syncStudioPower, 30));
        window.addEventListener("photography-archive:close", syncStudioPower);

        loader.classList.add("done");
        animate();
      }

      /* ==========================================================================
         RESILIENT THREE.JS r128 LOADER
         ========================================================================== */
      const CDN_URLS = [
        "assets/vendor/three.r128.min.js",
        "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
        "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
        "https://unpkg.com/three@0.128.0/build/three.min.js"
      ];
      let studioBootStarted = false;

      function startStudio() {
        if (studioBootStarted) return;
        studioBootStarted = true;
        bootStudio().catch((err) => {
          console.error("Studio startup failed:", err);
          showError("The studio could not start: " + (err && err.message ? err.message : "unknown startup error"));
        });
      }

      function loadThree(idx) {
        if (window.THREE) {
          startStudio();
          return;
        }
        if (idx >= CDN_URLS.length) {
          showError("Three.js could not be loaded (local copy and CDNs failed). Check the network connection and reload.");
          return;
        }

        const status = document.querySelector(".loader-sub");
        if (status) status.textContent = `Loading the 3D engine · source ${idx + 1} of ${CDN_URLS.length}`;

        const script = document.createElement("script");
        let settled = false;
        const timeout = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          script.remove();
          loadThree(idx + 1);
        }, 8000);

        script.src = CDN_URLS[idx];
        script.async = true;
        script.onload = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeout);
          if (window.THREE) startStudio();
          else loadThree(idx + 1);
        };
        script.onerror = () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeout);
          script.remove();
          loadThree(idx + 1);
        };
        document.head.appendChild(script);
      }

      window.addEventListener("error", (event) => {
        if (!event.message) return;
        console.error("Studio runtime error:", event.error || event.message);
        showError("Studio runtime error: " + event.message);
      });
      window.addEventListener("unhandledrejection", (event) => {
        const reason = event.reason;
        const message = reason && reason.message ? reason.message : String(reason || "unknown error");
        console.error("Studio runtime rejection:", reason);
        showError("Studio startup error: " + message);
      });

      // This script sits at the end of the document, so start as soon as the DOM is ready.
      // Do not block the 3D scene on remote font or other page-load resources.
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => loadThree(0), { once: true });
      } else {
        loadThree(0);
      }
    })();
}
