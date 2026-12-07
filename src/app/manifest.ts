import type { MetadataRoute } from "next";
import { colors, siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    lang: "pt-BR",
    background_color: colors.background,
    theme_color: colors.primary,
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
