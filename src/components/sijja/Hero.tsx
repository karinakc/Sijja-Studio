import heroModel from "@/assets/hero-model.jpg";
import { useEffect, useRef } from "react";

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const scrollY = window.scrollY || 0;
      el.style.setProperty("--hero-y", `${Math.min(scrollY * 0.18, 160)}px`);
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-ink text-ivory"
    >
      {/* Background image */}
      <div className="absolute inset-0 will-change-transform" style={{ transform: "translate3d(0, var(--hero-y, 0px), 0)" }}>
        <img
          src={heroModel}
          alt="Editorial portrait of a model with elegant soft glam makeup"
          className="w-full h-full object-cover object-center md:object-[70%_center] animate-slow-zoom"
          width={1280}
          height={1600}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
      </div>

      {/* Content */}
      <div className="relative container min-h-screen flex flex-col justify-center pt-32 pb-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-ivory/60 mb-8 animate-fade-in">
            <span className="inline-block w-10 h-px gold-line align-middle mr-3" />
            Bhaktapur · Est. Sijja
          </p>

          <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[5.25rem] leading-[1.02] text-ivory text-balance animate-fade-up">
            Where artistry
            <br />
            meets <em className="italic font-light text-primary-glow">elegance.</em>
          </h1>

          <p
            className="mt-8 text-base sm:text-lg text-ivory/75 max-w-lg leading-relaxed font-light animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            Sijja Makeup Studio &amp; Training Center is a sanctuary for those who
            see beauty as craft. From bridal couture to professional academia
            quietly perfected, in the heart of Bhaktapur.
          </p>

          <div
            className="mt-12 flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: "380ms" }}
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground text-xs uppercase tracking-[0.25em] font-medium hover:bg-primary-glow transition-colors duration-500"
            >
              Discover Services
              <span className="ml-3 transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#courses"
              className="group inline-flex items-center justify-center px-8 py-4 border border-ivory/30 text-ivory text-xs uppercase tracking-[0.25em] font-medium hover:border-ivory/80 hover:bg-ivory/5 transition-all duration-500"
            >
              Browse Courses
            </a>
          </div>
        </div>

        {/* Side caption */}
        <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6">
          <div className="w-px h-24 bg-ivory/30" />
          <span className="eyebrow text-ivory/50 [writing-mode:vertical-rl] rotate-180">
            Bridal · Editorial · Academy
          </span>
          <div className="w-px h-24 bg-ivory/30" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-float-soft">
          <span className="eyebrow text-ivory/50 text-[10px]">Scroll</span>
          <div className="w-px h-10 bg-ivory/40" />
        </div>
      </div>
    </section>
  );
};
