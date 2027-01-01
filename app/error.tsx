"use client";

import { Go, MAIN, PageHead } from "@/components/ui";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className={MAIN}>
      <PageHead title="That backfired" help="This page went wrong. Nothing you’ve saved is lost." />
      <Go onClick={() => retry()}>Try again</Go>
    </main>
  );
}
