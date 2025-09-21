/**
 * Advanced Portfolio - Root Layout
 * 
 * @author techiekamal21
 * @company Connect Kreations
 * @copyright 2024 Connect Kreations. All rights reserved.
 */

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Layout } from "@/components/layout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Advanced Portfolio",
    template: "%s | Advanced Portfolio",
  },
  description: "A modern portfolio showcasing projects, research, and thoughts on technology and innovation.",
  keywords: ["portfolio", "developer", "researcher", "projects", "blog"],
  authors: [{ name: "Portfolio Owner" }],
  creator: "Portfolio Owner",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.com",
    title: "Advanced Portfolio",
    description: "A modern portfolio showcasing projects, research, and thoughts on technology and innovation.",
    siteName: "Advanced Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Advanced Portfolio",
    description: "A modern portfolio showcasing projects, research, and thoughts on technology and innovation.",
    creator: "@yourusername",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
