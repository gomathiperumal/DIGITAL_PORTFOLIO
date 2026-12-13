import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    let revealObserver;
    let navObserver;
    const revealMotionEnabled = !window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (typeof window.IntersectionObserver !== "function") {
      document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("is-visible");
      });
    } else {
      revealObserver = new window.IntersectionObserver(
        (entries, observer) => {
          if (
            revealMotionEnabled &&
            !document.documentElement.classList.contains("reveal-ready")
          ) {
            document.documentElement.classList.add("reveal-ready");
          }
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      document.querySelectorAll(".reveal").forEach((element) => {
        revealObserver.observe(element);
      });

      navObserver = new window.IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActiveSection(visible.target.id);
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.35] },
      );
      document.querySelectorAll("main section[id]").forEach((section) => {
        navObserver.observe(section);
      });
    }

    const cursorGlow = document.querySelector(".cursor-glow");
    const canTrackPointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)",
    ).matches;
    const updateCursorGlow = (event) => {
      if (!cursorGlow) return;
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    };
    if (canTrackPointer) {
      window.addEventListener("pointermove", updateCursorGlow, {
        passive: true,
      });
    }

    return () => {
      window.removeEventListener("scroll", updateHeader);
      revealObserver?.disconnect();
      navObserver?.disconnect();
      if (revealMotionEnabled) {
        document.documentElement.classList.remove("reveal-ready");
      }
      if (canTrackPointer) {
        window.removeEventListener("pointermove", updateCursorGlow);
      }
    };
  }, []);

  return (
    <>
      <div className="page-noise" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <Navbar isScrolled={isScrolled} activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
