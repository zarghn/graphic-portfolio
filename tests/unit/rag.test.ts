import { describe, expect, it } from "vitest";
import { buildOfflineAnswer, matchSmallTalk, retrieveContext } from "@/lib/rag/retriever";

describe("portfolio RAG retriever & bilingual small talk", () => {
  it("responds warmly to Persian and English greetings & farewells", () => {
    expect(matchSmallTalk("سلام خوبی؟")).toContain("سلام");
    expect(matchSmallTalk("خداحافظ")).toContain("خداحافظ");
    expect(matchSmallTalk("hello!")).toMatch(/welcome/i);
    expect(matchSmallTalk("bye")).toMatch(/goodbye/i);
  });

  it("ranks Keymode first for dual art direction queries", () => {
    const hits = retrieveContext("Compare Keymode dark and light Persian RTL art direction");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].doc.id).toBe("keymode");
  });

  it("retrieves Graphic Design brands and campaigns in Persian & English", () => {
    const cafeHits = retrieveContext("کمپین کافه کاف و کوکی");
    expect(cafeHits[0].doc.id).toBe("kaaf-koki-cafe");

    const homaHits = retrieveContext("Homa Shoes packaging identity");
    expect(homaHits[0].doc.id).toBe("homa-shoes");
  });

  it("covers Paint and Photography queries", () => {
    const photoHits = retrieveContext("عکاسی ۴۰ فریم");
    expect(photoHits[0].doc.id).toBe("photography-reel");

    const paintHits = retrieveContext("Crimson Gaze digital painting");
    expect(paintHits[0].doc.id).toBe("digital-painting");
  });

  it("produces clean localized answers without an external API key", () => {
    const hits = retrieveContext("پروژه‌های گرافیکی چیا هستن؟");
    const reply = buildOfflineAnswer("پروژه‌های گرافیکی چیا هستن؟", hits);
    expect(reply).toContain("گرافیک");
  });
});
