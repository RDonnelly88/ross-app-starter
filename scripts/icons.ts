import { readFile } from "node:fs/promises";

import sharp from "sharp";

import { COLOURS } from "@/lib/site";

/*
 * The sizes phones ask for, drawn from app/icon.svg. They're square with the colour right to the edges, as a
 * phone cuts its own corners. Keep what matters in the middle four fifths, as that's all some of them show.
 */
const svg = await readFile("app/icon.svg");
const SIZES = { "app/apple-icon.png": 180, "public/icon-192.png": 192, "public/icon-512.png": 512 };

await Promise.all(
  Object.entries(SIZES).map(([file, size]) =>
    sharp(svg, { density: 300 })
      .resize(size, size)
      .flatten({ background: COLOURS.accent })
      .png()
      .toFile(file),
  ),
);
