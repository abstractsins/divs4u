import type { IconType } from "react-icons";

import styles from "./AboutBio.module.css";
import { HighlightCategory } from "@/constants";

type BaseProps = {
  title: string;
  bodyText: string;
  theme: HighlightCategory;
};

type Props =
  | (BaseProps & {
      glyph: IconType;
      value?: never;
    })
  | (BaseProps & {
      value: string;
      glyph?: never;
    });

export default function Panel({ glyph, value, theme, title, bodyText }: Props) {
  const Glyph = glyph;

  return (
    <div className={styles.impactPanel}>
      <div className={`${styles.impactPanelLeading} ${styles[theme]}`}>
        {Glyph ? (
          <Glyph size="1em" aria-hidden="true" focusable={false} />
        ) : (
          value
        )}
      </div>
      <div className={styles.impactPanelTitle}>{title}</div>
      <div className={styles.impactPanelText}>{bodyText}</div>
    </div>
  );
}
