export enum Sections {
  About = "about",
  Contact = "contact",
  Hero = "hero",
  Projects = "projects",
}

type SiteSection = {
  id: Sections;
  label: string;
  renderInMainContent?: boolean;
};

export const siteSectionBlueprint: SiteSection[] = [
  { id: Sections.Hero, label: "Home" },
  { id: Sections.About, label: "About", renderInMainContent: true },
  // { id: Sections.Projects, label: "Projects", renderInMainContent: true },
  { id: Sections.Contact, label: "Contact", renderInMainContent: true },
];

export const mainContentSectionBlueprint = siteSectionBlueprint.filter(
  (section) => section.renderInMainContent,
);

export function getFirstMainContentSectionId(): Sections | undefined {
  return mainContentSectionBlueprint[0]?.id;
}

export function getEnterNavigationTargets(currentId: Sections): {
  prevId?: Sections;
  nextId?: Sections;
} {
  const sectionIds = mainContentSectionBlueprint.map((section) => section.id);
  const currentIndex = sectionIds.indexOf(currentId);

  if (currentIndex === -1 || sectionIds.length <= 1) return {};

  const prevIndex = (currentIndex - 1 + sectionIds.length) % sectionIds.length;
  const nextIndex = (currentIndex + 1) % sectionIds.length;

  return {
    prevId: sectionIds[prevIndex],
    nextId: sectionIds[nextIndex],
  };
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

type AppStrings = {
  splash: {
    headlines: string[];
  };
  about: {
    typeBoxSkills: string[];
    bio: BioStrings;
  };
};

export const strings = {
  splash: {
    headlines: [
      "> Software Engineer",
      "> Systems & Architecture",
      "> Architect. Build. Automate.",
    ],
  },
  about: {
    typeBoxSkills: [
      "Software Architecture",
      "Automated Testing",
      "AI-Assisted Developement",
      "TypeScript • Next.js • Node",
      "Vanilla JavaScript • JQuery",
      "Solutions Engineering",
      "SQL • Postgres • Prisma",
      "Support Engineering",
      "Full Stack Developement",
      "Recharts • Gsap • UI/UX",
      "CI/CD • Vercel • Railway",
      "Game Development • Multimedia",
      "Express.js • Tailwind • Web Design",
      "Terminal Emulation Parsing",
      "Serverless functions • APIs",
      "Phaser.js • React • Vue.js",
      "Modern Web Frameworks",
      "HTML • CSS • JQuery • PHP",
      "Software Engineering",
      "Java • Kotlin • C++ • C# • .NET",
      "Ivanti Velocity • SAP Modernization",
      "Fontend Development",
      "Backend Development",
      "Bash • Powershell Scripting",
    ],
    bio: {
      lede: {
        title: [
          { text: "Hi, I'm " },
          { text: "Daniel", category: HighlightCategory.Emphasis },
          { text: "." },
        ],
        subTitle: [
          { text: "I'm a " },
          { text: "software engineer" },
          { text: ", bug squasher, and systems builder." },
        ],
      },
      main: {
        p1: [
          {
            text: "I design and build software that makes complex systems simpler, more intuitive, and more efficient. My experience spans retail, wholesale distribution, education, and e-commerce, with a focus on ",
          },
          {
            text: "application architecture",
            category: HighlightCategory.Tech,
          },
          { text: ", " },
          {
            text: "enterprise modernization",
            category: HighlightCategory.Tech,
          },
          { text: ", and " },
          { text: "full-stack development", category: HighlightCategory.Tech },
          { text: "." },
        ],
        p2: [
          {
            text: "From building modernization frameworks that cut project turnaround time by ",
          },
          { text: "60%", category: HighlightCategory.Emphasis },
          { text: " to leveraging " },
          {
            text: "AI-assisted engineering workflows",
            category: HighlightCategory.Tech,
          },
          {
            text: ", I'm interested in not just building better software, but improving how software gets built.",
          },
        ],
      },
      skillList: [
        {
          label: "Architecture",
          emoji: "🏗️",
          values: [
            [{ text: "scalable systems" }],
            [
              {
                text: "reusable frameworks",
                category: HighlightCategory.Emphasis,
              },
            ],
            [{ text: "modular design" }],
          ],
        },
        {
          label: "Stack",
          emoji: "🧰",
          values: [
            [{ text: "React" }],
            [{ text: "TypeScript" }],
            [{ text: "Next.js" }],
            [{ text: "Node.js" }],
            [{ text: ".NET" }],
            [{ text: "PostgreSQL" }],
          ],
        },
        {
          label: "AI & Automation",
          emoji: "🤖",
          values: [
            [{ text: "LLMs" }],
            [{ text: "agentic workflows", category: HighlightCategory.Tech }],
            [{ text: "developer productivity" }],
          ],
        },
        {
          label: "Engineering",
          emoji: "⚙️",
          values: [
            [{ text: "API design" }],
            [{ text: "accessibility" }],
            [{ text: "automated testing" }],
            [{ text: "CI/CD" }],
          ],
        },
        {
          label: "Modernization",
          emoji: "🚀",
          values: [
            [
              {
                text: "enterprise applications",
                category: HighlightCategory.Tech,
              },
            ],
            [{ text: "wearable computing", category: HighlightCategory.Tech }],
            [{ text: "workflow optimization" }],
          ],
        },
      ],
    },
  },
} satisfies AppStrings;

export const animationControls = {
  hero: {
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
};

export const graphicDimensions = {
  icons: {
    square: 50,
    devTech: {
      square: 30,
    },
  },
};
