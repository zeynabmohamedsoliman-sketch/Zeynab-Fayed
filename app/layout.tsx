
import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import JsonLd from "@/components/JsonLd";
import { globalSchema } from "@/lib/schema";
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maethor.online"),
  title: {
    default: "MAETHOR | Intelligent Digital Solutions",
    template: "%s | MAETHOR",
  },
  description:
    "MAETHOR helps businesses grow through AI automation, intelligent digital systems, web development, and SEO.",
  openGraph: {
    title: "MAETHOR | Intelligent Digital Solutions",
    description:
      "Intelligent digital solutions. Built with purpose. Technology designed to move businesses forward.",
    siteName: "MAETHOR",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAETHOR | Intelligent Digital Solutions",
    description:
      "Intelligent digital solutions. Built with purpose. Technology designed to move businesses forward.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      <JsonLd data={globalSchema} />
      </body>
    </html>
  );
}
