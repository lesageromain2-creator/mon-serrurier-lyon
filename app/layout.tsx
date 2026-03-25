import type { Metadata } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LyonConfianceSection from "@/components/LyonConfianceSection";

const fontHeading = Barlow({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});
const fontBody = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Serrure & Cie — Serrurier Lyon, dépannage et sécurisation",
  description: "Serrurier à Lyon : ouverture de porte, changement de serrure, blindage. Devis gratuit, intervention 7j/7.",
  keywords: ["serrurier Lyon", "dépannage serrurerie", "ouverture porte"],
  openGraph: { images: ["/images/hero.jpg"] },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fontHeading.variable} ${fontBody.variable}`}>
      <body className="antialiased bg-accent text-gray-800 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
          <LyonConfianceSection />
        </main>
        <Footer />
      </body>
    </html>
  );
}
