import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#066938",
    icons: [
      { src: "/logo2.png", sizes: "1426x1426", type: "image/png" },
      { src: "/logo.png", sizes: "1254x1254", type: "image/png" },
    ],
  };
}
