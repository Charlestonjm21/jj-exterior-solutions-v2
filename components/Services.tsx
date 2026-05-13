"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    no: "01",
    title: "House Washing",
    desc: "Low-pressure soft wash for vinyl, brick, and stucco. Safe for paint, plants, and pets — removes algae, mildew, and dirt without etching the surface.",
    starting: "$249",
  },
  {
    no: "02",
    title: "Driveways & Concrete",
    desc: "Surface-cleaner pass plus post-treatment to lift oil, rust, and embedded grime. Sealing available on request.",
    starting: "$179",
  },
  {
    no: "03",
    title: "Decks, Fences & Patios",
    desc: "Wood-safe cleaning and brightening to restore the original tone. Pre-stain prep included if you're refinishing.",
    starting: "$299",
  },
  {
    no: "04",
    title: "Commercial & Storefronts",
    desc: "Sidewalks, dumpster pads, drive-thrus, and building exteriors on a schedule that doesn't disrupt your business.",
    starting: "Quote",
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
            What we do
          </div>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-display-2 text-ink">
            Four services. <span className="italic font-light">Done well.</span>
          </h2>
          <p className="mt-6 max-w-xl text-ink/70 leading-relaxed">
            We chose not to be a jack-of-all-trades. These are what we do every
            day, and what we've gotten ridiculously good at.
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        {services.map((service, i) => (
          <motion.div
            key={service.no}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="group border-b border-line py-10 grid lg:grid-cols-12 gap-6 items-start cursor-default relative"
          >
            {/* Hover background slide */}
            <motion.div
              initial={false}
              animate={{
                scaleX: active === i ? 1 : 0,
                opacity: active === i ? 1 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="absolute inset-0 bg-bone-soft -z-10"
            />

            <div className="lg:col-span-1 text-sm text-ink/40 tabular-nums">
              {service.no}
            </div>
            <div className="lg:col-span-4">
              <h3 className="font-display text-3xl text-ink group-hover:translate-x-2 transition-transform duration-500">
                {service.title}
              </h3>
            </div>
            <div className="lg:col-span-5 text-ink/70 leading-relaxed text-[15px]">
              {service.desc}
            </div>
            <div className="lg:col-span-2 lg:text-right">
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink/40 mb-1">
                Starting
              </div>
              <div className="font-display text-2xl text-ink">{service.starting}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
