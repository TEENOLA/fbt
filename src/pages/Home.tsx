import { Helmet } from "react-helmet-async";
import Hero from "@/components/sections/Hero";
import FeaturedSpecial from "@/components/sections/FeaturedSpecial";
import ExperienceStrip from "@/components/sections/ExperienceStrip";
import SignatureMenu from "@/components/sections/SignatureMenu";
import WhyLoveUs from "@/components/sections/WhyLoveUs";
import Catering from "@/components/sections/Catering";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import GuestFavorites from "@/components/sections/GuestFavorites";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import ContactCatering from "@/components/sections/ContactCatering";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>
          Funky B&T | Small Chops, Grills, Nigerian Meals & Catering in Gbagada,
          Lagos
        </title>
        <meta
          name="description"
          content="Funky B&T is a Gbagada, Lagos restaurant serving small chops, grills, Nigerian meals, rice dishes and seafood — plus full-service event, birthday, corporate and outdoor catering."
        />
        <link rel="canonical" href="https://funkybandt.com/" />
      </Helmet>

      <main>
        <Hero />
        <ExperienceStrip />
        <SignatureMenu />
        <WhyLoveUs />
        <Catering />
        <Gallery />
        <Reviews />
        <GuestFavorites />
        <FAQ />
        <CTA />
        <ContactCatering />
      </main>
    </>
  );
}
