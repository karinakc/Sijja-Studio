import heroModel from "@/assets/hero-model.jpg";
import { useEffect, useRef } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const scrollY = window.scrollY || 0;
      el.style.setProperty("--hero-y", `${Math.min(scrollY * 0.16, 140)}px`);
      el.style.setProperty("--powder-y", `${Math.min(scrollY * 0.24, 190)}px`);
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
      className="relative isolate min-h-screen w-full overflow-hidden bg-ink text-ivory"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,hsl(var(--rose-gold)/0.24),transparent_42%),radial-gradient(circle_at_72%_42%,hsl(var(--primary-glow)/0.28),transparent_44%),linear-gradient(120deg,hsl(var(--ink))_0%,hsl(12_30%_9%)_55%,hsl(340_30%_6%)_100%)]" />

      <div
        aria-hidden
        className="pointer-events-none absolute -right-[16vw] -top-[20vh] h-[72vh] w-[72vh] rounded-full blur-3xl opacity-60"
        style={{
          transform: "translate3d(0, var(--powder-y, 0px), 0)",
          background: "radial-gradient(circle, hsl(var(--primary-glow) / 0.38) 0%, hsl(var(--rose-gold) / 0.12) 45%, transparent 75%)",
        }}
      />

      {/* Image panel */}
      <div className="absolute inset-y-0 right-0 hidden w-[58vw] overflow-hidden lg:block">
        <div
          className="relative h-full w-full will-change-transform"
          style={{
            transform: "translate3d(0, var(--hero-y, 0px), 0)",
            clipPath: "polygon(17% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <img
            src={heroModel}
            alt="Editorial portrait of a model with elegant soft glam makeup"
            className="h-full w-full object-cover object-[62%_center]"
            width={1280}
            height={1600}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/25" />
          <div
            className="absolute inset-0 opacity-55"
            style={{
              background:
                "radial-gradient(circle at 64% 42%, hsl(var(--primary-glow) / 0.62) 0%, transparent 32%), radial-gradient(circle at 72% 64%, hsl(var(--rose-gold) / 0.46) 0%, transparent 36%)",
            }}
          />
        </div>
      </div>

      {/* Mobile background image */}
      <div className="absolute inset-0 lg:hidden">
        <img
          src={heroModel}
          alt="Editorial portrait of a model with elegant soft glam makeup"
          className="h-full w-full object-cover object-[65%_center]"
          width={1280}
          height={1600}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/50" />
      </div>

      {/* Content */}
      <div className="relative container flex min-h-screen flex-col justify-center pt-32 pb-20 md:pb-24 lg:pl-0">
        <div className="max-w-3xl lg:-ml-4 xl:-ml-6">
          <p className="hero-reveal eyebrow mb-8 flex items-center gap-4 text-ivory/65" style={{ animationDelay: "120ms" }}>
            <span className="h-px w-12 bg-gradient-gold" />
            Bhaktapur Atelier · Since 2019
          </p>

          <h1 className="hero-reveal max-w-2xl font-serif text-[2.8rem] leading-[0.98] text-ivory sm:text-6xl lg:text-[5.25rem]" style={{ animationDelay: "260ms" }}>
            Makeup crafted
            <br />
            with quiet
            <br />
            <em className="font-light italic text-champagne">precision.</em>
          </h1>

          <p
            className="hero-reveal mt-8 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            style={{ animationDelay: "420ms" }}
          >
            At Sijja, bridal glamour and professional training share the same
            discipline. Every detail is shaped with editorial sensibility and
            the calm confidence of a working studio.
          </p>

          <div
            className="hero-reveal mt-12 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "580ms" }}
          >
            <a
              href="#services"
              className="hero-sheen group relative inline-flex items-center justify-center gap-3 overflow-hidden border border-primary/40 bg-primary px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 hover:bg-primary-glow hover:shadow-elegant"
            >
              Discover Services
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a
              href="#courses"
              className="group inline-flex items-center justify-center border border-ivory/35 bg-ivory/5 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory transition-all duration-500 hover:-translate-y-0.5 hover:border-ivory/80 hover:bg-ivory/10"
            >
              Browse Courses
            </a>
          </div>


        </div>



        <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 items-center gap-7 lg:flex">
          <span className="eyebrow text-[10px] tracking-[0.45em] text-ivory/45 [writing-mode:vertical-rl] rotate-180">
            SIJJA STUDIO
          </span>
        </div>


      </div>
    </section>
  );
};
