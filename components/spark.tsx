"use client";

import { Flame } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Match } from "@/components/match";
import { Card, Go } from "@/components/ui";
import { POP, SETTLE } from "@/lib/motion";
import { useSpark } from "@/lib/queries";

/** The example: asks for something, says so if it can't have it, and moves when it changes. */
export function Spark() {
  const { data, isError, isFetching, dataUpdatedAt, refetch } = useSpark();
  return (
    <Card>
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4">
        {/* Flares up each time one's struck */}
        <motion.div
          key={dataUpdatedAt}
          initial={{ scale: 1.25, rotate: -6 }}
          animate={{ scale: 1, rotate: 4 }}
          transition={POP}
        >
          <Match className={isError ? "opacity-40 grayscale" : undefined} />
        </motion.div>
        <div aria-live="polite" className="min-h-28 content-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={isError ? "failed" : dataUpdatedAt}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={SETTLE}
              className="display text-3xl text-balance sm:text-4xl"
            >
              {isError ? "Damp match." : (data?.says ?? "…")}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Go disabled={isFetching} onClick={() => void refetch()} className="mt-4 w-full">
        <Flame className="size-5" aria-hidden />
        {isError ? "Try again" : "Strike another"}
      </Go>
    </Card>
  );
}
