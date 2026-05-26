"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FadeIn } from "@/components/FadeIn";
import { useAuth } from "@/lib/auth-context";

export default function ContactPage() {
  const { user } = useAuth();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact us"
        description="Questions about gigs, partnerships, or your account? We typically reply within one business day."
      />
      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="space-y-6 text-sm text-muted">
              <div>
                <p className="font-medium text-foreground">Email</p>
                <p>hello@gigflow.example</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Support hours</p>
                <p>Mon–Fri, 9am–6pm EST</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Office</p>
                <p>Remote-first — serving clients worldwide</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn>
            <motion.form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border p-8"
              initial={false}
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <p className="text-lg font-medium">Message sent!</p>
                  <p className="mt-2 text-sm text-muted">
                    This is a demo — no backend is connected.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        required
                        className="w-full rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        defaultValue={user?.email ?? ""}
                        className="w-full rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-xs font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        className="w-full resize-none rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-medium text-background transition-transform hover:scale-[1.01]"
                  >
                    <Send className="h-4 w-4" />
                    Send message
                  </button>
                </>
              )}
            </motion.form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
