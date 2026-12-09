import { useEffect, useRef, useState } from "react";

function Reveal({ children, className = "", direction = "up", delay = 0 }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    return reduceMotion || !("IntersectionObserver" in window);
  });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (reduceMotion || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={["tb-reveal", direction !== "up" ? `tb-reveal-${direction}` : "", isVisible ? "is-visible" : "", className].filter(Boolean).join(" ")}
      style={{ "--tb-reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default Reveal;
