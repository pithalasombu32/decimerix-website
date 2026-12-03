import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.defaultDescription,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#102c54",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
