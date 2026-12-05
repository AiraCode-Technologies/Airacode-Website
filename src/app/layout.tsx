import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIRACODE | Software studio: websites, web apps & AI",
  description:
    "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and AI features for businesses.",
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://airacode.online"),
  authors: [{ name: "AIRACODE Technologies" }],
  alternates: {
    canonical: "https://airacode.online",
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
      "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and AI features for businesses.",
    url: "https://airacode.online",
    siteName: "AIRACODE",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://airacode.online/og-image.png",
        width: 1200,
        height: 630,
        alt: "AIRACODE, a software studio",
      },
      {
        url: "https://airacode.online/logo-icon.png",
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
      "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and AI features for businesses.",
    images: ["https://airacode.online/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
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
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} h-full antialiased scroll-smooth`}>
      <head>
        {/* Security: Enforce HTTPS & upgrade insecure requests automatically */}
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />

        {/* Structured Data / Organization & WebSite Schema */}
        <JsonLd />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('theme');
                const isDark = storedTheme === 'dark'; // light is the default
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
      </body>
    </html>
  );
}
