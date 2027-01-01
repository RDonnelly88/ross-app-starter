"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/cn";
import { SLIDE } from "@/lib/motion";
import { PAGES } from "@/lib/pages";
import { NAME } from "@/lib/site";

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-edge bg-bg">
      <div className="mx-auto flex min-h-14 max-w-2xl flex-wrap items-center gap-x-1 px-4 pb-1 sm:pb-0">
        <Link href="/" className="display mr-auto rounded-lg py-2 text-xl">
          {NAME}
        </Link>
        {/* On a line of its own on a phone, so there's room for more pages */}
        <nav
          aria-label="Pages"
          className="order-last -ml-2 flex w-full flex-wrap sm:order-none sm:ml-0 sm:w-auto"
        >
          {PAGES.map(({ href, name }) => {
            const here = path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={here ? "page" : undefined}
                className={cn(
                  "relative grid min-h-11 place-items-center rounded-full px-3.5 font-semibold",
                  here ? "text-on-accent" : "hover:bg-soft",
                )}
              >
                {/* One pill for them all, so it slides from page to page */}
                {here && (
                  <motion.span
                    layoutId="here"
                    aria-hidden
                    className="absolute inset-x-0 inset-y-1 rounded-full bg-accent"
                    transition={SLIDE}
                  />
                )}
                <span className="relative">{name}</span>
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
