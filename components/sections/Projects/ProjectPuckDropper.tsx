import Image from "next/image";
import styles from "./ProjectMajorCard.module.css";

import puckPic from "@/public/images/puck-thumbnail.webp";

import { Rubik_Glitch } from "next/font/google";
import { SiGithub, SiSfml, SiCplusplus } from "react-icons/si";
import { MdOutlineOndemandVideo } from "react-icons/md";

import Link from "next/link";

const puck = Rubik_Glitch({
  variable: "--font-rubik-glitch",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

interface Props {
  id: string;
  className: string;
}

export default function ProjectPuckDropper({ id, className }: Props) {
  return (
    <div
      id={id}
      className={`${puck.variable} ${styles.projectCardWrapper} ${className}`}
    >
      <div className={styles.leftHalf}>
        <Image alt="screenshot of game" src={puckPic} />
      </div>

      <div className={styles.rightHalf}>
        <div className={styles.middle}>
          <div className={styles.titles}>
            <h3 className={styles.puckTitle}>Puck Dropper</h3>
            <p>2D Physics Game made with C++</p>
          </div>
          <div className={styles.logos}>
            <span>
              <SiSfml title="SFML 3.0" />
              <SiCplusplus title="C++" />
            </span>
          </div>
        </div>
        <div className={styles.links}>
          <span className={styles.status}>Growth Project</span>
          <span>
            <Link
              href="https://www.youtube.com/watch?v=R15gpBx2NWo"
              target="_new"
            >
              <MdOutlineOndemandVideo /> Video Link
            </Link>
          </span>
          <span>
            <Link
              href="https://github.com/abstractsins/PuckDropper"
              target="_new"
            >
              <SiGithub /> Repo
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
