"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const works = [
  { src: "/images/work-1.jpg", caption: "Vinyl siding · Mebane", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/work-2.jpg", caption: "Concrete driveway · Burlington" },
  { src: "/images/work-3.jpg", caption: "Cedar deck · Graham" },
  { src: "/images/work-4.jpg", caption: "Brick storefront · Elon" },
  { src: "/images/work-5.jpg", caption: "Pool deck · Whitsett", span: "md:col-span-2" },
];

export default function Work() {
  return (
    <section id="work" className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
            Recent work
          </div>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-display-2 text-ink">
            See the <span className="italic font-light">difference</span>.
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[240px]">
        {works.map((work, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden bg-ink/5 ${work.span ?? ""}`}
          >
            <Image
              src={work.src}
              alt={work.caption}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-4 left-4 right-4 text-bone text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
              {work.caption}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
