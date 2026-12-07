"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "./MainContent.module.css";
import Navigation from "./Nav";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./Footer";
import { mainContentSectionBlueprint, Sections } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export default function MainContent() {
  const sectionComponents: Record<Sections, ReactNode> = {
    [Sections.Hero]: null,
    [Sections.About]: <About key={Sections.About} />,
    [Sections.Projects]: <Projects key={Sections.Projects} />,
    [Sections.Contact]: <Contact key={Sections.Contact} />,
  };

  // GSAP Animation
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // set initial state (so it’s invisible until triggered)
      gsap.set(".about-fade-animation", {
        opacity: 0,
        y: 24,
        filter: "blur(6px)",
      });

      gsap.to(".about-fade-animation", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: `#${Sections.About}`,
          start: "top 40%",
          end: "+=500px",
          toggleActions: "play none resume reverse",
          // markers: true,
        },
      });
    });

    // refresh in case images/layout shift after load
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.mainContent}>
      <Navigation />
      {mainContentSectionBlueprint.map((section) => {
        console.log(section);
        return sectionComponents[section.id];
      })}
      <Footer />
    </div>
  );
}
