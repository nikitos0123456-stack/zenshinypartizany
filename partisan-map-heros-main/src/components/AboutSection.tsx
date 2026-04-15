const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-20 bg-cream-dark">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-bronze/30" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest whitespace-nowrap">
            О проекте
          </h2>
          <div className="h-px flex-1 bg-bronze/30" />
        </div>

        <div className="space-y-6 font-body text-foreground/85 leading-relaxed">
          <p className="text-base md:text-lg">
            В годы Великой Отечественной войны{" "}
            <strong className="text-forest font-semibold">Беларусь</strong> стала одним из крупнейших
            центров партизанского движения в Европе. Наравне с мужчинами, тысячи женщин взяли в руки
            оружие, став разведчицами, связными, медсёстрами и бойцами партизанских отрядов.
          </p>

          <p>
            Женщины-партизанки проявляли невероятное мужество: они переправляли раненых через линию
            фронта, передавали разведданные подпольным группам, организовывали диверсии на
            коммуникациях противника и спасали мирное население от карательных операций.
          </p>

          <p>
            Многие из них были удостоены звания{" "}
            <span className="text-bronze font-semibold">Героя Советского Союза</span> — высшей
            награды за отвагу. Среди них —{" "}
            <em>Вера Хоружая, Зинаида Портнова, Елена Мазаник</em> и многие другие, чьи имена
            навсегда вписаны в историю.
          </p>

          <p>
            Этот проект создан для сохранения памяти о подвиге женщин-партизанок. Интерактивная карта
            позволяет узнать о памятниках, установленных в их честь по всей Беларуси, и совершить
            виртуальное путешествие по местам памяти.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-10">
          {[
            { number: "50 000+", label: "женщин в партизанском движении" },
            { number: "17", label: "Героев Советского Союза среди партизанок" },
            { number: "1941–1944", label: "годы оккупации Беларуси" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-lg bg-cream border border-bronze/15"
            >
              <p className="font-heading text-xl md:text-2xl font-bold text-bronze">{stat.number}</p>
              <p className="font-body text-[11px] md:text-xs text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
