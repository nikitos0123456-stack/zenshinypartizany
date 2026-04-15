import { useState } from "react";
import { monuments, Monument } from "@/data/monuments";
import { monumentImages } from "@/data/monumentImages";
import { MapPin } from "lucide-react";

interface BelarusMapProps {
  onMarkerClick: (monument: Monument) => void;
  selectedId?: string;
}

const BelarusMap = ({ onMarkerClick, selectedId }: BelarusMapProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const getCardPosition = (coords: { x: number; y: number }) => {
    const isRightSide = coords.x > 55;
    const isTopSide = coords.y < 25;
    return {
      horizontal: isRightSide ? "right" : "left",
      vertical: isTopSide ? "below" : "above",
    };
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-[5/4]">
      {/* Accurate Belarus SVG map */}
      <svg
        viewBox="0 0 560 440"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Realistic Belarus border */}
        <path
          d="M 28 56 L 45 40 L 67 32 L 84 48 L 112 56 L 134 48 L 157 40 L 179 48 L 196 56 L 224 48 L 241 32 L 258 24 L 280 32 L 297 40 L 314 48 L 336 56 L 358 48 L 381 40 L 403 32 L 420 24 L 448 32 L 465 48 L 493 56 L 504 80 L 521 104 L 532 136 L 543 160 L 549 184 L 543 216 L 532 240 L 521 264 L 504 296 L 493 320 L 476 344 L 465 360 L 448 376 L 420 392 L 392 400 L 364 408 L 336 400 L 308 392 L 280 400 L 252 408 L 224 400 L 196 392 L 168 400 L 140 408 L 112 400 L 84 392 L 56 376 L 39 360 L 28 336 L 22 312 L 28 296 L 45 280 L 28 256 L 17 240 L 11 216 L 28 200 L 45 184 L 50 160 L 45 136 L 34 120 L 22 96 L 28 72 Z"
          className="fill-cream-dark stroke-forest/40"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Subtle region dividers */}
        <line x1="196" y1="56" x2="196" y2="392" className="stroke-forest/8" strokeWidth="0.8" strokeDasharray="6 4" />
        <line x1="380" y1="40" x2="420" y2="392" className="stroke-forest/8" strokeWidth="0.8" strokeDasharray="6 4" />
        <line x1="28" y1="220" x2="549" y2="220" className="stroke-forest/8" strokeWidth="0.8" strokeDasharray="6 4" />

        {/* Region labels */}
        <text x="70" y="180" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Гродненская</text>
        <text x="255" y="130" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Витебская</text>
        <text x="430" y="165" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Могилёвская</text>
        <text x="230" y="290" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Минская</text>
        <text x="80" y="360" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Брестская</text>
        <text x="400" y="340" className="fill-forest/12" fontSize="13" fontFamily="Inter" fontWeight="300">Гомельская</text>
      </svg>

      {/* Monument markers overlay */}
      {monuments.map((monument) => {
        const pos = getCardPosition(monument.coordinates);
        const isHovered = hoveredId === monument.id;
        const isSelected = selectedId === monument.id;

        return (
          <div
            key={monument.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${monument.coordinates.x}%`,
              top: `${monument.coordinates.y}%`,
              zIndex: isHovered || isSelected ? 30 : 10,
            }}
            onMouseEnter={() => setHoveredId(monument.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <button
              onClick={() => onMarkerClick(monument)}
              className={`relative group transition-all duration-300 ${
                isSelected ? "scale-125" : "hover:scale-110"
              }`}
              aria-label={`Памятник: ${monument.name}, ${monument.location}`}
            >
              <div
                className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
                  isSelected ? "bg-bronze" : "bg-bronze/50"
                }`}
                style={{ animationDuration: "2s" }}
              />
              <div
                className={`w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                  isSelected || isHovered
                    ? "bronze-gradient shadow-bronze/40"
                    : "bg-forest shadow-forest/30"
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-cream">
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                    fill="currentColor" opacity="0.9"
                  />
                  <circle cx="12" cy="9" r="2.5" fill="hsl(40, 30%, 95%)" />
                </svg>
              </div>
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1 text-[10px] md:text-xs font-body font-semibold text-graphite whitespace-nowrap opacity-80 group-hover:opacity-100 transition-opacity drop-shadow-sm">
                {monument.location}
              </span>
            </button>

            {/* Hover preview card */}
            {isHovered && (
              <div
                className={`absolute w-56 md:w-64 bg-cream rounded-xl shadow-2xl border border-bronze/20 overflow-hidden animate-scale-in pointer-events-none ${
                  pos.horizontal === "left" ? "left-6" : "right-6"
                } ${pos.vertical === "above" ? "bottom-0" : "top-0"}`}
              >
                <div className="relative h-32 md:h-36 overflow-hidden">
                  <img
                    src={monumentImages[monument.id]}
                    alt={monument.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width={640}
                    height={512}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/50 to-transparent" />
                  <span className="absolute bottom-2 left-3 right-3 font-heading text-sm font-bold text-cream leading-tight drop-shadow">
                    {monument.name}
                  </span>
                </div>
                <div className="p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-bronze shrink-0" />
                    <span className="font-body text-[11px] text-muted-foreground truncate">
                      {monument.address}
                    </span>
                  </div>
                  <p className="font-body text-[11px] leading-relaxed text-foreground/80 line-clamp-3">
                    {monument.description}
                  </p>
                  <p className="font-body text-[10px] text-bronze font-medium pt-1">
                    Нажмите для подробностей →
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BelarusMap;
