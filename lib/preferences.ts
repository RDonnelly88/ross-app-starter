import { KEY } from "./site";

/**
 * Choices somebody makes once and keeps. Each lives as an attribute on <html>, which the CSS reads, and in
 * localStorage, which the inline script reads back before the first paint so the other theme never flashes past.
 */
export const PREFERENCES = {
  theme: { attribute: "data-theme", store: `${KEY}.theme`, values: ["light", "dark"] },
} as const;

type Preference = keyof typeof PREFERENCES;
export type Theme = (typeof PREFERENCES.theme.values)[number];

/** Runs in <head> before anything is drawn; only accepts values it knows, so a stale store can't break the page. */
export const PREPAINT = `(function(){var p=${JSON.stringify(PREFERENCES)};for(var k in p){try{var v=localStorage.getItem(p[k].store);if(p[k].values.indexOf(v)>=0)document.documentElement.setAttribute(p[k].attribute,v)}catch(e){}}})()`;

export function choose(preference: Preference, value: Theme) {
  const { attribute, store } = PREFERENCES[preference];
  document.documentElement.setAttribute(attribute, value);
  try {
    window.localStorage.setItem(store, value);
  } catch {}
}
