import type { Metadata } from "next";
import { Caveat, Lora, Syne } from "next/font/google";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--caveat",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--lora",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pazar Bakery — daily baked goods",
  description:
    "Ankara Çankaya'da günlük taze unlu mamüller. Ekşi mayalı ekmek, croissant, cookie ve daha fazlası.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${caveat.variable} ${lora.variable} ${syne.variable}`}>
      <body>{children}</body>
    </html>
  );
}
