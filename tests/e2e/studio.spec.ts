import { test, expect } from "@playwright/test";

test.describe("Graphic World Studio", () => {
  test("mounts the 3D studio iframe and opens the RAG concierge", async ({ page }) => {
    await page.goto("/");

    const frame = page.locator('iframe[src="/studio.html"]');
    await expect(frame).toBeVisible();

    await page.getByRole("button", { name: /open studio ai concierge/i }).click();
    await expect(page.getByRole("dialog", { name: /studio rag concierge/i })).toBeVisible();

    await page.getByRole("button", { name: /compare keymode/i }).click();
    await expect(page.getByText(/Keymode/i).first()).toBeVisible();
  });

  test("serves both Keymode dark and light standalone prototypes", async ({ request }) => {
    const dark = await request.get("/games/keymode/dark.html");
    const light = await request.get("/games/keymode/light.html");
    expect(dark.ok()).toBe(true);
    expect(light.ok()).toBe(true);
  });

  test("concierge endpoint responds with grounded RAG text", async ({ request }) => {
    const res = await request.post("/api/concierge", {
      data: {
        messages: [{ role: "user", content: "What is Keymode?" }],
      },
    });
    expect(res.ok()).toBe(true);
    const body = await res.text();
    expect(body.toLowerCase()).toContain("keymode");
  });
});
