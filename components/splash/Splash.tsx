"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import BootName from "./BootName";
import SplashSubTitles from "./SplashSubTitles";
import PowerToggle from "./PowerToggle";
import styles from "./Splash.module.css";
import InstructionTitle from "./InstructionTitle";

import {
  animationControls,
  getFirstMainContentSectionId,
  Sections,
} from "@/constants";
import { navigateToSection } from "@/utils/sectionNavigation";
// import { useRouter } from 'next/router';

export default function Splash() {
  // const app = useRouter();
  const [isPowerOn, setPower] = useState(false);
  const [isToggled, setToggle] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);

  const autoToggleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const powerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toggleTargetRef = useRef(false);

  const setSwitch = useCallback((on: boolean) => {
    toggleTargetRef.current = on;
    setToggle(on);
    if (powerTimerRef.current !== null) clearTimeout(powerTimerRef.current);
    powerTimerRef.current = setTimeout(() => {
      setPower(on);
      if (on) setHasBooted(true);
      powerTimerRef.current = null;
    }, 500);
  }, []);

  const handleToggle = () => {
    if (autoToggleTimerRef.current !== null) {
      clearTimeout(autoToggleTimerRef.current);
      autoToggleTimerRef.current = null;
    }
    setSwitch(!toggleTargetRef.current);
  };

  const continueToFirstSection = useCallback(() => {
    const firstSectionId = getFirstMainContentSectionId();
    if (!firstSectionId) return;

    navigateToSection(firstSectionId);
  }, []);

  useEffect(() => {
    autoToggleTimerRef.current = setTimeout(() => {
      autoToggleTimerRef.current = null;
      setSwitch(true);
    }, animationControls.hero.powerSwitch.TIMEOUT_MS);

    return () => {
      if (autoToggleTimerRef.current !== null)
        clearTimeout(autoToggleTimerRef.current);
      if (powerTimerRef.current !== null) clearTimeout(powerTimerRef.current);
    };
  }, [setSwitch]);
  // Fade scanlines with scroll, and also fade to 0 when power is off
  useEffect(() => {
    const update = () => {
      const vh = Math.max(1, window.innerHeight);
      const y = window.scrollY || 0;
      const progress = Math.max(0, Math.min(1, 1 - y / vh));
      const alpha = 0.25 * progress * (isPowerOn ? 1 : 0);
      document.documentElement.style.setProperty(
        "--scanlines-alpha",
        alpha.toFixed(3),
      );
      document.documentElement.setAttribute(
        "data-power",
        isPowerOn ? "on" : "off",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isPowerOn]);

  const NAME = "> Daniel Berlin";

  return (
    <>
      <div id={Sections.Hero} className={styles.splashContainer}>
        <div className={styles.toggleName}>
          <PowerToggle handleToggle={handleToggle} checked={isToggled} />
          {(hasBooted || isPowerOn) && <BootName isPowerOn={isPowerOn} />}
        </div>

        {hasBooted && isPowerOn && (
          <>
            <SplashSubTitles isPowerOn={isPowerOn} name={NAME} />
            <div className={styles.instructionContainer}>
              <InstructionTitle onActivate={continueToFirstSection} />
            </div>
          </>
        )}

        {/* Scanline overlay is scoped to splash only to avoid tinting sticky UI outside hero */}
        <div
          className={`${styles.scanlines} ${isPowerOn && styles.active}`}
          aria-hidden="true"
        />
      </div>
    </>
  );
}
