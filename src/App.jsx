import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "./components/Navbar";
import Home, { Marquee } from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Project from "./components/Project";
import Contact from "./components/Contact";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const page = useRef(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".portrait, .hero-copy > *", {
        y: 18, opacity: 0, duration: 0.65, stagger: 0.065, ease: "power2.out", clearProps: "transform,opacity"
      });
      gsap.from(".bio span", {
        opacity: 0.1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ".bio", start: "top 90%", end: "bottom 68%", scrub: true }
      });
    });
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: ".project-heading", pin: true, pinSpacing: false,
        start: "top 20%", endTrigger: ".gallery", end: "bottom 65%"
      });
    });
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(page.current.querySelector(".jobs"));
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, { scope: page });

  return <main id="top" ref={page} className="overflow-x-hidden w-full max-w-full">
    <div className="cover">
      <Navbar />
      <Home />
    </div>
    <Marquee />
    <About />
    <Skills />
    <Experience />
    <Project />
    <Contact />
  </main>;
}
