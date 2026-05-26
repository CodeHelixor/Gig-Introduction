"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Gig } from "@/lib/gigs-data";

export function GigCard({ gig, index = 0 }: { gig: Gig; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group cursor-pointer rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-accent-soft animate-shimmer">
        <span className="text-4xl font-light text-muted/40">{gig.category.charAt(0)}</span>
      </div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium">
          {gig.tag}
        </span>
        <span className="text-sm font-semibold">{gig.price}</span>
      </div>
      <h3 className="font-medium leading-snug group-hover:underline">{gig.title}</h3>
      <p className="mt-1 text-xs text-muted">{gig.category} · by {gig.seller}</p>
      <div className="mt-3 flex items-center gap-1 text-sm">
        <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
        <span className="font-medium">{gig.rating}</span>
        <span className="text-muted">({gig.reviews})</span>
      </div>
    </motion.article>
  );
}
