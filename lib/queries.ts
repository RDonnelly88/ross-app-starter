import { useQuery } from "@tanstack/react-query";

import { get } from "@/lib/api";
import type { Spark } from "@/lib/sparks";

/*
 * Everything the site asks for. Components use these and never fetch for themselves, so each thing's asked for
 * once, tried again if it fails, and kept.
 */

/** Something to say. Ask again for another. */
export const useSpark = () =>
  useQuery({ queryKey: ["spark"], queryFn: () => get<Spark>("/api/spark") });
