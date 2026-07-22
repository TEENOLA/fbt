const items = [
  "Dine In",
  "Delivery",
  "Drive Through",
  "Outdoor Catering",
  "Corporate Events",
  "Birthday Parties",
  "Small Chops",
  "Grills",
];

export default function ExperienceStrip() {
  const doubled = [...items, ...items];

  return (
    <section className="py-6 bg-heading text-white overflow-hidden">
      <div className="overflow-hidden whitespace-nowrap">
        <div className="inline-flex gap-10 animate-marquee font-display text-2xl md:text-3xl font-semibold">
          {doubled.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10">
              {item}
              <span className="text-accent">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
