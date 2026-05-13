"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, MapPin, Clock, Mail, ArrowDownRight } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Wire up to your form handler (Resend, Formspree, etc.)
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-bone-soft py-32 px-6 lg:px-12 relative grain">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: heading + info */}
          <div className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
              Get in touch
            </div>
            <h2 className="font-display text-display-2 text-ink mb-10">
              Tell us about <br />
              your <span className="italic font-light">place</span>.
            </h2>
            <p className="text-ink/70 leading-relaxed mb-12 max-w-md">
              Send a few details and we'll come look. Most quotes go out the
              same day. No deposits, no hard sell.
            </p>

            <div className="space-y-6">
              <a
                href="tel:3363404878"
                className="flex items-start gap-4 group"
              >
                <Phone size={18} className="text-rust mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                    Call or text
                  </div>
                  <div className="font-display text-2xl text-ink group-hover:text-rust transition-colors">
                    (336) 340-4878
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-rust mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                    Service area
                  </div>
                  <div className="text-ink">
                    Huffman Mill Rd, Burlington, NC 27215
                    <br />
                    <span className="text-ink/60 text-sm">
                      Serving Alamance & surrounding counties
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={18} className="text-rust mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                    Hours
                  </div>
                  <div className="text-ink">
                    Mon–Sun · 9:00 AM – 8:00 PM
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={18} className="text-rust mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-1">
                    Email
                  </div>
                  <a
                    href="mailto:info@jandjexteriors.com"
                    className="text-ink hover:text-rust transition-colors link-draw"
                  >
                    info@jandjexteriors.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="bg-bone border border-line p-12 text-center">
                <div className="font-display text-3xl text-ink mb-4">
                  Thank you.
                </div>
                <p className="text-ink/70">
                  We got it. Expect a call or text within a few hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-bone border border-line p-8 lg:p-10 space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <Field label="Name" name="name" required />
                  <Field label="Phone" name="phone" type="tel" required />
                </div>
                <Field label="Email" name="email" type="email" required />
                <Field label="Address" name="address" />
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-2">
                    What needs cleaning?
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full bg-transparent border-b border-ink/20 py-2 text-ink focus:outline-none focus:border-rust transition-colors resize-none"
                    placeholder="House, driveway, deck, etc."
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-ink text-bone px-7 py-4 rounded-full hover:bg-rust transition-colors duration-300"
                >
                  <span className="text-sm font-medium tracking-wide">
                    Send it
                  </span>
                  <ArrowDownRight
                    size={16}
                    className="group-hover:rotate-[-45deg] transition-transform duration-500"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-2">
        {label} {required && <span className="text-rust">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-ink/20 py-2 text-ink focus:outline-none focus:border-rust transition-colors"
      />
    </div>
  );
}
