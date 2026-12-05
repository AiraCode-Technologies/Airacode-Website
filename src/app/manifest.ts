import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIRACODE | AI Products, Websites & Automation for Growing Businesses",
    short_name: "AIRACODE",
    description:
      "AIRACODE builds AI-powered websites, apps, AI agents and automations, and upgrades old systems, so your business runs faster with less manual work.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2eb",
    theme_color: "#eb4a2d",
    lang: "en-US",
    categories: ["business", "technology", "productivity"],
    icons: [
      { src: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { src: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { src: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/logo-icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
