import Image from "next/image";
import styles from "./ProjectMajorCard.module.css";

import recipePic from "@/public/images/recipe-thumbnail.webp";

import { Pacifico } from "next/font/google";

import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { PiChefHatLight } from "react-icons/pi";

import { RiNextjsFill, RiVercelFill } from "react-icons/ri";

import { SiGithub, SiPrisma, SiRailway } from "react-icons/si";

import Link from "next/link";

const pacifico = Pacifico({
  variable: "--font-pacifico",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

interface Props {
  id: string;
  className: string;
}

export default function ProjectRecipes({ id, className }: Props) {
  return (
    <div
      id={id}
      className={`${pacifico.variable} ${styles.projectCardWrapper} ${className}`}
    >
      <div className={styles.leftHalf}>
        <Image alt="screenshot of game" src={recipePic} />
      </div>

      <div className={styles.rightHalf}>
        <div className={styles.middle}>
          <div className={styles.titles}>
            <h3 className={styles.recipeTitle}>Recipe Box</h3>
            <p>Serverless Next.js Dashboard</p>
          </div>

          <div className={styles.logos}>
            <span>
              <RiNextjsFill title="Next.js" />
              <BiLogoTypescript title="TypeScript" />
              <RiVercelFill title="Vercel" />
              <BiLogoPostgresql title="PostgreSQL" />
              <SiRailway title="Railway" />
              <SiPrisma title="Prisma" />
            </span>
          </div>
        </div>

        <div className={styles.links}>
          <span className={styles.status}>Current Project</span>
          <span>
            <Link
              href="https://recipes-omega-eight.vercel.app/login"
              target="_new"
            >
              <PiChefHatLight /> Preview Build
            </Link>
          </span>
          <span>
            <Link href="https://github.com/abstractsins/recipes" target="_new">
              <SiGithub /> Repo
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
