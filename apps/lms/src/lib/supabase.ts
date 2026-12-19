// Kodfuture Supabase projesi (eu-central-1). Yayımlanabilir anahtar tarayıcıda kullanılmak içindir; tablolar
// satır güvenliğiyle (RLS) korunur: ziyaretçi yalnızca kayıt EKLEYEBİLİR, okuyamaz/değiştiremez.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tzicmfqpqxrrbcljepvu.supabase.co";
const ANAHTAR = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_OCNYtGUNjcy8Gki3dtQPug_s1yDN-mR";

export type EklemeSonucu = "tamam" | "zaten-var" | "hata";

/** Bir tabloya tek satır ekler. Aynı e-posta ikinci kez gelirse "zaten-var" döner. */
export async function ekle(tablo: "bekleme_listesi" | "ders_geri_bildirim", satir: Record<string, unknown>): Promise<EklemeSonucu> {
  // Test sitesinde gerçek veritabanına yazılmaz ve bildirim e-postası gitmez; form başarılı görünür.
  if (process.env.KF_TEST === "1") {
    console.info(`[Kodfuture test] ${tablo} kaydı yapılmadı (test sitesi).`, satir);
    return "tamam";
  }
  try {
    const r = await fetch(`${URL_}/rest/v1/${tablo}`, {
      method: "POST",
      headers: { apikey: ANAHTAR, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(satir),
    });
    if (r.ok) return "tamam";
    if (r.status === 409) return "zaten-var";
    // Veritabanı yeni bir program adını (alan) henüz tanımıyorsa (CHECK kısıtı, 23514) kayıt kaybolmasın:
    // "genel" olarak yeniden dene, programı kaynak alanına yaz.
    if (tablo === "bekleme_listesi" && r.status === 400 && satir.alan && satir.alan !== "genel") {
      const hata = (await r.json().catch(() => null)) as { code?: string } | null;
      if (hata?.code === "23514") {
        return ekle(tablo, { ...satir, alan: "genel", kaynak: `${satir.kaynak ?? ""}|program:${String(satir.alan)}` });
      }
    }
    return "hata";
  } catch {
    return "hata";
  }
}
