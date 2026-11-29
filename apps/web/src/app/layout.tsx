import type { Metadata } from "next";
import "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Kodfuture | Gelecek bugünden başlar.", description: "Python, yapay zekâ ve bilişim eğitimleri. Gelecek bugünden başlar." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
