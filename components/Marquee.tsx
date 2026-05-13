const items = [
  "House Washing",
  "Driveway Cleaning",
  "Deck Restoration",
  "Roof Soft Wash",
  "Concrete & Pavers",
  "Gutter Cleaning",
  "Commercial Storefronts",
  "Fence Brightening",
];

export default function Marquee() {
  // Duplicate for seamless loop
  const loop = [...items, ...items];
  return (
    <section className="bg-ink text-bone py-6 overflow-hidden border-y border-ink-soft">
      <div className="flex animate-marquee whitespace-nowrap">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            <span className="font-display text-2xl md:text-3xl">{item}</span>
            <span className="text-rust text-xl">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
