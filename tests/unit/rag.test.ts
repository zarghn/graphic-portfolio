import { describe, expect, it } from "vitest";
import { buildOfflineAnswer, matchSmallTalk, retrieveContext } from "@/lib/rag/retriever";

describe("portfolio RAG retriever & small talk", () => {
  it("responds in English to greetings & farewells", () => {
    expect(matchSmallTalk("hello!")).toMatch(/welcome/i);
    expect(matchSmallTalk("bye")).toMatch(/goodbye/i);
    expect(matchSmallTalk("thanks")).toMatch(/welcome/i);
  });

  it("ranks Keymode first for dual art direction queries", () => {
    const hits = retrieveContext("Compare Keymode dark and light Persian RTL art direction");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].doc.id).toBe("keymode");
  });

  it("retrieves Graphic Design brands and campaigns", () => {
    const cafeHits = retrieveContext("Kaaf & Koki cafe brochure campaign");
    expect(cafeHits[0].doc.id).toBe("kaaf-koki-cafe");

    const homaHits = retrieveContext("Homa Shoes packaging identity");
    expect(homaHits[0].doc.id).toBe("homa-shoes");
  });

  it("covers Paint and Photography queries", () => {
    const photoHits = retrieveContext("40 photographs screening room");
    expect(photoHits[0].doc.id).toBe("photography-reel");

    const paintHits = retrieveContext("Crimson Gaze digital painting");
    expect(paintHits[0].doc.id).toBe("digital-painting");
  });

  it("produces clean English answers without an external API key", () => {
    const hits = retrieveContext("graphic design branding projects");
    const reply = buildOfflineAnswer("graphic design branding projects", hits);
    expect(reply).toMatch(/Graphic Design/i);
  });
});
