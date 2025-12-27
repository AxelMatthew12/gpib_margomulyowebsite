import { useEffect, useRef } from "react";

export default function useRevealOnScroll(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      threshold = 0.2,
      root = null,
      rootMargin = "0px 0px -10% 0px",
      repeat = true,
    } = options;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("reveal-show");
        } else if (repeat) {
          // reset supaya bisa animasi lagi saat masuk viewport
          el.classList.remove("reveal-show");
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
