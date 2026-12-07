"use client";

import { useEffect, useState, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "../MainContent.module.css";
import TypeBox from "./About/TypeBox";

import { about } from "@/app/content/strings";

import AboutBio from "./About/AboutBio";
import { Sections } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const [typeOn, setTypeOn] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!boxRef.current) return;
    const st = ScrollTrigger.create({
      trigger: boxRef.current,
      start: "top bottom",
      once: true,
      onEnter: () => setTypeOn(true),
    });
    return () => st.kill();
  }, []);

  return (
    <section id={Sections.About} className={styles.aboutContainer}>
      <h2 id="about-bio-title" className="sr-only">
        About Daniel
      </h2>
      <div className={styles.aboutBody}>
        <div className={styles.bioLeft}>
          <div
            id="bio-pic"
            className={`about-fade-animation ${styles.bioPic}`}
          ></div>

          <div ref={boxRef}>
            <TypeBox active={typeOn} data={about.typeBoxSkills} />
          </div>
        </div>
        <div className={styles.bioRight}>
          <AboutBio />
        </div>
      </div>
    </section>
  );
}
