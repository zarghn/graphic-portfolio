import { describe, expect, it } from "vitest";
import { KEYMODE_PALETTES, PROJECTS, contrastRatio } from "@/data/portfolio";

describe("portfolio catalog & accessibility tokens", () => {
  it("has unique project ids across the catalog", () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("meets WCAG AAA contrast for both Keymode dark and light primary text pairs", () => {
    const darkRatio = contrastRatio(KEYMODE_PALETTES.dark[0].hex, KEYMODE_PALETTES.dark[4].hex);
    const lightRatio = contrastRatio(KEYMODE_PALETTES.light[0].hex, KEYMODE_PALETTES.light[4].hex);
    expect(darkRatio).toBeGreaterThanOrEqual(7);
    expect(lightRatio).toBeGreaterThanOrEqual(7);
  });
});
