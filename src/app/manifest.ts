import type { MetadataRoute } from "next";
import { copy } from "@/data/copy";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FlegarDev · Tini Flegar",
    short_name: "FlegarDev",
    description: copy.en.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F2F1EE",
    theme_color: "#0A0A0A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
