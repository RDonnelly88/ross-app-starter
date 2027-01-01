import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

export const MAIN = "mx-auto w-full max-w-2xl px-4 pt-8 pb-14";

export const GO =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-lg font-bold text-on-accent transition hover:brightness-110 active:translate-y-px";

/** The thing to press. */
export function Go({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={cn(GO, "disabled:bg-soft disabled:text-muted disabled:brightness-100", className)}
    />
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-edge bg-card p-5">{children}</div>;
}

/** What a page is, and what to do on it, in as few words as will do. */
export function PageHead({ title, help }: { title: string; help: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="display text-5xl text-balance sm:text-6xl">{title}</h1>
      <p className="mt-3 max-w-[60ch] text-lg text-muted">{help}</p>
    </header>
  );
}
