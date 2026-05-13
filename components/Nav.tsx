"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Phone } from "lucide-react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
  });

  return (
    <motion.nav
      initial={false}
      animate={{
        backgroundColor: scrolled ? "rgba(244,239,230,0.92)" : "rgba(244,239,230,0)",
        borderColor: scrolled ? "var(--line)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 inset-x-0 z-50 border-b"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-2xl text-ink leading-none">J&amp;J</span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-ink/60 hidden sm:inline">
            Exterior Solutions
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/80 hover:text-ink link-draw"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="tel:3363404878"
          className="group flex items-center gap-2 text-sm font-medium text-ink hover:text-rust transition-colors"
        >
          <Phone size={14} strokeWidth={2.25} className="group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">(336) 340-4878</span>
        </a>
      </div>
    </motion.nav>
  );
}
