import { useEffect, useRef, type ReactNode } from "react";

// Fades content up when it scrolls into view. Server-rendered content stays
// visible before hydration, without JavaScript, and with reduced motion.
// Only content that's off screen when this hydrates is hidden and revealed:
// hiding content that's already been seen would show it twice. For a page's
// intro, use the CSS `hero-enter` class instead.
export default function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    let animation: Animation | undefined;
    let firstCheck = true;
    const show = () => element.style.removeProperty("opacity");
    const observer = new IntersectionObserver(([entry]) => {
      const onScreen = entry.isIntersecting;
      if (firstCheck) {
        firstCheck = false;
        if (onScreen) return observer.disconnect();
        element.style.opacity = "0";
        return;
      }
      if (!onScreen) return;
      observer.disconnect();
      show();
      if (reducedMotion.matches) return; // switched on after the page loaded
      animation = element.animate(
        [
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 600, easing: "ease-out" },
      );
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
      show();
    };
  }, []);
  return <div ref={ref}>{children}</div>;
}
