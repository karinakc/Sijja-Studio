import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 420);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll to top"
      className={`group fixed bottom-6 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/75 bg-primary text-primary-foreground shadow-[0_24px_35px_-20px_hsl(var(--foreground)/0.85)] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.03] hover:bg-primary/90 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-6 scale-90 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full border border-primary/60 transition-opacity duration-500 ${
          isVisible ? "animate-ping opacity-40" : "opacity-0"
        }`}
      />
      <ArrowUp className="relative h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
};
