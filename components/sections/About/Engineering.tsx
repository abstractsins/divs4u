import {
  LuBlocks,
  LuScale,
  LuBrainCircuit,
  LuShieldCheck,
  LuUsers,
  LuChartNoAxesCombined,
} from "react-icons/lu";

import styles from "./AboutBio.module.css";
import Panel from "./EngineeringPanel";
import { strings, EngineeringKey } from "@/constants";

const panelIcons = {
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
      <div className={styles.engineeringSectionTitle}>How I Engineer</div>
      <div
        id="engineering-text-container"
        className={styles.engineeringTextContainer}
      >
        {strings.engineering.panels.map((panel) => {
          const Icon = panelIcons[panel.key];

          return (
            <Panel
              key={panel.key}
              icon={<Icon size={20} aria-hidden="true" focusable={false} />}
              title={panel.title}
              bodyText={panel.bodyText}
            />
          );
        })}
      </div>
    </>
  );
}
