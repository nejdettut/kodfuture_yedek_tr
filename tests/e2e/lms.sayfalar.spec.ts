import { expect, test } from "@playwright/test";
import { freeLessons } from "@kodfuture/content";
import { konsolHatalari, sayfaKontrol } from "./yardimci";

const KURS = "/kurslar/python-giris";
const DERSLER = [...freeLessons.map((l) => l.slug), "modul-2-giris"];

test("lms /: 200, tek h1, title, og:image", async ({ page }) => {
  await sayfaKontrol(page, "/");
});

test("lms kurs sayfası: 200, tek h1, title, og:image", async ({ page }) => {
  await sayfaKontrol(page, KURS);
});

for (const slug of DERSLER) {
  test(`lms ders ${slug}: 200, video ya da yayın yer tutucusu`, async ({ page }) => {
    const hatalar = konsolHatalari(page);
    const r = await page.goto(`${KURS}/ders/${slug}`);
    expect(r?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(0);
    const video = page.locator("iframe[src*='youtube']");
    const yer = page.getByText(/Video yakında|YouTube'da/);
    await expect(video.or(yer).first()).toBeVisible();
    expect(hatalar).toEqual([]);
  });
}

test("lms: 'Dersi tamamladım' ilerlemeyi localStorage'a yazar", async ({ page }) => {
  const slug = freeLessons[0].slug;
  await page.goto(`${KURS}/ders/${slug}`);
  await page.getByRole("button", { name: "Dersi tamamladım" }).click();
  await expect(page.getByText("Bu dersi tamamladın!")).toBeVisible();
  const kayit = await page.evaluate(() => localStorage.getItem("kf-ilerleme-v1"));
  expect(JSON.parse(kayit || "[]")).toContain(slug);
  await page.reload();
  await expect(page.getByText("Bu dersi tamamladın!")).toBeVisible();
});

test("lms /rozet: sayfa çizilir", async ({ page }) => {
  await sayfaKontrol(page, "/rozet");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("rozet");
});

test("lms: olmayan sayfa 404 döner", async ({ page }) => {
  const r = await page.goto("/bu-sayfa-yok-123");
  expect(r?.status()).toBe(404);
});
