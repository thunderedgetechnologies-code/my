import { Cormorant_Garamond, IBM_Plex_Mono, Outfit, Source_Sans_3 } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const luxury = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-luxury",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Thunder Edge Technologies — Cloud, Hosting & Corporate IT",
    template: "%s — Thunder Edge Technologies",
  },
  description:
    "Bengaluru-based web hosting, website design, cloud (VPS, storage, DaaS), networking, and software licensing. House brand ELVIXAA — premium fashion jewels.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${luxury.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-white antialiased">{children}</body>
    </html>
  );
}
