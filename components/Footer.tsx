"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-ink text-bone">
      {/* Big wordmark band */}
      <div className="border-b border-bone/15 py-16 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="font-display text-display-1 leading-none text-bone">
            J&amp;J<span className="text-rust">.</span>
          </div>
          <div className="mt-4 text-bone/50 text-sm max-w-md">
            Pressure washing done with patience, the right equipment, and an
            eye on doing it once.
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-b border-bone/15 py-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="font-display text-2xl text-bone">
              10% off your first service.
            </div>
            <div className="text-bone/60 text-sm mt-2">
              Drop your email. No spam. Just a coupon and the occasional
              seasonal reminder.
            </div>
          </div>
          <div className="lg:col-span-7">
            {subscribed ? (
              <div className="text-rust">
                Welcome aboard — check your inbox.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex gap-3 max-w-md lg:ml-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent border-b border-bone/30 py-2 text-bone placeholder:text-bone/40 focus:outline-none focus:border-rust"
                />
                <button
                  type="submit"
                  className="text-sm text-bone hover:text-rust transition-colors link-draw"
                >
                  Subscribe →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="py-8 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-4 justify-between text-[11px] uppercase tracking-[0.25em] text-bone/40">
          <span>© {new Date().getFullYear()} J&amp;J Exterior Solutions</span>
          <span>Burlington, NC · Licensed & insured</span>
          <span>Built with care</span>
        </div>
      </div>
    </footer>
  );
}
