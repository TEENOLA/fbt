import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { useQuote } from "@/context/QuoteContext";

const stats = [
  { label: "Fresh Daily", detail: "Cooked to order, never sitting" },
  { label: "Delivery Available", detail: "Across Gbagada & wider Lagos" },
  { label: "Event Catering", detail: "From 20 guests to full weddings" },
];

export default function Hero() {
  const { requestQuote } = useQuote();

  return (
    <section
      id="top"
      className="relative pt-36 md:pt-44 pb-20 px-5 md:px-10 max-w-7xl mx-auto"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(217,78,31,0.06) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(242,169,59,0.10) 0, transparent 45%)",
      }}
    >
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="eyebrow mb-4">
            Gbagada, Lagos · Est. Small Chops &amp; Catering
          </p>
          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.02] mb-6">
            Food Worth
            <br />
            Gathering For.
          </h1>
          <p className="text-lg max-w-md mb-8 text-body">
            Small chops, grills and Nigerian classics made fresh in Gbagada —
            and catering that turns any gathering, big or small, into the one
            everyone talks about.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <button
              onClick={() => requestQuote()}
              className="btn-cta px-7 py-4 text-base"
            >
              Request a Quote
            </button>
            <a href="#catering" className="btn-outline px-7 py-4 text-base">
              Book Catering
            </a>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            {/* <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-md">
              <div className="text-accent flex">
                ★★★★<span className="opacity-30">★</span>
              </div>
              <div className="text-xs leading-tight">
                <p className="font-bold text-heading">4.0 Rating</p>
                <p className="text-body">27 Reviews</p>
              </div>
            </div> */}
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[440px] sm:h-[520px] md:h-[600px]"
        >
          <img
            src="/src/images/hero/seafood-platter.jpg"
            alt="Funky B&T seafood platter with shrimp, rice and vegetables served at an event"
            className="absolute top-0 left-4 w-[62%] rounded-3xl shadow-2xl -rotate-3 object-cover h-[58%] card-lift"
          />
          <img
            src="/src/images/hero/suya-meat.jpg"
            alt="Chafing dish of grilled suya and peppered meat skewers catered by Funky B&T"
            className="absolute top-6 right-0 w-[48%] rounded-3xl shadow-2xl rotate-2 object-cover h-[46%] card-lift"
          />
          <img
            src="/src/images/hero/catering-spread.jpg"
            alt="Funky B&T catering spread with jollof rice and grilled meat in chafing dishes"
            className="absolute bottom-16 left-0 w-[52%] rounded-3xl shadow-2xl rotate-1 object-cover h-[42%] card-lift"
          />
          <img
            src="/src/images/hero/small-chops-cups.jpg"
            alt="Funky B&T small chops served in individual cups for a party"
            className="absolute bottom-0 right-2 w-[46%] rounded-3xl shadow-2xl -rotate-3 object-cover h-[38%] card-lift"
          />
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 z-10 max-w-[220px]">
            <span
              className="w-2.5 h-2.5 rounded-full bg-cta flex-shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold">
              "Ordered small chops for 40 guests — gone in an hour!"
            </p>
          </div>
        </motion.div>
      </div>

      <Reveal className="grid grid-cols-3 gap-4 md:gap-8 mt-20 md:mt-24">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="text-center md:text-left border-t-2 border-accent pt-4"
          >
            <p className="font-display font-bold text-2xl md:text-3xl">
              {stat.label}
            </p>
            <p className="text-sm mt-1">{stat.detail}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
