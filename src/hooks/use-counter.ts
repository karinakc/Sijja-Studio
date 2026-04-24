import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 to the target value when the element enters the viewport.
 * Returns the current animated value and a ref to attach to the element.
 */
export function useCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted.current) {
            hasStarted.current = true;
            const startTime = Date.now();

            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              setCount(Math.floor(target * progress));

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };

            animate();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      io.observe(ref.current);
    }

    return () => io.disconnect();
  }, [target, duration]);

  return { count, ref };
}
