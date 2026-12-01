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
  // { id: Sections.Projects.toLowerCase() as Sections, label: Sections.Projects, renderInMainContent: true },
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

type EngineeringPanelStrings = {
  key: EngineeringKey;
  title: string;
  bodyText: string;
};

type AppStrings = {
  splash: {
    headlines: string[];
  };
  about: {
    typeBoxSkills: string[];
    bio: BioStrings;
  };
  engineering: {
    panels: EngineeringPanelStrings[];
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
      "CI/CD • Pipeline Development",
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
      "Azure DevOps • Github Actions",
      "Cloud Deployment • Vercel • Railway",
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
  engineering: {
    panels: [
      {
        key: EngineeringKey.Build,
        title: "Build for reuse",
        bodyText:
          "When I find myself solving the same problem across multiple projects, I start looking for opportunities to turn that solution into a framework.",
      },
      {
        key: EngineeringKey.Complexity,
        title: "Justify the complexity",
        bodyText:
          "Not every application needs a complicated architecture. Every additional layer, dependency, and abstraction should earn its place.",
      },
      {
        key: EngineeringKey.AiForce,
        title: "AI as a force multiplier",
        bodyText:
          "I use AI to accelerate development, explore alternatives, and challenge my assumptions. It doesn't absolve me of responsibility for the code I ship.",
      },
      {
        key: EngineeringKey.Design,
        title: "Quality by design",
        bodyText:
          "Accessibility, automated testing, and maintainability are much easier to build into an application than to retrofit into one.",
      },
      {
        key: EngineeringKey.Humans,
        title: "Engineer for humans",
        bodyText:
          "Whether someone is using a web browser or a wearable display in a warehouse, their environment should inform my engineering decisions.",
      },
      {
        key: EngineeringKey.Impact,
        title: "Measure the impact",
        bodyText:
          "I'm as interested in how much development time a solution saves as I am in what the solution itself can do.",
      },
    ],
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
