import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "@/app/api/spark/route";
import { get } from "@/lib/api";
import { PAGES } from "@/lib/pages";
import { COLOURS } from "@/lib/site";
import { SPARKS, strike } from "@/lib/sparks";

afterEach(() => vi.unstubAllGlobals());

describe("the pages", () => {
  it("are all listed, so none's left out of the site map or the accessibility tests", () => {
    const found = readdirSync("app", { recursive: true, encoding: "utf8" })
      .filter((file) => path.basename(file) === "page.tsx" && !file.includes("["))
      .map((file) => `/${path.dirname(file).replace(/^\.$/, "")}`);
    expect(PAGES.map((p) => p.href).toSorted()).toEqual(found.toSorted());
  });
});

describe("the colours", () => {
  it("drawn outside the page are the theme's", () => {
    const css = readFileSync("app/globals.css", "utf8");
    const [light = "", dark = ""] = css.split(":root:not");
    expect(light).toContain(`--accent: ${COLOURS.accent};`);
    expect(light).toContain(`--on-accent: ${COLOURS.onAccent};`);
    expect(light).toContain(`--bg: ${COLOURS.light};`);
    expect(dark).toContain(`--bg: ${COLOURS.dark};`);
  });
});

describe("the icons", () => {
  it("are there in every size a phone asks for", () => {
    for (const file of ["app/apple-icon.png", "public/icon-192.png", "public/icon-512.png"]) {
      expect(existsSync(file), `${file}: run npm run icons`).toBe(true);
    }
  });
});

describe("asking for something", () => {
  it("gives back what's there", async () => {
    vi.stubGlobal("fetch", () => Promise.resolve(Response.json({ says: "Lit." })));
    expect(await get("/somewhere")).toEqual({ says: "Lit." });
  });

  it("is an error if it's anything but an OK", async () => {
    vi.stubGlobal("fetch", () => Promise.resolve(new Response("", { status: 503 })));
    await expect(get("/somewhere")).rejects.toThrow("/somewhere: 503");
  });
});

describe("the example", () => {
  it("can say any of them, and nothing else", () => {
    const said = new Set([0, 0.2, 0.4, 0.5, 0.7, 0.99].map((luck) => strike(luck).says));
    expect([...said]).toEqual([...SPARKS]);
  });

  it("is never kept by a browser, so the next one's different", async () => {
    const reply = GET();
    expect(reply.headers.get("cache-control")).toBe("no-store");
    expect(SPARKS).toContain((await reply.json()).says);
  });
});
