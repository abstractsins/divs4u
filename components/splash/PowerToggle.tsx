"use client";

import styles from "./PowerToggle.module.css";

interface Props {
  handleToggle: () => void;
  checked: boolean;
}

export default function PowerToggle({ checked, handleToggle }: Props) {
  return (
    <div className={styles.switchContainer}>
      <label className={styles.switch}>
        <input
          type="checkbox"
          role="switch"
          aria-label="Power"
          checked={checked}
          onChange={handleToggle}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleToggle();
            }
          }}
        />
        <div className={styles.button} aria-hidden="true">
          <div className={styles.light}></div>
          <div className={styles.dots}></div>
          <div className={styles.characters}></div>
          <div className={styles.shine}></div>
          <div className={styles.shadow}></div>
        </div>
      </label>
    </div>
  );
}
