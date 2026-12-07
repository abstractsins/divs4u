import { Sections } from "@/constants";

export function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
}

export function navigateToSection(sectionId: Sections) {
  const section = document.getElementById(sectionId);
  if (!section) {
    console.error(`Navigation target "${sectionId}" was not found.`);
    return;
  }

  if (sectionId === Sections.Hero && window.innerWidth > 768) {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  } else {
    section.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  }
}
