"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FadeIn, Stagger, StaggerItem } from "@/components/FadeIn";
import { categories } from "@/lib/gigs-data";

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Explore"
        title="Gig categories"
        description="From design to development, writing to wellness — find gigs in every field."
      />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <StaggerItem key={cat.slug}>
                <Link href={`/gigs?cat=${cat.slug}`}>
                  <motion.div
                    whileHover={{ y: -6, boxShadow: "0 12px 40px rgba(0,0,0,0.06)" }}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 min-h-[140px]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-2xl font-light text-muted/40">
                        {cat.label.charAt(0)}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div>
                      <h3 className="font-medium leading-snug">{cat.label}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {cat.count.toLocaleString()} gigs
                      </p>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn className="mt-16 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-muted">
              Don&apos;t see your niche?{" "}
              <Link href="/contact" className="font-medium text-foreground underline-offset-2 hover:underline">
                Suggest a category
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
