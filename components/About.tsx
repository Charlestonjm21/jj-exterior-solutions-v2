"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "15+", label: "Years in business" },
  { value: "2,400+", label: "Homes washed" },
  { value: "4.9", label: "Average rating" },
  { value: "100%", label: "Locally owned" },
];

const steps = [
  {
    no: "I",
    title: "We come look",
    desc: "Free, no-pressure walkthrough. We measure, note the surface types, and flag anything that needs special care.",
  },
  {
    no: "II",
    title: "You get a quote",
    desc: "Itemized, in writing, valid for 30 days. No vague ranges, no surprise fees on the back end.",
  },
  {
    no: "III",
    title: "We get to work",
    desc: "Commercial-grade equipment, biodegradable solutions, and a clean job site when we leave. Pictures included.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-ink text-bone py-32 px-6 lg:px-12 relative grain">
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 mb-32 border-b border-bone/15 pb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="font-display text-5xl md:text-6xl text-bone tabular-nums">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-[0.25em] text-bone/50 mt-3">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.25em] text-bone/50 mb-4">
              How it works
            </div>
            <h2 className="font-display text-display-2 text-bone">
              A simple, <span className="italic font-light">honest</span> process.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8">
            <p className="text-bone/70 leading-relaxed text-lg max-w-xl">
              Pressure washing has too many fly-by-night operators. We're not
              one of them. Here's exactly what happens when you call us.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-bone/15">
          {steps.map((step, i) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="bg-ink p-8 lg:p-10"
            >
              <div className="font-display text-xl text-rust mb-6">
                {step.no}
              </div>
              <h3 className="font-display text-2xl text-bone mb-4">
                {step.title}
              </h3>
              <p className="text-bone/65 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
