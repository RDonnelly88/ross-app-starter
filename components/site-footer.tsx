import { ABOUT, NAME } from "@/lib/site";

/** Where credit goes for anybody else's data or pictures. */
export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4 pb-8 text-sm text-muted">
      {NAME}. {ABOUT}
    </footer>
  );
}
