import type { NextConfig } from "next";

// KF_ONIZLEME=1: Nejdet'in test önizlemesi için statik dışa aktarma (canlı yayın değil).
const onizleme = process.env.KF_ONIZLEME === "1";
// Test sitesi (kodfuture.com.tr / atolye.kodfuture.com.tr): Vercel'de KF_NOINDEX=1.
// Bu değerler derlemede koda gömülür; tarayıcı bileşenleri de okuyabilir (test bandı, formlar).
const testSitesi = process.env.KF_NOINDEX === "1";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@kodfuture/content"],
  env: {
    KF_TEST: testSitesi ? "1" : "",
    KF_DAL: testSitesi ? (process.env.VERCEL_GIT_COMMIT_REF ?? "") : "",
    KF_SURUM: testSitesi ? (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) : "",
  },
  // Eski adres: Robotik ve STEM → Robotik Kodlama (yol haritası, 19.12.2026)
  ...(onizleme ? {} : { redirects: async () => [{ source: "/egitimler/robotik-stem", destination: "/egitimler/robotik-kodlama", permanent: true }] }),
  ...(onizleme ? { output: "export", trailingSlash: true, images: { unoptimized: true }, assetPrefix: "/kf" } : {}),
};
export default nextConfig;
