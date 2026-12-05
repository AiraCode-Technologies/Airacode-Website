import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIRACODE | Software studio: websites, web apps & AI",
    short_name: "AIRACODE",
    description:
      "AIRACODE is a small software studio. We build our own products, like the Sawari driving simulator, and build websites, web apps and custom AI agents for businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#cf3d1d",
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
