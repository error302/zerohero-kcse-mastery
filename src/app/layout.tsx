import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZeroHero KCSE — Mastery Tutor",
  description:
    "Lowest-cost KCSE mastery tutor. Math, Chemistry, Biology, IRE, History. Prerequisite-gated learning + spaced repetition + Socratic AI tutor (optional).",
  keywords: ["KCSE", "Kenya", "Math", "Chemistry", "Biology", "IRE", "History", "Mastery", "Tutor"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
