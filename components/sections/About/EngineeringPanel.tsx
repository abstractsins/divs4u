import { ReactElement } from "react";

import styles from "./AboutBio.module.css";

interface Props {
  glyph: ReactElement;
  title: string;
  bodyText: string;
}

export default function Panel({ glyph: icon, title, bodyText }: Props) {
  return (
    <div className={styles.engineeringPanel}>
      <div className={styles.engineeringPanelIconContainer}>{icon}</div>
      <div className={styles.engineeringPanelTitle}>{title}</div>
      <div className={styles.engineeringPanelText}>{bodyText}</div>
    </div>
  );
}
