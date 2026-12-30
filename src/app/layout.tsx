import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BRAND } from "@/data/brand";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} - ${BRAND.slogan}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "İş Dünyası • Ekonomi • Finans • Şirketler — Türkiye'nin iş dünyasının buluşma noktası Patronlar Gündemi'nde son dakika gelişmeleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1f2328]">
        <Header />
        {/* Offset clears fixed header: 86px on mobile (52px+34px), 106px on desktop (70px+36px) */}
        <main className="flex-1 pt-[86px] lg:pt-[106px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
