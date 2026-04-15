const SiteFooter = () => (
  <footer className="py-8 bg-forest text-cream/70">
    <div className="container text-center px-4">
      <p className="font-heading text-lg font-semibold text-cream/90 mb-2">
        Партизанки Беларуси
      </p>
      <p className="font-body text-xs leading-relaxed max-w-md mx-auto">
        Проект посвящён сохранению памяти о подвиге женщин в партизанском движении Беларуси в годы Великой Отечественной войны.
      </p>
      <div className="h-px bg-cream/10 my-4 max-w-xs mx-auto" />
      <p className="font-body text-[11px] text-cream/40">
        © {new Date().getFullYear()} Все права защищены
      </p>
    </div>
  </footer>
);

export default SiteFooter;
