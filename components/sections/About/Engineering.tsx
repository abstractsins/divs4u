import {
  LuBlocks,
  LuScale,
  LuBrainCircuit,
  LuShieldCheck,
  LuUsers,
  LuChartNoAxesCombined,
} from "react-icons/lu";

import Panel from "./EngineeringPanel";
import { EngineeringKey, ImpactKey } from "@/constants";
import { engineering } from "@/app/content/strings";
import { IconType } from "react-icons";

import styles from "./AboutBio.module.css";

const panelIcons: Record<EngineeringKey, IconType> = {
  [EngineeringKey.Build]: LuBlocks,
  [EngineeringKey.Complexity]: LuScale,
  [EngineeringKey.AiForce]: LuBrainCircuit,
  [EngineeringKey.Design]: LuShieldCheck,
  [EngineeringKey.Humans]: LuUsers,
  [EngineeringKey.Impact]: LuChartNoAxesCombined,
} as const;

export default function Engineering() {
  return (
    <>
      <h4 className={styles.aboutSubSectionTitle}>
        {engineering.sectionLabel}
      </h4>
      <div
        id="engineering-text-container"
        className={styles.engineeringTextContainer}
      >
        {engineering.panels.map((panel) => {
          const Glyph = panelIcons[panel.key];

          return (
            <Panel
              key={panel.key}
              glyph={<Glyph size={20} aria-hidden="true" focusable={false} />}
              title={panel.title}
              bodyText={panel.bodyText}
            />
          );
        })}
      </div>
    </>
  );
}
