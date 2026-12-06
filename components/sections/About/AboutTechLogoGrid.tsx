import type { TechLogo } from "./TechLogos";
import styles from "./AboutBio.module.css";

type Props = {
  techLogos: TechLogo[];
};

export default function AboutTechLogoGrid({ techLogos }: Props) {
  return (
    <div className={styles.logosContainer}>
      {techLogos.map((tech) => (
        <span
          key={tech.name}
          className={styles.logoItem}
          data-tooltip={tech.name}
          role="img"
          aria-label={tech.name}
          tabIndex={-1}
        >
          <span className={`${styles.logoLayer} ${styles.logoMono}`}>
            {tech.mono}
          </span>
          <span
            className={`${styles.logoLayer} ${styles.logoBrand} ${tech.brandClassName ?? ""}`}
          >
            {tech.brand}
          </span>
        </span>
      ))}
    </div>
  );
}
