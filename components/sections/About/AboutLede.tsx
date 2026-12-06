import type { AppStrings, TextSegment } from "@/constants";
import styles from "./AboutBio.module.css";

type Props = {
  lede: AppStrings["about"]["bio"]["lede"];
  main: AppStrings["about"]["bio"]["main"];
  renderSegments: (segments: TextSegment[]) => React.ReactNode;
};

export default function AboutLede({ lede, main, renderSegments }: Props) {
  return (
    <>
      <p className={styles.lede}>
        <strong>{renderSegments(lede.title)}</strong>
        <br />
        {renderSegments(lede.subTitle)}
      </p>

      <div className={styles.bioTextWrapper}>
        <p className={styles.bioText}>{renderSegments(main.p1)}</p>
        <p className={styles.bioText}>{renderSegments(main.p2)}</p>
      </div>
    </>
  );
}
