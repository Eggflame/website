import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
}

// Fades content up when it scrolls into view. Server-rendered content stays
// visible before hydration, without JavaScript, and with reduced motion.
export default function ScrollReveal({
  children,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (reducedMotion.matches) return;
        animation = element.animate(
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 600,
            delay: delay * 1000,
            easing: "ease-out",
            fill: "backwards",
          },
        );
      },
      { threshold: 0.08 },
    );
    const cancel = () => {
      if (reducedMotion.matches) animation?.cancel();
    };
    reducedMotion.addEventListener("change", cancel);
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
      reducedMotion.removeEventListener("change", cancel);
    };
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}
