"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { freeLessons, pythonCourse } from "@kodfuture/content";
import { useIlerleme } from "@/lib/ilerleme";

const MODUL1 = pythonCourse.modules[0].topics.map((t) => t.slug);
const BOYUT = 1080;

function resim(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

function yuvarlak(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

async function ciz(cv: HTMLCanvasElement, ad: string, tarih: string) {
  const c = cv.getContext("2d")!;
  await Promise.all(["700 64px Poppins", "600 32px Poppins", "400 28px Poppins"].map((f) => document.fonts.load(f).catch(() => undefined)));
  const [logo, robot] = await Promise.all([resim("/kodfuture-logo-mavi.svg"), resim("/maskot/robot-08.webp")]);

  // Zemin: marka mavisi + logodaki » deseni
  c.fillStyle = "#1663F5";
  c.fillRect(0, 0, BOYUT, BOYUT);
  c.strokeStyle = "#0c43b8";
  c.lineWidth = 7;
  c.lineCap = "round";
  c.lineJoin = "round";
  for (let y = 40; y < BOYUT; y += 120) {
    for (let x = 30; x < BOYUT; x += 120) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 18, y + 18);
      c.lineTo(x, y + 36);
      c.moveTo(x + 22, y);
      c.lineTo(x + 40, y + 18);
      c.lineTo(x + 22, y + 36);
      c.stroke();
    }
  }

  // Logo
  const lw = 420;
  c.drawImage(logo, 70, 60, lw, (lw * logo.naturalHeight) / logo.naturalWidth || lw * 0.276);

  // Kart (tok gölge)
  c.fillStyle = "#0B1B45";
  yuvarlak(c, 70, 290, 940, 640, 56);
  c.fill();
  c.fillStyle = "#FFFFFF";
  yuvarlak(c, 70, 278, 940, 640, 56);
  c.fill();
  c.lineWidth = 5;
  c.strokeStyle = "#0B1B45";
  c.stroke();

  c.fillStyle = "#FBC20F";
  yuvarlak(c, 120, 330, 330, 58, 29);
  c.fill();
  c.fillStyle = "#0B1B45";
  c.font = "600 28px Poppins";
  c.fillText("Katılım rozeti", 150, 369);

  c.font = "700 64px Poppins";
  c.fillText("Modül 1", 120, 480);
  c.fillText("tamamlandı!", 120, 552);
  c.font = "400 30px Poppins";
  c.fillStyle = "#5B6478";
  c.fillText("Python'a Giriş ve Temeller", 120, 610);

  // Ad (sığmazsa küçült)
  c.fillStyle = "#0B1B45";
  let fs = 58;
  c.font = `700 ${fs}px Poppins`;
  const ustSinir = 560;
  const yazi = ad || "Kodfuture öğrencisi";
  while (c.measureText(yazi).width > ustSinir && fs > 30) {
    fs -= 2;
    c.font = `700 ${fs}px Poppins`;
  }
  c.fillText(yazi, 120, 730);
  c.fillStyle = "#1663F5";
  c.fillRect(120, 752, Math.min(c.measureText(yazi).width, ustSinir), 8);

  c.fillStyle = "#5B6478";
  c.font = "400 28px Poppins";
  c.fillText(`${MODUL1.length} ders · ${tarih}`, 120, 830);

  // Maskot
  const rh = 520;
  const rw = (rh * robot.naturalWidth) / robot.naturalHeight;
  c.drawImage(robot, 1010 - rw + 20, 918 - rh, rw, rh);

  c.fillStyle = "#FFFFFF";
  c.font = "600 32px Poppins";
  c.fillText("kodfuture.com", 70, 1010);
  c.fillStyle = "#FBC20F";
  c.textAlign = "right";
  c.fillText("@kodfuturetr", 1010, 1010);
  c.textAlign = "left";
}

export function Rozet() {
  const { tamam, hazir } = useIlerleme();
  const n = MODUL1.filter((s) => tamam.includes(s)).length;
  const bitti = n === MODUL1.length;
  const [ad, setAd] = useState("");
  const cv = useRef<HTMLCanvasElement>(null);
  const tarih = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    if (bitti && cv.current) ciz(cv.current, ad.trim(), tarih).catch(() => undefined);
  }, [bitti, ad, tarih]);

  if (!hazir) return <div className="h-96" />;

  if (!bitti) {
    return (
      <div className="kf-kart bg-beyaz p-8 sm:p-10">
        <h2 className="text-3xl font-extrabold tracking-[-.03em]">Rozet için {MODUL1.length - n} ders kaldı</h2>
        <p className="mt-3 max-w-xl text-lg leading-8 text-soluk">
          Modül 1&apos;in {MODUL1.length} dersini bitirip her dersin sonunda &quot;Dersi tamamladım&quot;a bastığında rozetin burada hazır olur.
        </p>
        <Link href={`/kurslar/python-giris/ders/${(freeLessons.find((l) => !tamam.includes(l.slug)) ?? freeLessons[0]).slug}`} className="kf-btn kf-btn-sari mt-8">
          Kaldığın yerden devam et
        </Link>
      </div>
    );
  }

  function indir() {
    const a = document.createElement("a");
    a.download = "kodfuture-modul-1-rozet.png";
    a.href = cv.current!.toDataURL("image/png");
    a.click();
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
      <canvas ref={cv} width={BOYUT} height={BOYUT} className="kf-kart w-full bg-mavi" aria-label="Modül 1 katılım rozeti önizlemesi" />
      <div>
        <h2 className="text-3xl font-extrabold tracking-[-.03em]">Tebrikler, Modül 1 tamam!</h2>
        <p className="mt-3 text-lg leading-8 text-soluk">Rozetine adını yaz, indir ve paylaş. Instagram&apos;da paylaşırsan @kodfuturetr&apos;yi etiketle.</p>
        <label className="mt-6 block">
          <span className="font-semibold">Rozette görünecek ad</span>
          <input
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            maxLength={40}
            placeholder="Adın Soyadın"
            className="mt-2 w-full rounded-2xl border-2 border-lacivert bg-beyaz px-4 py-3 outline-none focus-visible:ring-4 focus-visible:ring-sari/60"
          />
        </label>
        <button type="button" onClick={indir} className="kf-btn kf-btn-sari mt-6">
          Rozeti indir (PNG)
        </button>
        <Link href="/kurslar/python-giris/ders/modul-2-giris" className="kf-btn kf-btn-beyaz-lacivert ml-3 mt-6">
          Modül 2&apos;ye geç
        </Link>
        <p className="mt-6 text-sm leading-6 text-soluk">
          Bu rozet, bu tarayıcıdaki ilerleme kaydına göre oluşturulur; resmî bir sertifika değildir. Kayıtlı programlarda doğrulanabilir belgeler ileride verilecek.
        </p>
      </div>
    </div>
  );
}
