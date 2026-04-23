import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver that adds `in-view` class
 * the first time the element enters the viewport. Pair with `.reveal`
 * class in App.css for a fade-up entrance animation.
 */
export default function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

