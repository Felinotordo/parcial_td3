import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FIR vs IIR Advisor",
  description:
    "AI agent that recommends an FIR or IIR digital filter for microcontrollers (Arduino, ESP32, STM32) from your design constraints. Replies in English or Spanish.",
  openGraph: {
    title: "FIR vs IIR Advisor",
    description:
      "Describe your constraints (fs, memory, compute, phase, noise, latency) and get a justified FIR/IIR recommendation.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_AR"],
  },
  twitter: {
    card: "summary",
    title: "FIR vs IIR Advisor",
    description: "AI agent that recommends FIR or IIR filters for microcontrollers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
