// Yeni kayıt bildirimi: bekleme_listesi ve ders_geri_bildirim tablolarına eklenen her satır için sahibine e-posta gönderir.
// Çağıran: veritabanı tetikleyicisi (pg_net) veya Supabase Database Webhook (INSERT yükü).
// Gizli değerler (Supabase > Edge Functions > Secrets): WEBHOOK_SECRET, RESEND_API_KEY, BILDIRIM_EPOSTA, BILDIRIM_GONDEREN.
// Dağıtım: `supabase functions deploy yeni-kayit-bildirim --no-verify-jwt` (kimlik doğrulaması WEBHOOK_SECRET ile yapılır).
// Gizlilik: e-posta adresi ve görüş metni günlüğe (console.*) YAZILMAZ.

type Kayit = Record<string, unknown>;
interface WebhookYuku {
  type?: string;
  table?: string;
  schema?: string;
  record?: Kayit;
}

const json = (govde: unknown, status = 200) =>
  new Response(JSON.stringify(govde), { status, headers: { "Content-Type": "application/json" } });

/** Sabit süreli karşılaştırma (zamanlama saldırısına karşı). */
function esit(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let fark = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) fark |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return fark === 0;
}

/** Tek satıra indirger ve keser (konu satırına/başlığa satır sonu sızmasın). */
function tek(v: unknown, en = 200): string {
  return String(v ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, en);
}

function mesajHazirla(tablo: string, r: Kayit): { konu: string; metin: string } | null {
  if (tablo === "bekleme_listesi") {
    return {
      konu: "Kodfuture: bekleme listesine yeni kayıt",
      metin: [
        "Bekleme listesine yeni biri katıldı.",
        "",
        `E-posta: ${tek(r.email)}`,
        `Alan: ${tek(r.alan)}`,
        `Kaynak sayfa: ${tek(r.kaynak) || "-"}`,
      ].join("\n"),
    };
  }
  if (tablo === "ders_geri_bildirim") {
    const gorus = String(r.gorus ?? "").trim().slice(0, 1500);
    return {
      konu: `Kodfuture: yeni ders geri bildirimi (${tek(r.puan, 3)}/5)`,
      metin: [
        "Bir derse yeni geri bildirim geldi.",
        "",
        `Ders: ${tek(r.ders_slug)}`,
        `Puan: ${tek(r.puan, 3)}/5`,
        `Görüş: ${gorus || "(yazılmadı)"}`,
        `Ad: ${tek(r.ad) || "(verilmedi)"}`,
        `Sitede paylaşım izni: ${r.paylasim_izni === true ? "evet" : "hayır"}`,
      ].join("\n"),
    };
  }
  return null;
}

Deno.serve(async (istek: Request): Promise<Response> => {
  if (istek.method !== "POST") return json({ hata: "yontem" }, 405);

  const sir = Deno.env.get("WEBHOOK_SECRET") ?? "";
  const gelen = istek.headers.get("x-webhook-secret") ?? "";
  if (!sir || !esit(gelen, sir)) return json({ hata: "yetkisiz" }, 401);

  const anahtar = Deno.env.get("RESEND_API_KEY");
  const alici = Deno.env.get("BILDIRIM_EPOSTA");
  const gonderen = Deno.env.get("BILDIRIM_GONDEREN") || "Kodfuture <bildirim@kodfuture.com>";
  if (!anahtar || !alici || !gonderen) return json({ hata: "yapilandirma-eksik" }, 500);

  let yuk: WebhookYuku;
  try {
    yuk = await istek.json();
  } catch {
    return json({ hata: "gecersiz-json" }, 400);
  }
  if (yuk.type !== "INSERT" || !yuk.table || !yuk.record) return json({ atlandi: true });

  const mesaj = mesajHazirla(yuk.table, yuk.record);
  if (!mesaj) return json({ atlandi: true });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${anahtar}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: gonderen, to: [alici], subject: mesaj.konu, text: mesaj.metin }),
    });
    if (!r.ok) {
      console.error("resend-hata", r.status); // yalnızca durum kodu; veri yok
      return json({ hata: "gonderilemedi" }, 502);
    }
    return json({ tamam: true });
  } catch {
    console.error("resend-baglanti-hatasi");
    return json({ hata: "gonderilemedi" }, 502);
  }
});
