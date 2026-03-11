import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const fontHeading = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROJEXO | Elite AI/ML Consulting",
  description: "Enterprise grade AI/ML project consulting and solutions. Innovative, robust, and scalable solutions for modern businesses.",
  keywords: ["AI", "ML", "consulting", "software engineering", "generative AI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fontSans.variable} ${fontHeading.variable} font-sans bg-slate-50 text-slate-900 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}

