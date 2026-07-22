import type { MenuItem } from "@/types";
import { formatNaira } from "@/lib/format";
import { useQuote } from "@/context/QuoteContext";
import { menuCategoryToService } from "@/data/services";
import Reveal from "./Reveal";

export default function MenuCard({ item, tall }: { item: MenuItem; tall?: boolean }) {
  const { requestQuote } = useQuote();

  function handleEnquire() {
    const service = menuCategoryToService[item.category];
    requestQuote(service, `I'm interested in: ${item.name}`);
  }

  return (
    <Reveal className="masonry-item mb-6">
      <div className="bg-white rounded-3xl overflow-hidden shadow-md card-lift">
        <div className="relative">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className={`w-full object-cover ${tall ? "h-56" : "h-44"}`}
          />
          {item.popular && (
            <span className="absolute top-3 left-3 chip bg-cta text-white px-3 py-1.5 rounded-full">
              Popular
            </span>
          )}
        </div>
        <div className="p-5">
          <h4 className="font-display font-bold text-xl mb-1">{item.name}</h4>
          <p className="text-sm text-body mb-3">{item.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold">From {formatNaira(item.price)}</span>
              <span className="text-xs text-cta">
                {item.spiceLevel > 0 ? "🌶️".repeat(item.spiceLevel) : "—"}
              </span>
            </div>
            <button className="btn-cta text-xs px-4 py-2" onClick={handleEnquire}>
              Enquire
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
