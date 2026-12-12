import { expect, type Page } from "@playwright/test";

/** Üçüncü taraf / ağ kaynaklı gürültüyü (YouTube, analytics, Vercel) yok say. */
const YOKSAY = [/youtube/i, /googlevideo/i, /ytimg/i, /vercel/i, /_vercel/i, /Failed to load resource/i, /net::ERR/i, /favicon/i];

export function konsolHatalari(page: Page): string[] {
  const hatalar: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !YOKSAY.some((r) => r.test(m.text()))) hatalar.push(m.text());
  });
  page.on("pageerror", (e) => {
    if (!YOKSAY.some((r) => r.test(e.message))) hatalar.push(`pageerror: ${e.message}`);
  });
  return hatalar;
}

/** Sayfayı açar; 200, tek h1, title ve og:image doğrular; konsol hatalarını döndürür. */
export async function sayfaKontrol(page: Page, yol: string, { ogImage = true } = {}) {
  const hatalar = konsolHatalari(page);
  const r = await page.goto(yol, { waitUntil: "load" });
  expect(r?.status(), `${yol} durum kodu`).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  expect((await page.title()).trim().length, `${yol} title`).toBeGreaterThan(0);
  if (ogImage) await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await page.waitForTimeout(300);
  expect(hatalar, `${yol} konsol hataları`).toEqual([]);
}
