"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/FadeIn";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { GigCard } from "@/components/GigCard";
import { featuredGigs, stats } from "@/lib/gigs-data";
import { useAuth } from "@/lib/auth-context";

const features = [
  {
    icon: Sparkles,
    title: "Thousands of gigs",
    text: "Browse design, dev, writing, marketing, and more — all in one place.",
  },
  {
    icon: Zap,
    title: "Fast matching",
    text: "Find the right freelancer in minutes with smart filters and categories.",
  },
  {
    icon: Shield,
    title: "Trusted sellers",
    text: "Every gig is reviewed. Ratings and reviews help you hire with confidence.",
  },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:pt-24">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent-soft to-transparent opacity-80"
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="relative mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            12,500+ gigs live now
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl sm:leading-[1.1]"
          >
            So many gigs.
            <br />
            <span className="text-muted">One platform for you.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto mt-6 max-w-xl text-lg text-muted"
          >
            GigFlow gives every person access to freelance work and talent — whether
            you need a logo, a website, or a full marketing campaign.
          </motion.p>

          {user && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-muted"
            >
              Welcome back, <span className="font-medium text-foreground">{user.name}</span>
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/gigs"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              Browse gigs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-accent-soft"
            >
              How it works
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border bg-accent-soft/50 px-5 py-14">
        <Stagger className="mx-auto grid max-w-6xl grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mb-12 text-center">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Why GigFlow?
            </h2>
            <p className="mt-2 text-muted">Everything you need to hire or earn.</p>
          </FadeIn>
          <Stagger className="grid gap-6 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-border bg-white px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Featured gigs</h2>
              <p className="mt-1 text-muted">Hand-picked work from top sellers.</p>
            </div>
            <Link
              href="/gigs"
              className="text-sm font-medium underline-offset-4 hover:underline"
            >
              View all →
            </Link>
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGigs.map((gig, i) => (
              <GigCard key={gig.id} gig={gig} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <FadeIn>
          <motion.div
            whileInView={{ scale: [0.98, 1] }}
            viewport={{ once: true }}
            className="mx-auto max-w-6xl rounded-3xl border border-border bg-foreground px-8 py-14 text-center text-background sm:px-16"
          >
            <h2 className="text-2xl font-semibold sm:text-3xl">Ready to get started?</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-neutral-400">
              Sign in with Google to save your favorites and unlock personalized recommendations.
            </p>
            <Link
              href="/gigs"
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-foreground transition-transform hover:scale-[1.02]"
            >
              Explore gigs
            </Link>
          </motion.div>
        </FadeIn>
      </section>
    </>
  );
}
