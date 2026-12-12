import { test } from "@playwright/test";
import { sayfaKontrol } from "./yardimci";

const ALANLAR = ["yapay-zeka", "egitmen-egitimleri", "robotik-stem"];
const YOLLAR = ["/", "/egitimler", "/python", "/egitmen", "/hakkimizda", "/sss", "/iletisim", "/gizlilik", "/ucretsiz-dersler", "/hangi-egitim", "/baglantilar", ...ALANLAR.map((a) => `/egitimler/${a}`)];

for (const yol of YOLLAR) {
  test(`web ${yol}: 200, tek h1, title, og:image, konsol temiz`, async ({ page }) => {
    await sayfaKontrol(page, yol);
  });
}

test("web: olmayan sayfa 404 döner", async ({ page }) => {
  const r = await page.goto("/bu-sayfa-yok-123");
  test.expect(r?.status()).toBe(404);
});
