import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnimationObserver } from "./components/AnimationObserver";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "The Rocket Design | Data, Story, Impact",
  description:
    "The Rocket Design crafts Pitch Decks, Machine Learning systems, Web & Excel Dashboards, Data Analysis, Brand Consulting (Banner, Flyer, Compro), Web Development (Company, Portofolio, Wedding Web), Motion Graphic Animation, and Infographics & Reports."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-rocket-purple focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        <AnimationObserver />
        {children}
      </body>
    </html>
  );
}
