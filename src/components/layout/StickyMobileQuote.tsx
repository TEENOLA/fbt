import { ClipboardList } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export default function StickyMobileQuote() {
  const { requestQuote } = useQuote();

  return (
    <div className="fixed md:hidden bottom-0 left-0 right-0 z-40 p-3 bg-bg/95 backdrop-blur border-t border-black/10">
      <button onClick={() => requestQuote()} className="btn-cta w-full py-3 flex items-center justify-center gap-2">
        <ClipboardList className="w-4 h-4" /> Request a Quote
      </button>
    </div>
  );
}
