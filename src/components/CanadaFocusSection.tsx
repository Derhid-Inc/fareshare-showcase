"use client";

import { motion } from "framer-motion";
import { Globe2, MapPin, Shield } from "lucide-react";

import {
  CANADA_CDN_NOTE,
  CANADA_GLOBAL_SIGNALS,
  CANADA_IDENTITY_SIGNALS,
} from "@/lib/seo/canada-content";
import { GlassButton } from "./ui/GlassButton";
import { SafeLink } from "./ui/SafeLink";

export function CanadaFocusSection() {
  return (
    <section id="canada" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0c1210] to-[#0a0a0b]" />
      <div className="noise-overlay absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-emerald-400">
            Canadian-first · Worldwide ready
          </span>
          <h2
            className="font-display text-3xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Made in Canada.{" "}
            <span className="gradient-text">Built for shared life everywhere.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400">
            FareShare is built in Ontario for Canadian households — tax-aware, PIPEDA-minded —
            while FareShare works worldwide with all currencies and everyday receipt formats.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="glass rounded-2xl p-6 md:p-8"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
              <MapPin className="h-5 w-5 text-emerald-400" />
            </div>
            <h3
              className="text-lg font-semibold text-zinc-100"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Canadian identity
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CANADA_IDENTITY_SIGNALS.map((signal) => (
                <li key={signal} className="text-sm leading-relaxed text-zinc-400">
                  <span className="mr-2 text-emerald-400">·</span>
                  {signal}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="glass rounded-2xl p-6 md:p-8"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
              <Globe2 className="h-5 w-5 text-emerald-400" />
            </div>
            <h3
              className="text-lg font-semibold text-zinc-100"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Global by design
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CANADA_GLOBAL_SIGNALS.map((signal) => (
                <li key={signal} className="text-sm leading-relaxed text-zinc-400">
                  <span className="mr-2 text-emerald-400">·</span>
                  {signal}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-zinc-500">
              Canadian-first does not mean Canada-only — trip bills and international roommates
              stay in the same clear flow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.19 }}
            className="glass rounded-2xl p-6 md:p-8"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
              <Shield className="h-5 w-5 text-emerald-400" />
            </div>
            <h3
              className="text-lg font-semibold text-zinc-100"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Canadian audience focus
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">{CANADA_CDN_NOTE}</p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500">
              Privacy posture aligns with PIPEDA principles on this marketing site. Full legal
              detail lives in our privacy and terms pages.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <GlassButton href="/canada">Explore FareShare for Canada</GlassButton>
          <SafeLink
            href="/security-privacy"
            className="text-sm text-zinc-500 transition-colors hover:text-emerald-400"
          >
            Security &amp; privacy
          </SafeLink>
        </motion.div>
      </div>
    </section>
  );
}
