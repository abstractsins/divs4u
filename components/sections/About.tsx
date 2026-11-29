"use client";

import { useEffect, useState, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "../MainContent.module.css";
import TypeBox from "./About/TypeBox";

import { strings } from "@/constants";
import { useEnterToNext } from "@/hooks/useEnterToNext";

import AboutBio from "./About/AboutBio";
import { Sections } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useEnterToNext(Sections.About);

  const [typeOn, setTypeOn] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!boxRef.current) return;
    const st = ScrollTrigger.create({
      trigger: boxRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => setTypeOn(true),
    });
    return () => st.kill();
  }, []);

  return (
    <section id={Sections.About} className={styles.aboutContainer}>
      <div className={styles.aboutBody}>
        <div className={styles.bioLeft}>
          <div
            id="bio-pic"
            className={`about-fade-animation ${styles.bioPic}`}
          ></div>

          <div ref={boxRef}>
            <TypeBox active={typeOn} data={strings.about.typeBoxSkills} />
          </div>
        </div>
        <div className={styles.bioRight}>
          <div
            id="about-text-container"
            className={`${styles.aboutTextContainer}`}
          >
            <AboutBio />
          </div>
        </div>
      </div>
    </section>
  );
}
