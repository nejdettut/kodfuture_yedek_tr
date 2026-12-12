import { expect, test } from "@playwright/test";

test("web /hangi-egitim: test sonuca kadar tıklanır", async ({ page }) => {
  await page.goto("/hangi-egitim");
  await page.getByRole("button", { name: "Öğretmenim" }).click();
  await expect(page.getByText("Soru 2 / 3")).toBeVisible();
  await page.getByRole("button", { name: "Kod yazmayı sıfırdan öğrenmek" }).click();
  await expect(page.getByText("Soru 3 / 3")).toBeVisible();
  await page.getByRole("button", { name: "Hiç yazmadım" }).click();
  await expect(page.getByText("Sana en uygun yol")).toBeVisible();
  await expect(page.getByRole("button", { name: "Testi yeniden çöz" })).toBeVisible();
});

test("web: mobilde (390px) üst menü açılır", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const mobil = page.getByRole("navigation", { name: "Mobil menü" });
  await expect(mobil).toBeHidden();
  await page.getByLabel("Menüyü aç").click();
  await expect(mobil).toBeVisible();
  await expect(mobil.getByRole("link").first()).toBeVisible();
});

test.describe("bekleme listesi formu", () => {
  test("onay kutusu zorunlu; form Supabase'e gitmeden başarı mesajı gösterir", async ({ page }) => {
    const istekler: string[] = [];
    // Gerçek Supabase'e ASLA gitmesin.
    await page.route("**/rest/v1/**", async (route) => {
      istekler.push(route.request().url());
      await route.fulfill({ status: 201, body: "" });
    });
    await page.goto("/egitimler/yapay-zeka");

    const onay = page.getByRole("checkbox");
    await expect(onay).toHaveAttribute("required", "");
    const eposta = page.getByLabel("E-posta adresin");
    await eposta.fill("test@example.com");
    await expect(page.getByRole("button", { name: "Haber ver" })).toBeDisabled();
    expect(istekler).toHaveLength(0);

    await onay.check();
    await page.getByRole("button", { name: "Haber ver" }).click();
    await expect(page.getByRole("status")).toContainText("Tamam!");
    expect(istekler).toHaveLength(1);
    expect(istekler[0]).toContain("/rest/v1/bekleme_listesi");
  });
});
