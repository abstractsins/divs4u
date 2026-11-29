// BootName.tsx
"use client";

import styles from "./BootName.module.css";

import { animationControls } from "@/constants";

const NAME = "> Daniel Berlin";
const MOBILE_LINE_ONE = ">\u00A0Daniel";
const MOBILE_LINE_TWO = "Berlin";

export default function BootName({ isPowerOn }: { isPowerOn: boolean }) {
  const {
    title: { LETTER_DELAY, BOOT_PHASE_MS, FUDGE_VAR },
  } = animationControls.hero;
  const totalMs = (NAME.length - 1) * LETTER_DELAY + BOOT_PHASE_MS + FUDGE_VAR;

  const renderChars = (text: string, startIndex = 0) =>
    text.split("").map((ch, i) => (
      <span
        key={`${startIndex}-${i}-${ch}`}
        className={styles.bootLetter}
        style={{ ["--d" as string]: `${(startIndex + i) * LETTER_DELAY}ms` }}
      >
        {ch}
      </span>
    ));

  return (
    <div
      className={`${styles.bootWrap} ${!isPowerOn ? styles.off : ""}`}
      style={{ ["--cursor-delay" as string]: `${totalMs}ms` }}
    >
      <h1 className={`font-title ${styles.bootLine}`}>
        <span className={styles.nameFirstLine}>
          {renderChars(MOBILE_LINE_ONE, 0)}
        </span>
        <span className={styles.nameSeparator} aria-hidden="true">
          {" "}
        </span>
        <span className={styles.nameSecondLine}>
          {renderChars(MOBILE_LINE_TWO, MOBILE_LINE_ONE.length + 1)}
          {/* keep cursor mounted so it can animate out on power-off */}
          <span className={styles.bootCursor} aria-hidden="true">
            _
          </span>
        </span>
      </h1>
    </div>
  );
}
