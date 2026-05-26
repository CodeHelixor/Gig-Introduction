"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GigCard } from "@/components/GigCard";
import { FadeIn } from "@/components/FadeIn";
import { allGigs } from "@/lib/gigs-data";
import { useAuth } from "@/lib/auth-context";

const filters = ["All", "Design", "Development", "Writing", "Marketing", "Video", "Music", "Business"];

export default function GigsPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const { user } = useAuth();

  const filtered = allGigs.filter((gig) => {
    const matchCat = active === "All" || gig.category === active;
    const matchQuery =
      !query ||
      gig.title.toLowerCase().includes(query.toLowerCase()) ||
      gig.seller.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <>
      <PageHero
        eyebrow="Marketplace"
        title="Browse gigs"
        description="Explore thousands of services from verified freelancers. Filter by category or search by keyword."
      />
      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          {user && (
            <FadeIn>
              <p className="mb-6 rounded-xl border border-border bg-accent-soft px-4 py-3 text-sm">
                Signed in as <span className="font-medium">{user.email}</span> — your session is saved in this browser only.
              </p>
            </FadeIn>
          )}

          <FadeIn className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                placeholder="Search gigs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition-shadow focus:ring-2 focus:ring-foreground/10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active === f
                      ? "bg-foreground text-background"
                      : "border border-border text-muted hover:bg-accent-soft"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </FadeIn>

          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((gig, i) => (
                <motion.div
                  key={gig.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <GigCard gig={gig} index={i} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="py-16 text-center text-muted">No gigs match your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
