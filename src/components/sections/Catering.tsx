import Reveal from "@/components/ui/Reveal";
import { cateringPackages } from "@/data/catering";
import { useQuote } from "@/context/QuoteContext";

export default function Catering() {
  const { requestQuote } = useQuote();

  return (
    <section id="catering" className="relative bg-ink text-white py-24 px-5 md:px-10 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop"
        alt="Beautifully arranged catering spread for an event"
        className="hidden lg:block absolute -right-16 top-0 w-[420px] h-[440px] object-cover rounded-3xl shadow-2xl rotate-2 opacity-90"
        style={{
          maskImage: "linear-gradient(to bottom, black 45%, transparent 88%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 88%)",
        }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <p className="eyebrow mb-3 text-accent">Catering</p>
        <Reveal>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-6 max-w-xl">
            We Cater For Every Celebration
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-white/70 max-w-lg mb-14">
            Tell us the occasion and the headcount — we handle the menu, the setup and the
            service, so you can actually enjoy your own event.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cateringPackages.map((pkg) => (
            <Reveal key={pkg.id}>
              <div className="bg-[#1F1A16] border border-white/15 rounded-3xl p-6 shadow-xl hover:bg-[#282019] hover:border-accent/40 transition-colors h-full">
                <h4 className="font-display font-bold text-2xl mb-2">{pkg.name}</h4>
                <p className="text-accent font-semibold text-sm mb-3">{pkg.startingPrice}</p>
                <p className="text-white/70 text-sm mb-6">{pkg.description}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => requestQuote(pkg.service, `I'm interested in: ${pkg.name}`)}
                    className="text-sm font-semibold underline underline-offset-4 decoration-accent"
                  >
                    Learn More
                  </button>
                  <button
                    onClick={() => requestQuote(pkg.service, `I'm interested in: ${pkg.name}`)}
                    className="btn-cta text-xs px-4 py-2"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
