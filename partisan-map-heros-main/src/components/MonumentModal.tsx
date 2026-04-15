import { Monument } from "@/data/monuments";
import { monumentImages } from "@/data/monumentImages";
import { X, MapPin, Star } from "lucide-react";
import { useEffect } from "react";

interface MonumentModalProps {
  monument: Monument | null;
  onClose: () => void;
}

const MonumentModal = ({ monument, onClose }: MonumentModalProps) => {
  useEffect(() => {
    if (monument) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [monument]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!monument) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8" onClick={onClose}>
      <div className="absolute inset-0 bg-graphite/60 backdrop-blur-sm animate-fade-in" />
      <div
        className="relative bg-cream rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-graphite/70 flex items-center justify-center text-cream hover:bg-graphite transition-colors"
          aria-label="Закрыть"
        >
          <X size={16} />
        </button>

        <div className="relative h-52 md:h-64 overflow-hidden rounded-t-xl">
          <img
            src={monumentImages[monument.id]}
            alt={monument.name}
            className="w-full h-full object-cover"
            loading="lazy"
            width={640}
            height={512}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-cream leading-tight">
              {monument.name}
            </h3>
          </div>
        </div>

        <div className="p-5 md:p-6 space-y-4">
          <div className="flex items-start gap-2">
            <MapPin size={16} className="text-bronze mt-0.5 shrink-0" />
            <div>
              <p className="font-body text-sm font-medium text-graphite">{monument.location}</p>
              <p className="font-body text-xs text-muted-foreground">{monument.address}</p>
            </div>
          </div>

          {monument.heroName && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bronze/10 border border-bronze/20">
              <Star size={14} className="text-bronze shrink-0" />
              <span className="font-body text-sm font-medium text-forest">{monument.heroName}</span>
            </div>
          )}

          <p className="font-body text-sm leading-relaxed text-foreground/85">{monument.description}</p>

          <div className="h-px bg-border" />

          <div className="flex items-center gap-3 p-3 rounded-lg bg-cream-dark">
            <div className="w-16 h-16 bg-forest/10 rounded-lg flex items-center justify-center border border-forest/20">
              <svg viewBox="0 0 24 24" width="28" height="28" className="text-forest">
                <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
                <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" />
                <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
                <rect x="14" y="14" width="3" height="3" fill="currentColor" />
                <rect x="18" y="18" width="3" height="3" fill="currentColor" />
                <rect x="14" y="18" width="3" height="3" fill="currentColor" opacity="0.5" />
                <rect x="18" y="14" width="3" height="3" fill="currentColor" opacity="0.5" />
              </svg>
            </div>
            <div>
              <p className="font-body text-xs font-medium text-forest">QR-код для навигации</p>
              <p className="font-body text-[11px] text-muted-foreground">Отсканируйте для построения маршрута</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonumentModal;
