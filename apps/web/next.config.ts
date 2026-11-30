import type { NextConfig } from "next";

// KF_ONIZLEME=1: Nejdet'in test önizlemesi için statik dışa aktarma (canlı yayın değil).
const onizleme = process.env.KF_ONIZLEME === "1";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@kodfuture/content"],
  ...(onizleme ? { output: "export", trailingSlash: true, images: { unoptimized: true }, assetPrefix: "/kf" } : {}),
};
export default nextConfig;
