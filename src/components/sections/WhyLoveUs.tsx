import Reveal from "@/components/ui/Reveal";

const blocks = [
  {
    number: "01",
    eyebrow: "01 — Ingredients",
    title: "Fresh Ingredients, Every Order",
    text: "We shop daily, not weekly. Vegetables, fish and meat are sourced the morning they're cooked, so what reaches your table tastes like it was made for you, not held in a warmer.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=900&auto=format&fit=crop",
    alt: "Fresh vegetables and ingredients prepared for cooking",
    reverse: false,
    numSide: "left" as const,
  },
  {
    number: "02",
    eyebrow: "02 — Delivery",
    title: "Fast, Reliable Delivery",
    text: "From Gbagada across greater Lagos, our riders know the fastest routes and keep your food properly packed and still hot on arrival.",
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=900&auto=format&fit=crop",
    alt: "Rider delivering food packages in Lagos",
    reverse: true,
    numSide: "right" as const,
  },
  {
    number: "03",
    eyebrow: "03 — Catering",
    title: "An Experienced Catering Team",
    text: "Weddings, office lunches, outdoor parties, church programs — our catering team has run events of every size across Lagos and plans around your guests, not the other way round.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=900&auto=format&fit=crop",
    alt: "Catering team setting up food for an event",
    reverse: false,
    numSide: "left" as const,
  },
];

export default function WhyLoveUs() {
  return (
    <section id="about" className="px-5 md:px-10 max-w-6xl mx-auto py-20 space-y-24">
      {blocks.map((block) => (
        <Reveal key={block.number} className="grid md:grid-cols-2 gap-10 items-center relative">
          <span
            className={`num-bg -top-16 hidden md:block ${block.numSide === "left" ? "-left-4" : "-right-4"}`}
          >
            {block.number}
          </span>
          <img
            src={block.image}
            alt={block.alt}
            className={`rounded-3xl shadow-xl w-full h-80 object-cover relative z-10 ${
              block.reverse ? "md:order-2" : ""
            }`}
          />
          <div className={`relative z-10 ${block.reverse ? "md:order-1" : ""}`}>
            <p className="eyebrow mb-3">{block.eyebrow}</p>
            <h3 className="font-display font-bold text-4xl mb-4">{block.title}</h3>
            <p className="text-body max-w-md">{block.text}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
