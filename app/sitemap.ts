import type { MetadataRoute } from "next";

import { PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ href }) => ({ url: `${SITE}${href === "/" ? "" : href}` }));
}
