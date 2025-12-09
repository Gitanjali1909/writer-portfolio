import type React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Gitanjali Soni | Content Writer & Storyteller",
  description:
    "Professional content writer specializing in blogs, long-form articles, storytelling, and social media content. Crafting words that connect and convert.",
  keywords: ["content writer", "copywriter", "blog writer", "storytelling", "freelance writer"],
  authors: [{ name: "Gitanjali Soni" }],
  openGraph: {
    title: "Gitanjali Soni | Content Writer & Storyteller",
    description: "Professional content writer crafting words that connect and convert.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gitanjali Soni | Content Writer & Storyteller",
    description: "Professional content writer crafting words that connect and convert.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
