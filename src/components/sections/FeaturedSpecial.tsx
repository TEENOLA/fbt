import Reveal from "@/components/ui/Reveal";
import { useQuote } from "@/context/QuoteContext";
import { formatNaira } from "@/lib/format";

const tags = ["Turkey", "Jollof Rice", "Plantain", "Coleslaw"];
const PRICE = 8500;
const DISH_NAME = "Peppered Turkey & Party Jollof";

export default function FeaturedSpecial() {
  const { requestQuote } = useQuote();

  return (
    <section className="px-5 md:px-10 max-w-7xl mx-auto my-24">
      <Reveal className="grid lg:grid-cols-2 gap-0 rounded-4xl overflow-hidden shadow-2xl bg-white">
        <div className="h-72 lg:h-auto">
          <img
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1200&auto=format&fit=crop"
            alt="Chef's recommendation: peppered turkey and jollof rice platter"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <p className="eyebrow mb-3">Chef's Recommendation</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Peppered Turkey &amp; Party Jollof
          </h2>
          <p className="text-body mb-6 max-w-md">
            Smoked turkey glazed in our house pepper sauce, served over slow-fire party jollof
            with fried plantain and a side of coleslaw. The dish our regulars reorder most.
          </p>
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {tags.map((tag) => (
              <span key={tag} className="chip bg-accent/20 text-cta px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <p className="font-display font-bold text-3xl">From {formatNaira(PRICE)}</p>
            <button
              className="btn-cta px-6 py-3"
              onClick={() => requestQuote("Nigerian Meals", `I'm interested in: ${DISH_NAME}`)}
            >
              Enquire About This Dish
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
