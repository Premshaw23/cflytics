import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { QueryProvider } from "@/lib/providers/QueryProvider";
import { siteConfig } from "@/config/site";
import { AuthBootstrap } from "@/components/shared/AuthBootstrap";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const viewport: Viewport = {
  themeColor: "#087f70",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Codeforces",
    "Competitive Programming",
    "Analytics",
    "Problem Recommendations",
    "CP Dashboard",
    "Performance Tracking",
  ],
  authors: [
    {
      name: "Prem Shaw",
      url: "https://github.com/Premshaw23",
    },
  ],
  creator: "Prem Shaw",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@premshaw",
  },
  icons: {
    icon: [
      { url: "/brand-icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-US': '/en-US',
    },
  },
};

import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <AuthBootstrap />
            {children}
            <Toaster richColors position="top-right" />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "WebApplication",
                  "name": siteConfig.name,
                  "description": siteConfig.description,
                  "url": siteConfig.url,
                  "applicationCategory": "EducationalApplication",
                  "operatingSystem": "All",
                  "author": {
                    "@type": "Person",
                    "name": "Prem Shaw"
                  }
                })
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  "name": "CFlytics",
                  "url": "https://www.cflytics.in",
                  "logo": "https://www.cflytics.in/brand-icon.png",
                  "sameAs": [
                    "https://www.linkedin.com/company/cflytics",
                    "https://twitter.com/cflytics"
                  ]
                })
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

