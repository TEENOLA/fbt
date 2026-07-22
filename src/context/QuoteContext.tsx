import { createContext, useContext, useState, type ReactNode } from "react";

interface QuoteContextValue {
  requestedService: string | null;
  requestedNote: string | null;
  requestQuote: (service?: string, note?: string) => void;
  clearRequest: () => void;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [requestedService, setRequestedService] = useState<string | null>(null);
  const [requestedNote, setRequestedNote] = useState<string | null>(null);

  function requestQuote(service?: string, note?: string) {
    setRequestedService(service ?? null);
    setRequestedNote(note ?? null);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearRequest() {
    setRequestedService(null);
    setRequestedNote(null);
  }

  return (
    <QuoteContext.Provider value={{ requestedService, requestedNote, requestQuote, clearRequest }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote(): QuoteContextValue {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used within a QuoteProvider");
  return ctx;
}
