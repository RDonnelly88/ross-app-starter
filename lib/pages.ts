import type { Route } from "next";

/** Every page there is. The menu, the site map and the browser tests go by this, and a unit test checks none's missing. */
export const PAGES: { href: Route; name: string }[] = [
  { href: "/", name: "Home" },
  { href: "/about", name: "About" },
];
