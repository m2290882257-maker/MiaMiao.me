import type { Metadata } from "next";
import "geist/font/sans";
import "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mia Miao — Designer & Creative Technologist",
  description: "A high-fidelity interactive portfolio prototype for Mia Miao.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

