import type { Metadata } from "next";
import "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Kodfuture Atölye", description: "Kodfuture öğrenci öğrenme alanı." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
