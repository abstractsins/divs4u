import Image from "next/image";
import styles from "./ProjectMajorCard.module.css";

import gainsPic from "@/public/images/gains-thumbnail.webp";

import { Tourney } from "next/font/google";

//* ICONS
import { GiWeightLiftingUp } from "react-icons/gi";
import { FaNodeJs } from "react-icons/fa";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";

import { RiNextjsFill, RiVercelFill } from "react-icons/ri";

import { SiGithub, SiExpress, SiRailway } from "react-icons/si";

import Link from "next/link";

const gains = Tourney({
  variable: "--font-gains",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

interface Props {
  id: string;
  className: string;
}

export default function ProjectGainsDB({ id, className }: Props) {
  return (
    <div
      id={id}
      className={`${gains.variable} ${styles.projectCardWrapper} ${className}`}
    >
      <div className={styles.leftHalf}>
        <Image alt="picture of weights" src={gainsPic} />
      </div>

      <div className={styles.rightHalf}>
        <div className={styles.middle}>
          <div className={styles.titles}>
            <h3 className={styles.gainsTitle}>GainsDB.com</h3>
            <p>A Next.js Gym Tracking App</p>
          </div>

          <div className={styles.logos}>
            <span>
              <RiNextjsFill title="Next.js" />
              <BiLogoTypescript title="TypeScript" />
              <FaNodeJs title="Node.js" />
              <SiExpress title="Express.js" />
              <RiVercelFill title="Vercel" />
              <BiLogoPostgresql title="PostgreSQL" />
              <SiRailway title="Railway" />
            </span>
          </div>
        </div>
        <div className={styles.links}>
          <span className={styles.status}>Live App</span>
          <span>
            <Link href="https://www.gainsdb.com" target="_new">
              <GiWeightLiftingUp /> Live Link
            </Link>
          </span>
          <span>
            <Link href="https://github.com/abstractsins/GainsDB" target="_new">
              <SiGithub /> Repo
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
