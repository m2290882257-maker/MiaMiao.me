import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import "geist/font/mono";
import "./globals.css";

const creato = localFont({
  src: [
    { path: "./fonts/creato/CreatoDisplay-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/creato/CreatoDisplay-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/creato/CreatoDisplay-RegularItalic.otf", weight: "400", style: "italic" },
    { path: "./fonts/creato/CreatoDisplay-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/creato/CreatoDisplay-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-creato",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const manrope = localFont({
  src: "./fonts/manrope/Manrope-Variable.ttf",
  variable: "--font-manrope",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  applicationName: "Mia Miao Portfolio",
  title: "Mia Miao — Designer & Creative Technologist",
  description: "Mia Miao is a designer and creative technologist working across digital products, visual systems, film and interactive experiences.",
  openGraph: {
    type: "website",
    title: "Mia Miao — Designer & Creative Technologist",
    description: "Selected work across digital products, visual systems, film and interactive experiences.",
  },
  twitter: {
    card: "summary",
    title: "Mia Miao — Designer & Creative Technologist",
    description: "Selected work across digital products, visual systems, film and interactive experiences.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${creato.variable} ${GeistSans.variable} ${manrope.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

