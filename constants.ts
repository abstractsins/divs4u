export enum Sections {
  About = "About",
  Contact = "Contact",
  Hero = "Home",
  Projects = "Projects",
}

type SiteSection = {
  id: Sections;
  label: string;
  renderInMainContent?: boolean;
};

export const siteSectionBlueprint: SiteSection[] = [
  { id: Sections.Hero, label: Sections.Hero },
  {
    id: Sections.About,
    label: Sections.About,
    renderInMainContent: true,
  },
  {
    id: Sections.Contact,
    label: Sections.Contact,
    renderInMainContent: true,
  },
];

export const mainContentSectionBlueprint = siteSectionBlueprint.filter(
  (section) => section.renderInMainContent,
);

export function getFirstMainContentSectionId(): Sections | undefined {
  return mainContentSectionBlueprint[0]?.id;
}

export enum HighlightCategory {
  Tech = "tech",
  Emphasis = "emphasis",
}

export type TextSegment = {
  text: string;
  category?: HighlightCategory;
};

type SkillItem = {
  label: string;
  emoji: string;
  values: TextSegment[][];
};

type BioStrings = {
  lede: {
    title: TextSegment[];
    subTitle: TextSegment[];
  };
  main: {
    p1: TextSegment[];
    p2: TextSegment[];
  };
  skillList: SkillItem[];
};

type PanelStrings = {
  title: string;
  bodyText: string;
};

interface EngineeringPanelStrings extends PanelStrings {
  key: EngineeringKey;
}

interface ImpactPanelStrings extends PanelStrings {
  key: ImpactKey;
  value?: string;
  theme: HighlightCategory;
}

export type AppStrings = {
  metadata: {
    title: string;
    description: string;
  };
  splash: {
    headlines: string[];
  };
  about: {
    typeBoxSkills: string[];
    bio: BioStrings;
  };
  engineering: {
    sectionLabel: string;
    panels: EngineeringPanelStrings[];
  };
  impact: {
    sectionLabel: string;
    panels: ImpactPanelStrings[];
  };
  contact: {
    sectionLabel: string;
    otherLinksLabel: string;
  };
};

export enum EngineeringKey {
  Build = "Build",
  Complexity = "Complexity",
  AiForce = "AiForce",
  Design = "Design",
  Humans = "Humans",
  Impact = "Impact",
}

export enum ImpactKey {
  Turnaround = "Turnaround",
  Industries = "Industries",
  Recognition = "Recognition",
  Beyond = "Beyond",
}

export const animationControls = {
  hero: {
    powerSwitch: {
      TIMEOUT_MS: 500,
      ANIMATION_DELAY_MS: 500,
    },
    title: {
      LETTER_DELAY: 90,
      BOOT_PHASE_MS: 2700,
      FUDGE_VAR: 200,
    },
    subtitles: {
      LETTER_DELAY: 90,
      BOOT_PHASE_MS: 2700,
      LINES_START_VAR: 200,
      LINE_STAGGER: 140,
    },
  },
  about: {
    typeBox: {
      INITIAL_IDLE_MS: 2500,
      LETTER_DELAY_MS: 45,
      LINE_PAUSE_MS: 650,
      CURSOR_BLINK_MS: 550,
      REDUCED_MOTION_LINE_PAUSE_MS: 300,
      HEIGHT_TRANSITION_MS: 280,
    },
  },
  contact: {
    flip: {
      DURATION_S: 1.5,
    },
  },
};

export const graphicDimensions = {
  icons: {
    square: 50,
    devTech: {
      square: 30,
    },
  },
};
