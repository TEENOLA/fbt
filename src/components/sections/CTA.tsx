import Reveal from "@/components/ui/Reveal";
import { useQuote } from "@/context/QuoteContext";

export default function CTA() {
  const { requestQuote } = useQuote();

  return (
    <section
      className="relative py-28 px-5 text-center"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(217,78,31,0.06) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(242,169,59,0.10) 0, transparent 45%)",
      }}
    >
      <Reveal>
        <h2 className="font-display font-bold text-5xl md:text-7xl max-w-3xl mx-auto leading-tight mb-8">
          Let's Feed Your Next Celebration.
        </h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <button onClick={() => requestQuote()} className="btn-cta px-8 py-4 text-base">
            Request a Quote
          </button>
          <a href="#contact" className="btn-outline px-8 py-4 text-base">
            Book Catering
          </a>
        </div>
      </Reveal>
    </section>
  );
}
