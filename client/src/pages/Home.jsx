import { useEffect, useRef } from "react";
import FeaturedChallenges from "../components/layout/FeaturedChallenges";
import FinalCTA from "../components/layout/FinalCTA";
import Footer from "../components/layout/Footer";
import Hero from "../components/layout/Hero";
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

  return (
    <div ref={homeRef} className="tb-home-root">
      <Hero />
      <FeaturedChallenges />
      <WhoItsFor />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default Home;
