/** Animate native details without losing keyboard activation or the no-JS fallback. */
export function enhanceAccordions(root: ParentNode) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const controllers = new Map<
    HTMLDetailsElement,
    { setOpen: (open: boolean, animate?: boolean) => void }
  >();

  root
    .querySelectorAll<HTMLDetailsElement>("details[data-faq-answer]")
    .forEach((details) => {
      const summary = details.querySelector("summary");
      if (!summary) return;
      let expanded = details.open;
      let animation: Animation | undefined;
      details.dataset.expanded = String(expanded);

      function settle() {
        animation?.cancel();
        animation = undefined;
        details.open = expanded;
        details.style.removeProperty("overflow");
      }

      function setOpen(open: boolean, animate = true) {
        // Read the in-flight height before cancelling, so rapid clicks reverse smoothly.
        const start = details.getBoundingClientRect().height;
        animation?.cancel();
        animation = undefined;
        expanded = open;
        details.dataset.expanded = String(open);
        if (
          !animate ||
          reducedMotion.matches ||
          typeof details.animate !== "function"
        ) {
          settle();
          return;
        }
        // Keep the native content displayed until the closing animation finishes.
        details.open = true;
        const border = details.offsetHeight - details.clientHeight;
        const end = open
          ? details.getBoundingClientRect().height
          : summary!.getBoundingClientRect().height + border;
        details.style.overflow = "hidden";
        animation = details.animate(
          [{ height: `${start}px` }, { height: `${end}px` }],
          { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        animation.onfinish = settle;
      }

      summary.addEventListener("click", (event) => {
        event.preventDefault();
        setOpen(!expanded);
      });
      // Native activation includes Enter and Space; keep focus on the summary.
      controllers.set(details, { setOpen });
      reducedMotion.addEventListener("change", () => {
        if (reducedMotion.matches) settle();
      });
      window.addEventListener("resize", settle);
    });
  return controllers;
}
