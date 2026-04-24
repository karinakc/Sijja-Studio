import serviceMakeup from "@/assets/service-makeup.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceTraining from "@/assets/service-training.jpg";
import serviceNails from "@/assets/service-nails.jpg";

const services = [
  {
    img: serviceBridal,
    title: "Bridal Couture",
    text: "Heritage-inspired bridal looks tailored to your features, your story, and the light of your day.",
  },
  {
    img: serviceMakeup,
    title: "Editorial Makeup",
    text: "Soft glam, smokey, and high-fashion artistry crafted for shoots, events and red-carpet moments.",
  },
  {
    img: serviceTraining,
    title: "Professional Academy",
    text: "Industry-aligned curriculum led by working artists. Small cohorts. Master-level technique.",
  },
  {
    img: serviceNails,
    title: "Nails &amp; Finishing",
    text: "Considered manicures, pedicures and refined nail art — the quiet final detail.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-28 lg:py-40 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-20 reveal">
          <p className="eyebrow mb-5">— Our Atelier</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ink text-balance">
            A practice rooted in
            <em className="italic font-light text-primary"> precision </em>
            and patience.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`reveal-scale reveal-delay-${i + 1} group`}
            >
              <div className={`img-zoom aspect-[4/5] mb-6 bg-muted reveal reveal-delay-${i + 1}`}>
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-baseline gap-3 mb-3">
                <span className="eyebrow text-primary text-[10px]">
                  0{i + 1}
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>
              <h3
                className="font-serif text-2xl text-ink mb-3"
                dangerouslySetInnerHTML={{ __html: s.title }}
              />
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
