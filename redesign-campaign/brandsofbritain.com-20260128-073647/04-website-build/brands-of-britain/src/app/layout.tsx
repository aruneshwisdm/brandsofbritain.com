import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brands of Britain | Premium British Food & Beverage Distribution",
  description: "Your trusted US market entry partner for premium British brands. 24 years of exclusive distribution, proven retail relationships, end-to-end go-to-market execution.",
  keywords: ["British food", "UK brands", "US distribution", "Yorkshire Tea", "Tiptree", "premium imports"],
  openGraph: {
    title: "Brands of Britain | Premium British Food & Beverage Distribution",
    description: "Your trusted US market entry partner for premium British brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} antialiased font-sans`}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
