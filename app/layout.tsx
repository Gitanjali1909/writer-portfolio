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
  title: "Gitanjali Soni | Content Writer",
  description:
    "Content writer focusing on technology, learning-based articles, and thoughtful book review content. Creating clear, structured, and research-backed writing.",
  keywords: [
    "content writer",
    "tech writer",
    "blog writer",
    "technology articles",
    "developer content",
    "book reviews",
    "research-backed content",
  ],
  authors: [{ name: "Gitanjali Soni" }],
  openGraph: {
    title: "Gitanjali Soni | Content Writer",
    description:
      "Content writer specializing in tech blogs, explainer articles, and structured book-review based content.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gitanjali Soni | Content Writer",
    description:
      "Content writer specializing in tech blogs, explainer articles, and structured book-review based content.",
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
