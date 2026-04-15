import heroImage from "@/assets/hero-monument.jpg";

const HeroSection = () => {
  return (
    <section className="relative py-0 overflow-hidden">
      {/* Background image */}
      <div className="relative h-[50vh] md:h-[60vh] min-h-[400px]">
        <img
          src={heroImage}
          alt="Памятник женщине-партизанке в белорусском лесу"
          className="w-full h-full object-cover"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite/40 via-graphite/50 to-background" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-3xl mx-auto px-4">
            {/* Decorative element */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-10 bg-bronze-light/60" />
              <svg width="18" height="18" viewBox="0 0 24 24" className="text-bronze-light">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" />
              </svg>
              <div className="h-px w-10 bg-bronze-light/60" />
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-4 drop-shadow-lg">
              Памятники женщинам-партизанам Беларуси
            </h1>

            <p className="font-body text-sm md:text-base text-cream/80 leading-relaxed max-w-2xl mx-auto mb-7">
              Интерактивная карта памятных мест, посвящённых героизму женщин в партизанском движении на территории Беларуси
            </p>

            <a
              href="#map"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bronze-gradient text-cream font-body text-sm font-medium hover:opacity-90 transition-opacity shadow-lg"
            >
              Исследовать карту
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
