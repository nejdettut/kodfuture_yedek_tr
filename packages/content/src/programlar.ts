// Kodfuture eğitim programları ve yayın sırası.
// Kaynak: "KODFUTURE — Eğitim Programları ve Stratejik Yol Haritası" (Nejdet, 10.12.2026; siteye 19.12.2026).
// Eğitmen Eğitimleri yol haritasında yok; Nejdet'in 19.12.2026 kararıyla 6. program olarak listede kalır.
// Site (kodfuture.com) ve Atölye (atolye.kodfuture.com) bu listeyi ortak kullanır.
import rustModulleri from "../data/rust/moduller.json";

export type ProgramDurum = "acik" | "planlandi" | "yakinda";

export type PlanliModul = { slug: string; title: string; topics: { no: number; title: string }[] };

export type Program = {
  slug: string;
  /** Yayın sırası (yol haritası) */
  sira: number;
  ad: string;
  /** Menü ve kartlar için kısa ad */
  kisaAd: string;
  /** Tek satır tanım */
  kisa: string;
  /** Programın Kodfuture içindeki rolü (yol haritası, bölüm 5) */
  rol: string;
  aciklama: string;
  kitle: string;
  durum: ProgramDurum;
  /** Yol haritasındaki geliştirme durumu, kullanıcıya gösterilen metin */
  durumMetni: string;
  hedefler: string[];
  konular: string[];
  /** Planlanmış müfredat (yalnız başlıklar; ders içeriği yok) */
  mufredat?: PlanliModul[];
  /** Bitirme projesi örnekleri */
  projeler?: string[];
  /** Atölyedeki kurs adresi (yalnız açık kurslar) */
  kursSlug?: string;
};

export const PROGRAMLAR: Program[] = [
  {
    slug: "python",
    sira: 1,
    ad: "Python ile Programlamaya Giriş",
    kisaAd: "Python",
    kisa: "Programlama mantığı, algoritmik düşünme ve Python'ın temelleri",
    rol: "Programlama temeli",
    aciklama:
      "Kodfuture'un temel yazılım eğitimi. Hiç kod yazmadıysan buradan başla: Python'ın temellerinden kendi web uygulamana kadar 8 modül; ilk modül ücretsiz.",
    kitle: "Yeni başlayan yetişkinler, üniversite öğrencileri ve öğretmenler",
    durum: "acik",
    durumMetni: "Şimdi açık · Modül 1 ücretsiz",
    hedefler: [
      "Programlama mantığını öğrenmek",
      "Algoritmik düşünme becerisi kazanmak",
      "Python dilinin temellerini öğrenmek",
      "Kendi programlarını geliştirmek",
    ],
    konular: [
      "Programlamaya giriş",
      "Değişkenler ve veri tipleri",
      "Operatörler",
      "Koşullu ifadeler",
      "Döngüler",
      "String ve veri yapıları",
      "Fonksiyonlar",
      "Hata yönetimi ve dosya işlemleri",
    ],
    kursSlug: "python-giris",
  },
  {
    slug: "yapay-zeka",
    sira: 2,
    ad: "Yapay Zekâ",
    kisaAd: "Yapay Zekâ",
    kisa: "Veri bilimi, makine öğrenmesi ve gerçek yapay zekâ projeleri",
    rol: "Akıllı sistemler geliştirme",
    aciklama:
      "Python eğitiminin devamı niteliğinde, uygulamalı yapay zekâ geliştirme programı. Yapay zekânın nasıl çalıştığını öğrenir, kendi modellerini ve projelerini geliştirirsin.",
    kitle: "Python temelini tamamlayanlar, üniversite öğrencileri ve öğretmenler",
    durum: "yakinda",
    durumMetni: "Python'dan sonra açılacak",
    hedefler: [
      "Yapay zekânın çalışma mantığını öğrenmek",
      "Veri bilimi ve makine öğrenmesi becerileri kazanmak",
      "Gerçek yapay zekâ projeleri geliştirmek",
    ],
    konular: [
      "Yapay zekâya giriş",
      "Python ile veri analizi",
      "NumPy ve Pandas",
      "Veri görselleştirme",
      "Makine öğrenmesi",
      "Denetimli ve denetimsiz öğrenme",
      "Derin öğrenme",
      "Sinir ağları",
      "Görüntü işleme",
      "Doğal dil işleme",
      "Yapay zekâ proje geliştirme",
      "Etik ve sorumlu yapay zekâ",
    ],
  },
  {
    slug: "rust",
    sira: 3,
    ad: "Rust ile Programlama ve Yapay Zekâ Mühendisliği",
    kisaAd: "Rust ve AI Mühendisliği",
    kisa: "Yüksek performanslı, güvenilir yazılım ve Rust ile yapay zekâ",
    rol: "Performanslı ve güvenilir yazılım",
    aciklama:
      "Python ve Yapay Zekâ eğitimlerinin ardından gelen ileri seviye program. Rust burada Python'ın alternatifi değil, yüksek performanslı ve güvenilir yazılım için tamamlayıcısıdır.",
    kitle: "Python bilen ve ileri seviyeye geçmek isteyen geliştiriciler",
    durum: "planlandi",
    durumMetni: "Müfredat hazır · 8 modül, 58 ders",
    hedefler: [
      "Rust programlama dilini öğrenmek",
      "Sistem programlama becerisi kazanmak",
      "Performanslı uygulamalar geliştirmek",
      "Python ve Rust entegrasyonunu öğrenmek",
      "Rust ekosistemindeki yapay zekâ teknolojilerini tanımak",
    ],
    konular: [
      "Sahiplik ve ödünç alma",
      "Struct, enum, trait",
      "Hata yönetimi ve Serde",
      "Tokio ve Axum ile web API",
      "Candle, Burn ve ONNX",
      "PyO3 ile Python entegrasyonu",
      "RAG sistemleri",
    ],
    mufredat: rustModulleri as PlanliModul[],
    projeler: [
      "Rust ile yerel yapay zekâ uygulaması (Candle / ONNX)",
      "Python ile eğitilmiş modeli veya hız kritik modülleri PyO3 ve Maturin ile Rust üzerinden çalıştırma",
      "Axum ve Tokio tabanlı yüksek performanslı yapay zekâ REST API servisi",
      "Dokümanlardan bilgi bulabilen vektör tabanlı RAG uygulaması",
    ],
  },
  {
    slug: "uretken-yapay-zeka",
    sira: 4,
    ad: "Üretken Yapay Zekâ",
    kisaAd: "Üretken Yapay Zekâ",
    kisa: "Büyük dil modelleri, prompt tasarımı ve yapay zekâ destekli uygulamalar",
    rol: "Yeni nesil yapay zekâ araçları ve uygulamaları",
    aciklama:
      "Üretken yapay zekâ araçlarının ve teknolojilerinin uygulamalı olarak öğretildiği program: metin, görsel, ses ve video üretiminden AI ajanlarına kadar.",
    kitle: "Öğretmenler, içerik üreticileri, öğrenciler ve meraklı yetişkinler",
    durum: "yakinda",
    durumMetni: "Sonraki geliştirme aşaması",
    hedefler: [
      "Üretken yapay zekâ sistemlerini tanımak",
      "Etkili prompt tasarlamak",
      "Metin, görsel ve içerik üretmek",
      "Büyük dil modellerini kullanmak",
      "Yapay zekâ destekli uygulamalar geliştirmek",
    ],
    konular: [
      "Üretken yapay zekâya giriş",
      "Büyük dil modelleri (LLM)",
      "Prompt Engineering",
      "Görsel ve içerik üretimi",
      "Yapay zekâ ile video ve ses üretimi",
      "AI araçları ve iş akışları",
      "API kullanımı",
      "RAG sistemleri",
      "AI ajanları",
      "Gerçek hayat projeleri",
    ],
  },
  {
    slug: "robotik-kodlama",
    sira: 5,
    ad: "Robotik Kodlama",
    kisaAd: "Robotik Kodlama",
    kisa: "Kodlamayı sensörler, motorlar ve robotlarla fiziksel dünyaya taşı",
    rol: "Yazılımı fiziksel dünyaya taşıma",
    aciklama:
      "Kodlama bilgisinin fiziksel sistemler ve robotik projelerle birleştiği program: Arduino, mBot2, sensörler ve yapay zekâ destekli robotlar.",
    kitle: "Çocuklar, gençler ve onlara eğitim veren öğretmenler",
    durum: "yakinda",
    durumMetni: "Sonraki geliştirme aşaması",
    hedefler: [
      "Algoritmik düşünme becerisi kazanmak",
      "Elektronik ve robotik sistemleri tanımak",
      "Sensör ve motor kontrolünü öğrenmek",
      "Yapay zekâ destekli robotik projeler geliştirmek",
    ],
    konular: [
      "Robotik kodlamaya giriş",
      "Elektronik ve devre mantığı",
      "Arduino programlama",
      "Sensörler ve motorlar",
      "mBot2 ile robotik uygulamalar",
      "Blok tabanlı programlama",
      "Python ile robotik uygulamalar",
      "Otomasyon sistemleri",
      "Yapay zekâ destekli robotlar",
      "Bitirme projeleri",
    ],
  },
  {
    slug: "egitmen-egitimleri",
    sira: 6,
    ad: "Eğitmen Eğitimleri",
    kisaAd: "Eğitmen Eğitimleri",
    kisa: "Öğretmenler için bilişim ve yapay zekâ",
    rol: "Teknolojiyi sınıfa taşıyan öğretmenler",
    aciklama:
      "Derslerinde teknolojiyi ve yapay zekâyı güvenle kullanmak isteyen öğretmenler ve eğitim kurumları için uygulamalı eğitimler.",
    kitle: "Öğretmenler ve eğitim kurumları",
    durum: "yakinda",
    durumMetni: "Hazırlanıyor",
    // Yol haritasında ayrıntısı yok; hedef ve konular Nejdet belirleyince eklenecek.
    hedefler: [],
    konular: [],
  },
];

export const getProgram = (slug: string) => PROGRAMLAR.find((p) => p.slug === slug);

/** Eğitim felsefesi (yol haritası, bölüm 1) */
export const FELSEFE = ["Öğren", "Kodla", "Geliştir", "Üret"] as const;

/** Planlanmış bir müfredattaki toplam ders sayısı */
export const mufredatDersSayisi = (p: Program) => p.mufredat?.reduce((n, m) => n + m.topics.length, 0) ?? 0;
