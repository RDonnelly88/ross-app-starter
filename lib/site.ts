/** What the app's called, and what it says about itself. Nothing else says so, so it's all changed here. */
export const NAME = "Ross’ App Starter";
export const ABOUT = "Strike here to start an app.";

/** What everything kept in the browser is filed under. It can't change once people have used the app, or they'd lose it. */
export const KEY = "ross-app-starter";

/** For what's drawn outside the page, where the theme's colours can't be read. They're the ones in globals.css. */
export const COLOURS = {
  accent: "#34170c",
  onAccent: "#ffd23f",
  light: "#ff9233",
  dark: "#1a0c06",
} as const;

/** Where it's served, as shared links and site maps need whole addresses. Vercel says what that is. */
export const SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
