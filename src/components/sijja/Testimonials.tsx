import { Star } from "lucide-react";

const reviews = [
  {
    name: "Aastha Shrestha",
    role: "Bride · 2025",
    quote:
      "Sijja made me feel completely myself on the most important day of my life. Her work is delicate, her presence calming. I cannot recommend her enough.",
  },
  {
    name: "Pratima Maharjan",
    role: "Diploma Graduate",
    quote:
      "The training is unlike anywhere else in Bhaktapur. Small classes, honest feedback, and an instructor who genuinely cares about your growth as an artist.",
  },
  {
    name: "Riya Tamang",
    role: "Editorial Client",
    quote:
      "From the consultation to the final touch, every detail was considered. The studio feels like a true atelier — calm, refined, beautifully run.",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-28 lg:py-40 bg-secondary/40">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-20 reveal">
          <p className="eyebrow mb-5">— In Their Words</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ink text-balance">
            Trusted by brides,
            <em className="italic font-light text-primary"> taught with care.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className={`${
                i % 2 === 0 ? "slide-left slide-left-delay-2" : "slide-right slide-right-delay-2"
              } group relative overflow-hidden bg-card p-8 lg:p-10 shadow-soft reveal reveal-delay-${i + 1} transition-transform duration-500 hover:-translate-y-1`}
            >
              <span
                className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-primary/85 via-gold/75 to-accent/75 transition-transform duration-700 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="font-serif text-5xl text-primary leading-none">"</div>
                <div className="flex items-center gap-1.5" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </div>
              <blockquote className="font-serif text-xl lg:text-[1.4rem] text-ink leading-snug italic mb-8 text-balance">
                {r.quote}
              </blockquote>
              <figcaption className="pt-6">
                <div className="text-sm font-medium text-ink">{r.name}</div>
                <div className="eyebrow text-[10px] mt-1">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
