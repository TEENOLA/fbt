import { Routes, Route } from "react-router-dom";
import FloatingNav from "@/components/layout/FloatingNav";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import StickyMobileQuote from "@/components/layout/StickyMobileQuote";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <div className="bg-bg min-h-screen">
      <FloatingNav />
      <StickyMobileQuote />
      <WhatsAppButton />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
