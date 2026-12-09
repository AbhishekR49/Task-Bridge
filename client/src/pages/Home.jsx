import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import FeaturedChallenges from "../components/layout/FeaturedChallenges";
import FinalCTA from "../components/layout/FinalCTA";
import Footer from "../components/layout/Footer";
import Hero from "../components/layout/Hero";
import HowItWorks from "../components/layout/HowItWorks";
import WhoItsFor from "../components/layout/WhoItsFor";

function Home() {
  const homeRef = useRef(null);

  useEffect(() => {
    const root = homeRef.current;
    if (!root) return;

    const revealTargets = root.querySelectorAll(".tb-scroll-reveal");
    const showAll = () => revealTargets.forEach((element) => element.classList.add("is-visible"));

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      typeof window.IntersectionObserver === "undefined"
    ) {
      showAll();
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    revealTargets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;

    const targetId = decodeURIComponent(location.hash.slice(1));
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let secondFrame = 0;

    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [location.hash]);

  return (
    <div ref={homeRef} className="tb-home-root">
      <Hero />
      <FeaturedChallenges />
      <HowItWorks />
      <WhoItsFor />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default Home;
