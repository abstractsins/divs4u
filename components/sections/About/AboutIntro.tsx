import {
  graphicDimensions,
  HighlightCategory,
  type TextSegment,
} from "@/constants";

import { about } from "@/app/content/strings";
import AboutLede from "./AboutLede";
import AboutSkillList from "./AboutSkillList";
import AboutTechLogoGrid from "./AboutTechLogoGrid";

import { getTechLogos } from "./TechLogos";

import styles from "./AboutBio.module.css";

export default function AboutIntro() {
  const { bio } = about;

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
    <div id="about-text-container" className={styles.aboutTextContainer}>
      <div className={`about-fade-animation`}>
        <h3 id="about-bio-title" className="sr-only">
          About Daniel
        </h3>

        <AboutLede
          lede={bio.lede}
          main={bio.main}
          renderSegments={renderSegments}
        />

        <div className={styles.bioBottom}>
          <AboutSkillList
            skillList={bio.skillList}
            renderValueSegments={renderValueSegments}
          />
          <AboutTechLogoGrid techLogos={techLogos} />
        </div>
      </div>
    </div>
  );
}
