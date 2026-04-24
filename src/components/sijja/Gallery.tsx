import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/about-studio.jpg";
import g4 from "@/assets/service-nails.jpg";
import gMakeup from "@/assets/service-makeup.jpg";
import gBridal from "@/assets/service-bridal.jpg";

const items = [
  { src: g3, label: "Bridal · 2025", span: "row-span-2" },
  { src: g1, label: "Editorial", span: "" },
  { src: gMakeup, label: "Eye Artistry", span: "" },
  { src: g4, label: "Glam · Studio", span: "row-span-2" },
  { src: g2, label: "Smokey · Bold", span: "" },
  { src: gBridal, label: "Couture · Newari", span: "" },
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-28 lg:py-40 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6 reveal">
          <div>
            <p className="eyebrow mb-5">— Portfolio</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ink text-balance max-w-xl">
              Selected works from
              <em className="italic font-light text-primary"> the studio.</em>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs font-light leading-relaxed">
            A small edit of recent bridal, editorial and student work quietly
            curated, frequently refreshed.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 grid-flow-row-dense auto-rows-[260px] md:auto-rows-[340px] gap-3 md:gap-5">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`img-zoom relative group bg-muted overflow-hidden reveal-scale reveal-delay-${(i % 4) + 1} ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <figcaption className="absolute bottom-5 left-5 text-ivory eyebrow text-[10px] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-700">
                {it.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
