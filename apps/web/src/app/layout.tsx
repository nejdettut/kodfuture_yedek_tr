import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Kodfuture | Gelecek bugünden başlar.", description: "Kodlama ve teknoloji eğitimleri. Gelecek bugünden başlar." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="tr"><body>{children}</body></html>; }
