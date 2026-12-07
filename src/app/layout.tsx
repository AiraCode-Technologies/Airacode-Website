import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import ScrollEffects from "@/components/ScrollEffects";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AIRACODE | Software studio: websites, web apps & AI",
    template: "%s | AIRACODE",
  },
  description:
    "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and custom AI agents for businesses.",
  applicationName: "AIRACODE",
  // Google AdSense site verification (ads run on the Sawari blog, not on this site)
  other: {
    "google-adsense-account": "ca-pub-7391347597198934",
  },
  category: "technology",
  keywords: [
    "AIRACODE",
    "website development",
    "web app development",
    "MVP development",
    "AI automation",
    "Three.js development",
    "3D web development",
    "Sawari driving simulator",
  ],
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "AIRACODE Technologies", url: SITE_URL }],
  creator: "AIRACODE Technologies",
  publisher: "AIRACODE Technologies",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "AIRACODE LLMs.txt" },
        { url: "/llms-full.txt", title: "AIRACODE Extended Knowledge Base" },
      ],
    },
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/logo-icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "AIRACODE | Software studio: websites, web apps & AI",
    description:
      "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and custom AI agents for businesses.",
    url: SITE_URL,
    siteName: "AIRACODE",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "AIRACODE, a software studio",
      },
      {
        url: `${SITE_URL}/logo-icon.png`,
        width: 512,
        height: 512,
        alt: "AIRACODE Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIRACODE | Software studio: websites, web apps & AI",
    description:
      "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and custom AI agents for businesses.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark" style={{ colorScheme: "dark" }} className={`dark ${jakarta.variable} ${jbmono.variable} h-full antialiased scroll-smooth`}>
      <head>
        {/* Security: Enforce HTTPS & upgrade insecure requests automatically */}
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />

        {/* GEO LLM Context Discovery */}
        <link rel="llms-txt" href="/llms.txt" />

        {/* Structured Data / Organization & WebSite Schema */}
        <JsonLd />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('theme');
                const isDark = storedTheme !== 'light'; // dark is the default
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full w-full flex flex-col bg-[#faf8f4] dark:bg-[#0d1117] text-[#1e2530] dark:text-[#f3f4f6] font-sans selection:bg-[#ff7259]/25 selection:text-[#cf3d1d] overflow-x-clip">
        {children}
        <ScrollEffects />
      </body>
    </html>
  );
}
