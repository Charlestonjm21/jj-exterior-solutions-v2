"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col pt-20 pb-12 grain overflow-hidden">
      {/* Top eyebrow band */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-[1400px] w-full mx-auto px-6 lg:px-12 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-ink/50 relative z-10"
      >
        <span>Est. 2009 · Burlington, NC</span>
        <span className="hidden md:inline">15+ years of craft</span>
        <span>No. 001 — Pressure Washing</span>
      </motion.div>

      <div className="flex-1 max-w-[1400px] w-full mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-8 mt-12 lg:mt-24 relative z-10">
        {/* Headline column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1 className="font-display text-display-1 text-ink">
            {["Bring", "your home", "back to", "life."].map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {word === "life." ? (
                  <span className="italic font-light">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 max-w-md text-lg text-ink/70 leading-relaxed"
          >
            Soft wash, pressure wash, and surface cleaning for homes and
            businesses across the Piedmont Triad — done the right way, the
            first time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-ink text-bone px-7 py-4 rounded-full hover:bg-rust transition-colors duration-300"
            >
              <span className="text-sm font-medium tracking-wide">Get a free quote</span>
              <ArrowDownRight
                size={16}
                className="group-hover:rotate-[-45deg] transition-transform duration-500"
              />
            </a>
            <a href="#work" className="text-sm text-ink/70 hover:text-ink link-draw">
              See recent work →
            </a>
          </motion.div>
        </div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[500px]"
        >
          <div className="absolute inset-0 bg-ink/5 rounded-sm overflow-hidden">
            {/* Replace with /public/images/hero.jpg */}
            <Image
              src="/images/hero.jpg"
              alt="Before and after pressure washing"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          {/* Caption */}
          <div className="absolute -bottom-2 -left-2 bg-bone px-4 py-3 border border-line max-w-[200px]">
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
              Burlington, NC
            </div>
            <div className="text-xs text-ink/80">
              Two-story vinyl siding · soft wash · completed in 3 hours
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="max-w-[1400px] w-full mx-auto px-6 lg:px-12 mt-12 flex items-end justify-between text-[11px] uppercase tracking-[0.25em] text-ink/40 relative z-10"
      >
        <span>Scroll</span>
        <span className="hidden md:inline">Licensed · Insured · Local</span>
      </motion.div>
    </section>
  );
}
