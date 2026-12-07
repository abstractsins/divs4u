import styles from "./SplashSubTitles.module.css";

import { useEffect, useState } from "react";

interface Props {
  onActivate: () => void;
}

export default function InstructionTitle({ onActivate }: Props) {
  const [isReady, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }

    const timer = setTimeout(() => setReady(true), 9000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.instructionWrapper}>
      {isReady && (
        <>
          {/* DESKTOP */}
          <span
            className={`${styles.sub} ${styles.command} ${styles.commandDesktop}`}
          >
            Scroll To Continue
          </span>

          {/* MOBILE */}
          <button
            type="button"
            className={`${styles.sub} ${styles.command} ${styles.commandMobile} ${styles.commandTrigger}`}
            aria-label="Scroll down"
            onClick={onActivate}
          >
            ↓
          </button>
        </>
      )}
    </div>
  );
}
