"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    quote:
      "They washed our two-story brick and the difference is unreal. Showed up exactly when they said they would, finished in half a day, and the price matched the quote.",
    author: "Linda M.",
    location: "Burlington, NC",
  },
  {
    quote:
      "Hired J&J for our restaurant patio and sidewalks. Came back twice a year now. Easy to schedule, never an issue.",
    author: "David R.",
    location: "Elon, NC",
  },
  {
    quote:
      "I was skeptical of soft washing but they explained the chemistry. Roof looks ten years younger and the bushes are fine.",
    author: "Marcus T.",
    location: "Mebane, NC",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
            Word of mouth
          </div>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-display-2 text-ink">
            What neighbors <span className="italic font-light">say</span>.
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-px bg-line border border-line">
        {reviews.map((review, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="bg-bone p-8 lg:p-10 flex flex-col"
          >
            <div className="font-display text-5xl text-rust leading-none mb-6">
              &ldquo;
            </div>
            <blockquote className="text-ink/85 leading-relaxed flex-1 text-[15px]">
              {review.quote}
            </blockquote>
            <figcaption className="mt-8 pt-6 border-t border-line">
              <div className="text-ink font-medium text-sm">{review.author}</div>
              <div className="text-ink/50 text-xs mt-1">{review.location}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
