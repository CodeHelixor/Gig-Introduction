"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/PageHero";
import { FadeIn, Stagger, StaggerItem } from "@/components/FadeIn";

const steps = [
  {
    step: "01",
    title: "Sign in with Google",
    text: "Create your account in one click. We only receive your email and profile with your permission.",
  },
  {
    step: "02",
    title: "Browse or post a gig",
    text: "Search by category, compare prices and ratings, or list your own service in minutes.",
  },
  {
    step: "03",
    title: "Connect & deliver",
    text: "Message the seller, agree on scope, and get work delivered — all tracked in one place.",
  },
  {
    step: "04",
    title: "Review & repeat",
    text: "Leave a review, save favorites, and come back anytime for your next project.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="How GigFlow works"
        description="Four simple steps from sign-up to finished work — designed for buyers and sellers alike."
      />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Stagger className="grid gap-8 sm:grid-cols-2">
            {steps.map((s) => (
              <StaggerItem key={s.step}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="rounded-2xl border border-border p-8"
                >
                  <span className="text-4xl font-light text-muted/30">{s.step}</span>
                  <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{s.text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn className="mt-16 text-center">
            <p className="text-muted">Ready to try it?</p>
            <Link
              href="/gigs"
              className="mt-4 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
            >
              Start browsing
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
