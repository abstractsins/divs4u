import { FaNodeJs, FaReact } from "react-icons/fa";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { RiNextjsFill, RiJavascriptLine, RiVercelFill } from "react-icons/ri";
import { SiExpress, SiHtml5, SiCss3, SiRailway } from "react-icons/si";
import Image from "next/image";
import type { ReactNode } from "react";

import styles from "./AboutBio.module.css";
import AZDOIcon from "./AZDOIcon";
import DotNetIcon from "./DotNetIcon";
import PrismaMarkIcon from "./PrismaMarkIcon";

export type TechLogo = {
  name: string;
  mono: ReactNode;
  brand: ReactNode;
  brandClassName?: string;
};

export const getTechLogos = (iconSize: number): TechLogo[] => {
  const brandAsset = (src: string, alt: string) => (
    <Image
      className={styles.brandAsset}
      src={src}
      alt={alt}
      width={iconSize}
      height={iconSize}
    />
  );

  return [
    {
      name: "Azure DevOps",
      mono: (
        <AZDOIcon
          dimensions={iconSize}
          className={styles.logoGlyph}
          pathClassName={styles.azdoMonoPath}
        />
      ),
      brand: brandAsset("/images/tech/azuredevops-original.svg", ""),
    },
    {
      name: ".NET",
      mono: (
        <DotNetIcon
          dimensions={iconSize}
          className={styles.logoGlyph}
          backgroundClassName={styles.dotNetMonoBg}
          textClassName={styles.dotNetMonoText}
        />
      ),
      brand: (
        <DotNetIcon
          dimensions={iconSize}
          className={styles.logoGlyph}
          backgroundClassName={styles.dotNetBrandBg}
          textClassName={styles.dotNetBrandText}
        />
      ),
    },
    {
      name: "Node.js",
      mono: <FaNodeJs className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/nodejs-original.svg", ""),
    },
    {
      name: "React",
      mono: <FaReact className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/react-original.svg", ""),
    },
    {
      name: "Vercel",
      mono: <RiVercelFill className={styles.logoGlyph} />,
      brand: <RiVercelFill className={styles.logoGlyph} />,
      brandClassName: styles.brandVercel,
    },
    {
      name: "Next.js",
      mono: <RiNextjsFill className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/nextjs-original.svg", ""),
    },
    {
      name: "HTML5",
      mono: <SiHtml5 className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/html5-original.svg", ""),
    },
    {
      name: "CSS3",
      mono: <SiCss3 className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/css3-original.svg", ""),
    },
    {
      name: "JavaScript",
      mono: <RiJavascriptLine className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/javascript-original.svg", ""),
    },
    {
      name: "TypeScript",
      mono: <BiLogoTypescript className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/typescript-original.svg", ""),
    },
    {
      name: "PostgreSQL",
      mono: <BiLogoPostgresql className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/postgresql-original.svg", ""),
    },
    {
      name: "Express",
      mono: <SiExpress className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/express-original.svg", ""),
      brandClassName: styles.brandOnDark,
    },
    {
      name: "Railway",
      mono: <SiRailway className={styles.logoGlyph} />,
      brand: brandAsset("/images/tech/railway-original.svg", ""),
    },
    {
      name: "Prisma",
      mono: (
        <PrismaMarkIcon dimensions={iconSize} className={styles.logoGlyph} />
      ),
      brand: brandAsset("/images/tech/prisma-full-color-mark.svg", ""),
    },
  ];
};
