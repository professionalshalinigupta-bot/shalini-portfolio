import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shalinigrowth.com"),
  title: {
    default: "Shalini Gupta | Digital Marketing Expert",
    template: "%s | Shalini Gupta"
  },
  description:
    "Premium digital marketing strategy, Meta ads, lead generation funnels, and growth systems for business owners who want consistent online leads.",
  keywords: [
    "digital marketing expert",
    "Meta ads strategist",
    "lead generation",
    "WhatsApp funnel",
    "business growth system",
    "landing page optimization"
  ],
  authors: [{ name: "Shalini Gupta" }],
  creator: "Shalini Gupta",
  openGraph: {
    title: "Get Consistent Leads Online Without Random Marketing",
    description:
      "Build a predictable online growth system that brings more inquiries, better leads, and real business growth.",
    url: "https://shalinigrowth.com",
    siteName: "Shalini Gupta",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/shalini-profile.jfif",
        width: 1200,
        height: 630,
        alt: "Shalini Gupta, digital marketing expert"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalini Gupta | Digital Marketing Expert",
    description:
      "Conversion-focused digital marketing systems for business owners who need consistent leads.",
    images: [
      "/images/shalini-profile.jfif"
    ]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=4", sizes: "any" },
      { url: "/favicon.png?v=4", type: "image/png" },
      { url: "/brand/sg-favicon-user.png?v=4", type: "image/png" }
    ],
    shortcut: "/favicon.ico?v=4",
    apple: "/brand/sg-favicon-user.png?v=4"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
