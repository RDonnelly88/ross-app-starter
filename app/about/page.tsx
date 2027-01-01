import type { Metadata } from "next";

import { Card, MAIN, PageHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "What’s in the box of matches.",
};

const INSIDE = [
  [
    "It looks right",
    "Light and dark, on a phone and a computer, with everything moving the same way.",
  ],
  ["It’s checked", "Types, lint, dead code, tests, and every page read for accessibility."],
  [
    "It travels",
    "An icon for a home screen, a picture for shared links, and a map for search engines.",
  ],
];

export default function AboutPage() {
  return (
    <main className={MAIN}>
      <PageHead title="About" help="Every new app’s lit from this one. Here’s what’s in the box." />
      <Card>
        <dl className="flex flex-col gap-4">
          {INSIDE.map(([what, how]) => (
            <div key={what}>
              <dt className="text-lg font-bold">{what}</dt>
              <dd>{how}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </main>
  );
}
