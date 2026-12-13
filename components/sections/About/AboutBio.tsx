"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "./AboutBio.module.css";
import AboutIntro from "./AboutIntro";
import Engineering from "./Engineering";
import Impact from "./Impact";

gsap.registerPlugin(ScrollTrigger);

export default function AboutBio() {
  const bioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bio = bioRef.current;
    if (!bio) return;

    const media = gsap.matchMedia();
    const scrollers = [document.documentElement, document.body];
    const scrollBehaviors = scrollers.map(
      (scroller) => scroller.style.scrollBehavior,
    );
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const subjects = bio.querySelectorAll<HTMLElement>(
        "#about-text-container, #engineering-text-container, #impact-text-container",
      );

      const trigger = ScrollTrigger.create({
        trigger: bio,
        start: "top bottom",
        end: "bottom top",
        snap: {
          delay: 0.3,
          duration: 0.65,
          ease: "power2.out",
          inertia: false,
          directional: false,
          snapTo: (progress: number) => {
            const range = trigger.end - trigger.start;
            const scroll = trigger.start + progress * range;
            let target = scroll;
            let nearestDistance = window.innerHeight * 0.18;

            for (const subject of subjects) {
              const rect = subject.getBoundingClientRect();
              const heading = subject.previousElementSibling;
              const top = heading?.matches("h3, h4")
                ? heading.getBoundingClientRect().top
                : rect.top;
              const center =
                window.scrollY +
                (top + rect.bottom) / 2 -
                window.innerHeight / 2;
              const distance = Math.abs(center - scroll);

              if (distance > 1 && distance < nearestDistance) {
                target = center;
                nearestDistance = distance;
              }
            }

            return (target - trigger.start) / range;
          },
        },
      });

      return () => {
        trigger.kill();
        scrollers.forEach((scroller, index) => {
          scroller.style.scrollBehavior = scrollBehaviors[index];
        });
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={bioRef} className={styles.bioRightWrapper}>
      <AboutIntro />

      <Engineering />

      <Impact />
    </div>
  );
}
