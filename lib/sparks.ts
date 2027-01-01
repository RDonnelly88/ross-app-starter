export type Spark = { says: string };

export const SPARKS = [
  "I’m the app you started.",
  "Twisted. Typed. Tested.",
  "Burn the boilerplate.",
  "No smoke without a pull request.",
  "Strike a match. Ship a thing.",
  "Hot reload, literally.",
] as const;

/** One of them, by a number from 0 up to 1. */
export const strike = (luck: number): Spark => ({
  says: SPARKS[Math.floor(luck * SPARKS.length)] ?? SPARKS[0],
});
