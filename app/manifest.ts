import type { MetadataRoute } from "next";

import { ABOUT, COLOURS, NAME } from "@/lib/site";

/** What a phone needs to put the site on its home screen and open it like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NAME,
    short_name: NAME,
    description: ABOUT,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: COLOURS.accent,
    theme_color: COLOURS.accent,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
