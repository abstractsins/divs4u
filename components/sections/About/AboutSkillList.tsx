import type { AppStrings, TextSegment } from "@/constants";
import styles from "./AboutBio.module.css";

type Props = {
  skillList: AppStrings["about"]["bio"]["skillList"];
  renderValueSegments: (values: TextSegment[][]) => React.ReactNode;
};

export default function AboutSkillList({ skillList, renderValueSegments }: Props) {
  return (
    <ul className={styles.list}>
      {skillList.map((skillSet) => (
        <li key={skillSet.label}>
          {skillSet.emoji} <b>{skillSet.label}:</b>{" "}
          {renderValueSegments(skillSet.values)}
        </li>
      ))}
    </ul>
  );
}
