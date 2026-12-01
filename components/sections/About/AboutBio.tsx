import {
  strings,
  graphicDimensions,
  HighlightCategory,
  type TextSegment,
} from "@/constants";

//* STYLES
import styles from "./AboutBio.module.css";
import { getTechLogos } from "./TechLogos";
import Engineering from "./Engineering";

export default function AboutBio() {
  const { bio } = strings.about;

  const iconSize = graphicDimensions.icons.devTech.square;
  const techLogos = getTechLogos(iconSize);
  const renderSegments = (segments: TextSegment[]) =>
    segments.map((segment, index) => (
      <span
        key={`${segment.text}-${index}`}
        className={
          segment.category === HighlightCategory.Tech
            ? styles.bioHighlightGreen
            : segment.category === HighlightCategory.Emphasis
              ? styles.bioHighlightPink
              : undefined
        }
      >
        {segment.text}
      </span>
    ));

  const renderValueSegments = (values: TextSegment[][]) =>
    values.map((valueSegments, index) => (
      <span key={index}>
        {renderSegments(valueSegments)}
        {index < values.length - 1 ? ", " : ""}
      </span>
    ));

  return (
    <div className={styles.bioRightWrapper}>
      <div id="about-text-container" className={styles.aboutTextContainer}>
        <div className={`about-fade-animation`}>
          <h3 id="about-bio-title" className="sr-only">
            About Daniel
          </h3>

          <p className={styles.lede}>
            <strong>{renderSegments(bio.lede.title)}</strong>
            <br />
            {renderSegments(bio.lede.subTitle)}
          </p>

          <div className={styles.bioTextWrapper}>
            <p className={styles.bioText}>{renderSegments(bio.main.p1)}</p>
            <p className={styles.bioText}>{renderSegments(bio.main.p2)}</p>
          </div>

          <div className={styles.bioBottom}>
            <ul className={styles.list}>
              {bio.skillList.map((skillSet) => (
                <li key={skillSet.label}>
                  {skillSet.emoji} <b>{skillSet.label}:</b>{" "}
                  {renderValueSegments(skillSet.values)}
                </li>
              ))}
            </ul>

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
          </div>
        </div>
      </div>

      <Engineering />
    </div>
  );
}
