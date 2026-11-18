import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  scale?: boolean;
}

// Keep server-rendered content visible before hydration and without JavaScript.
export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 24,
  duration = 0.6,
  scale = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (preference.matches) return;
        const x =
          direction === "left"
            ? distance
            : direction === "right"
              ? -distance
              : 0;
        const y =
          direction === "up" ? distance : direction === "down" ? -distance : 0;
        animation = element.animate(
          [
            {
              opacity: 0,
              transform: `translate(${x}px, ${y}px) scale(${scale ? 0.97 : 1})`,
            },
            { opacity: 1, transform: "translate(0, 0) scale(1)" },
          ],
          {
            duration: duration * 1000,
            delay: delay * 1000,
            easing: "ease-out",
            fill: "backwards",
          },
        );
      },
      { threshold: 0.08 },
    );
    const cancel = () => {
      if (preference.matches) animation?.cancel();
    };
    preference.addEventListener("change", cancel);
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
      preference.removeEventListener("change", cancel);
    };
  }, [delay, direction, distance, duration, scale]);
  return <div ref={ref}>{children}</div>;
}
