import styles from "./AboutBio.module.css";
import Panel from "./ImpactPanel";
import { ImpactKey } from "@/constants";
import { impact } from "@/app/content/strings";
import { LuAward, LuMicrochip } from "react-icons/lu";
import type { IconType } from "react-icons";

const panelIcons: Partial<Record<ImpactKey, IconType>> = {
  [ImpactKey.Recognition]: LuAward,
  [ImpactKey.Beyond]: LuMicrochip,
};

export default function Impact() {
  return (
    <>
      <h3 className={styles.aboutSubSectionTitle}>{impact.sectionLabel}</h3>
      <div
        id="impact-text-container"
        className={styles.impactTextContainer}
      >
        {impact.panels.map((panel) => {
          const Glyph = panelIcons[panel.key];

          if (Glyph) {
            return (
              <Panel
                key={panel.key}
                glyph={Glyph}
                theme={panel.theme}
                title={panel.title}
                bodyText={panel.bodyText}
              />
            );
          }

          if (!panel.value) {
            throw new Error(
              `Impact panel "${panel.key}" is missing a required value.`,
            );
          }

          return (
            <Panel
              key={panel.key}
              value={panel.value}
              theme={panel.theme}
              title={panel.title}
              bodyText={panel.bodyText}
            />
          );
        })}
      </div>
    </>
  );
}
