<p align="center">
  <img src="app/icon.svg" width="112" alt="Ross' App Starter's icon: a lit match" />
</p>

<h1 align="center">Ross' App Starter</h1>

<p align="center"><strong>Twisted. Typed. Tested.</strong></p>

---

What every new app's lit from. It's a small app that already works, with the libraries, checks, rules and finishing
touches the others have, so a new one starts where they've got to.

## Starting an app

**The quick way:** open a session in this repository and say what you want, like "start a new app called Tide Times". The
steps are in [`.claude/skills/new-app/SKILL.md`](.claude/skills/new-app/SKILL.md).

**By hand:** press **Use this template**, then work down the same steps.

The name, the look and the jokes all get replaced. Step 5 checks none of them are left.

## What's in the box

- **Next.js, React, TypeScript and Tailwind**, with the React Compiler on and links checked as it's built.
- **React Query** for anything fetched, and **Motion** for anything that moves.
- **Light and dark**, following the phone until somebody chooses.
- **Checks:** types, strict lint, formatting, dead code and unit tests, then browser tests on a desktop and a phone.
- **Accessibility tests** on every page, in both themes. A page that isn't on the list fails a test.
- **Finishing touches:** an icon in every size, a home screen app, a picture for shared links, a site map, error pages,
  visitor counts and security headers.
- **`AGENTS.md`**, with the part every app shares, and the steps for a pull request.
- **Dependabot**, once a month, with the updates grouped together.

## Running it

```bash
npm install
npm run dev
```

```bash
npm run check       # types, lint, formatting, dead code, unit tests
npm run e2e         # browser tests, on a desktop and a phone
npm run e2e:shots   # screenshots of every page, into e2e/screenshots/
npm run icons       # every size of icon, from app/icon.svg
```

## Changing it

Something every app should have goes in here, and then into the apps that are already out there. Something only one app
needs stays in that app.
