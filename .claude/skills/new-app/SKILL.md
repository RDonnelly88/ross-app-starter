---
name: new-app
description: Use when starting a new app, site or game from Ross' App Starter, or when asked to "start a new app", "make a new app called X", "set this app up" or "strike a match".
---

# Starting a new app

Gets from the starter to an app that's live, with its own name and look, and none of the starter's left in it.

## 1. Ask what it is

One message, and only what isn't already known:

- What it's called, and what it does in one line.
- Who it's for, and whether the repository's public or private.
- Anything it has to remember between visits, and whether people sign in. Most don't need to.

Suggest two or three looks for it, each a sentence. Each app has its own: no two share a typeface or a main colour. Avoid red, white and black together.

## 2. Give it a repository

If this is still `ross-app-starter`, the new app needs a repository of its own. Have the owner make it, then copy everything `git ls-files` lists into it, without this repository's history. If it was made with "Use this template", it's already there.

Set who commits are by before the first one, as `.claude/skills/pr/SKILL.md` says. The first commit goes straight to `main`. Everything after it is a pull request.

## 3. Make it its own

1. `lib/site.ts`: its name, its line, its `KEY` and its colours. `KEY` can never change once people have used the app.
2. `package.json`: `name`. Then `npm install`, so the lock file agrees.
3. `app/globals.css`: every colour, light and dark. A unit test checks they agree with `lib/site.ts`.
4. `app/layout.tsx`: its typefaces.
5. `app/icon.svg`, drawn to still be clear at 32 pixels. Then `npm run icons`.
6. `app/opengraph-image.tsx`: something you'd tap on in a group chat.
7. `app/error.tsx`, `app/not-found.tsx` and `app/global-error.tsx`: in the app's own voice.
8. `README.md`, from `README.template.md` beside this file.
9. `AGENTS.md`: its own rules at the top. Leave "What these apps share" word for word.

## 4. Build the first real thing

The spark is an example: a route, a query, a component that can fail, and its tests. Build the app's first real thing the same way, then delete `components/spark.tsx`, `components/match.tsx`, `lib/sparks.ts`, `app/api/spark/`, `useSpark`, the flicker in `globals.css` and their tests. `npm run check` names anything that leaves unused, such as a movement in `lib/motion.ts`.

Look in the other apps before writing something they already have:

| For                                              | Look in                                                                |
| ------------------------------------------------ | ---------------------------------------------------------------------- |
| Things kept in the browser                       | `watts-the-price`: `lib/store.ts`, `hooks/use-stored.ts`               |
| A puzzle a day, streaks and past days            | `stramash-game`: `lib/puzzle.ts`, `lib/day-store.ts`, `lib/records.ts` |
| Answers that never reach the browser             | `stramash-game`: `lib/server/`, `app/api/play/`                        |
| Sending a score to somebody to beat              | `stramash-game`: `lib/challenge.ts`                                    |
| Sound, and a button to turn it off               | `stramash-game`: `lib/sound.ts`, `components/toggles.tsx`              |
| Signing in, teams, and tests of who can see what | `dugout`                                                               |
| Data from a database, read when the site's built | `watts-the-price`: `scripts/days.ts`                                   |
| Data that updates itself through a pull request  | `stramash-game`: `.github/workflows/squads.yml`                        |
| A chart or a map                                 | `watts-the-price`: `components/charts.tsx`, `components/map.tsx`       |

## 5. Check none of the starter's left

```bash
git grep -niE "app.starter|spark|strike|flicker|damp match|up in smoke|backfired|box of matches" -- ':!package-lock.json'
```

Nothing should come back. Then delete `.claude/skills/new-app/`, and run `npm run check`, `npm run build` and `npm run e2e`. Take `npm run e2e:shots` and look at every one.

## 6. Put it live

1. Vercel: a new project from the repository. `vercel.json` runs it in London, and it works out its own address.
2. Read the build log. Vercel calls a deploy "ready" even if it built nothing, and the site's then a 404. A real one installs packages, lists the pages and takes half a minute or so. If it didn't, the project's Framework Preset isn't Next.js.
3. Turn on Web Analytics for it.
4. Open the live address on a phone: the icon, both themes, and the picture a shared link gets. Do this again after any change to `vercel.json`.

The free plan allows 100 deploys a day across every app, and each push to a pull request is one. Past that, merges don't go live until it frees up.

## 7. What only the owner can do

Give them this as a list, once it's live:

- **Settings, Rules, Rulesets:** protect `main`. Needs a pull request and the `check` and `browser` checks, squash only. Private repositories need a paid plan for this.
- **Settings, General:** squash merging only, and delete branches once they're merged.
- **The About box:** a line saying what it is, and the live address.
- Any password or key, straight into Vercel's settings. Never in the chat or the code.

## Done when

It's live, CI is green, step 5 finds nothing, and the owner has the list from step 7.
