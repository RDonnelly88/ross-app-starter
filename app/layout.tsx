import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Rubik_Dirt, Figtree } from "next/font/google";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PREPAINT } from "@/lib/preferences";
import { ABOUT, COLOURS, NAME, SITE } from "@/lib/site";

import "./globals.css";

const display = Rubik_Dirt({ subsets: ["latin"], weight: "400", variable: "--font-display-face" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans-face" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: NAME,
  title: { default: NAME, template: `%s · ${NAME}` },
  description: ABOUT,
  openGraph: { siteName: NAME, type: "website" },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: NAME },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: COLOURS.light },
    { media: "(prefers-color-scheme: dark)", color: COLOURS.dark },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${display.variable} ${sans.variable}`}
      // The inline script sets their theme before React arrives
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Providers>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
        {/* Counts visits, without cookies. Vercel serves its script, so there's nothing to load anywhere else */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
