import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Header, Footer } from "@/components/layout";
import { Providers } from "@/components/providers";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nicolasdias.dev"),
  title: {
    default: "Nicolas Dias | Software Developer",
    template: "%s | Nicolas Dias",
  },
  description:
    "Software Developer @ Alest | AWS Enthusiast | Construindo soluções escaláveis na nuvem com React, Next.js, TypeScript e Python.",
  keywords: [
    "software developer",
    "react",
    "next.js",
    "aws",
    "typescript",
    "python",
    "fastapi",
    "cloud",
  ],
  authors: [{ name: "Nicolas Gabriel Dias" }],
  creator: "Nicolas Gabriel Dias",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://nicolasdias.dev",
    siteName: "Nicolas Dias",
    title: "Nicolas Dias | Software Developer",
    description:
      "Software Developer @ Alest | AWS Enthusiast | Construindo soluções escaláveis na nuvem.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nicolas Dias | Software Developer",
    description:
      "Software Developer @ Alest | AWS Enthusiast | Construindo soluções escaláveis na nuvem.",
    creator: "@nicolasdiasdev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD para rich snippets
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nicolas Gabriel Dias",
  url: "https://nicolasdias.dev",
  jobTitle: "Software Developer",
  description: "Software Developer @ Alest | AWS Enthusiast | Construindo soluções escaláveis na nuvem",
  sameAs: [
    "https://github.com/NicolasGSaid",
    "https://linkedin.com/in/nicolasdiasdev",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "AWS",
    "Docker",
    "PostgreSQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
