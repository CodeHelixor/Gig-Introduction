"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FadeIn, Stagger, StaggerItem } from "@/components/FadeIn";
import { pricingPlans } from "@/lib/gigs-data";

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Plans"
        title="Simple, transparent pricing"
        description="Start free. Upgrade when you hire more often or need team features."
      />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <Stagger className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <StaggerItem key={plan.name}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`relative flex h-full flex-col rounded-2xl border p-8 ${
                    plan.highlighted
                      ? "border-foreground bg-foreground text-background shadow-xl"
                      : "border-border bg-white"
                  }`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-0.5 text-xs font-medium text-foreground">
                      Popular
                    </span>
                  )}
                  <h3 className="text-lg font-medium">{plan.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold">{plan.price}</span>
                    {plan.period && (
                      <span className={plan.highlighted ? "text-neutral-400" : "text-muted"}>
                        {plan.period}
                      </span>
                    )}
                  </p>
                  <p
                    className={`mt-2 text-sm ${
                      plan.highlighted ? "text-neutral-400" : "text-muted"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`mt-8 w-full rounded-full py-3 text-sm font-medium transition-transform hover:scale-[1.02] ${
                      plan.highlighted
                        ? "bg-white text-foreground"
                        : "bg-foreground text-background"
                    }`}
                  >
                    Get started
                  </button>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn className="mt-12 text-center text-sm text-muted">
            All plans include access to browse our full gig marketplace. No hidden fees on listing.
          </FadeIn>
        </div>
      </section>
    </>
  );
}
