import { menuItems } from "@/data/menu";
import { formatNaira } from "@/lib/format";
import Reveal from "@/components/ui/Reveal";

export default function GuestFavorites() {
  const favorites = menuItems.slice(0, 8);

  return (
    <section className="px-5 md:px-10 max-w-7xl mx-auto py-16">
      <Reveal>
        <h3 className="font-display font-bold text-3xl mb-8">Guest Favorites</h3>
      </Reveal>
      <div className="flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 no-scrollbar">
        {favorites.map((item) => (
          <div key={item.id} className="min-w-[160px] bg-white rounded-2xl shadow-md overflow-hidden flex-shrink-0">
            <img src={item.image} alt={item.name} className="w-full h-24 object-cover" loading="lazy" />
            <div className="p-3">
              <p className="text-sm font-semibold leading-tight">{item.name}</p>
              <p className="text-xs text-cta font-bold mt-1">From {formatNaira(item.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
