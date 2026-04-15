import { useState, useCallback } from "react";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import BelarusMap from "@/components/BelarusMap";
import MonumentModal from "@/components/MonumentModal";
import AboutSection from "@/components/AboutSection";
import SiteFooter from "@/components/SiteFooter";
import { Monument } from "@/data/monuments";

const Index = () => {
  const [selected, setSelected] = useState<Monument | null>(null);

  const handleMarkerClick = useCallback((monument: Monument) => {
    setSelected(monument);
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />

      {/* Map section */}
      <section id="map" className="py-12 md:py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mb-3">
              Карта памятников
            </h2>
            <p className="font-body text-sm text-muted-foreground">
              Нажмите на метку, чтобы узнать подробнее о памятнике
            </p>
          </div>
          <BelarusMap onMarkerClick={handleMarkerClick} selectedId={selected?.id} />
        </div>
      </section>

      <AboutSection />
      <SiteFooter />

      <MonumentModal monument={selected} onClose={handleClose} />
    </div>
  );
};

export default Index;
