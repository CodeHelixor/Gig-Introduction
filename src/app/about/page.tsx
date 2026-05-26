"use client";

import { PageHero } from "@/components/PageHero";
import { FadeIn, Stagger, StaggerItem } from "@/components/FadeIn";
import { motion } from "framer-motion";

const values = [
  {
    title: "Access for everyone",
    body: "We believe anyone should be able to find paid work or hire help — no gatekeeping.",
  },
  {
    title: "Quality at scale",
    body: "With thousands of gigs across dozens of categories, there is always the right match.",
  },
  {
    title: "Simple by design",
    body: "No clutter. Browse, compare, and connect in a clean, modern experience.",
  },
];

const timeline = [
  { year: "2022", event: "GigFlow founded with 200 beta gigs" },
  { year: "2023", event: "Crossed 5,000 active listings" },
  { year: "2024", event: "Launched 48 categories and global payouts" },
  { year: "2025", event: "12,500+ gigs and 8,200+ freelancers" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We connect people with gigs"
        description="GigFlow is a marketplace built so every person can discover freelance work — or hire the talent they need — without friction."
      />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              Our mission is simple: provide <strong className="font-medium text-foreground">so many gigs</strong> that
              whether you are a student, a founder, or a creative professional, you always find
              something that fits your skills and schedule.
            </p>
          </FadeIn>

          <Stagger className="mt-16 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <motion.div
                  whileHover={{ borderColor: "#d4d4d4" }}
                  className="rounded-2xl border border-border p-6"
                >
                  <h3 className="font-medium">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{v.body}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn className="mt-20">
            <h2 className="mb-8 text-xl font-semibold">Our journey</h2>
            <div className="relative space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex gap-6 border-l border-border py-6 pl-8"
                >
                  <span className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-foreground" />
                  <span className="w-14 shrink-0 text-sm font-semibold">{item.year}</span>
                  <p className="text-muted">{item.event}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
