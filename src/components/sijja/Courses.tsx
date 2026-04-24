const courses = [
  {
    code: "01",
    name: "Diploma in Professional Makeup",
    duration: "6 Months",
    desc: "A comprehensive foundation through advanced editorial colour theory, skin science, bridal architecture, photographic finishing.",
  },
  {
    code: "02",
    name: "Bridal Mastery",
    duration: "3 Months",
    desc: "Heritage Newari, Hindu and modern fusion bridal techniques. Drape, jewellery, and the art of the all-day finish.",
  },
  {
    code: "03",
    name: "Self-Grooming Workshop",
    duration: "2 Weeks",
    desc: "For the discerning individual. Skincare ritual, everyday makeup, and personal styling taught with elegance.",
  },
  {
    code: "04",
    name: "Hair & Styling Certificate",
    duration: "4 Months",
    desc: "Cutting, colour, blow-dries, and bridal hair architecture. Industry-aligned, faculty-led.",
  },
  {
    code: "05",
    name: "Nail Artistry",
    duration: "6 Weeks",
    desc: "Manicure, pedicure, gel, acrylic and minimalist art - the considered final detail.",
  },
  {
    code: "06",
    name: "International Master Class",
    duration: "Quarterly",
    desc: "Guest sessions with visiting artists. Limited seats, by application.",
  },
];

export const Courses = () => {
  return (
    <section id="courses" className="py-28 lg:py-40 bg-ink text-ivory relative overflow-hidden">
      {/* subtle gold orb */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-accent/15 blur-3xl pointer-events-none" />

      <div className="container relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20 reveal">
          <div className="max-w-2xl">
            <p className="eyebrow text-ivory/50 mb-5">— The Academy</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
              Curated programmes,
              <em className="italic font-light text-primary-glow"> taught by working artists.</em>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] font-medium text-ivory/80 hover:text-primary-glow transition-colors group"
          >
            <span className="w-10 h-px gold-line group-hover:w-16 transition-all duration-500" />
            Request the prospectus
          </a>
        </div>

        <div className="border-t border-ivory/15">
          {courses.map((c, i) => {
            const isEven = i % 2 === 0;
            const delayClass = isEven ? `slide-left-delay-${i + 2}` : `slide-right-delay-${i + 2}`;
            const slideClass = isEven ? 'slide-left' : 'slide-right';
            return (
            <a
              key={c.code}
              href="#contact"
              className={`${slideClass} ${delayClass} group grid grid-cols-12 gap-4 md:gap-8 items-center py-8 md:py-10 border-b border-ivory/15 hover:bg-ivory/[0.03] transition-colors duration-500 px-2`}
            >
              <span className="col-span-2 md:col-span-1 eyebrow text-primary-glow text-[10px]">
                {c.code}
              </span>
              <h3 className="col-span-10 md:col-span-4 font-serif text-2xl md:text-3xl text-ivory group-hover:text-primary-glow transition-colors duration-500">
                {c.name}
              </h3>
              <p className="col-span-12 md:col-span-5 text-sm text-ivory/65 leading-relaxed font-light">
                {c.desc}
              </p>
              <div className="col-span-12 md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-ivory/60">
                  {c.duration}
                </span>
                <span className="text-primary-glow transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
