//* ------------------------------------------------------ //
//* ----------------------- IMPORT ----------------------- //
//* ------------------------------------------------------ //

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { siteSectionBlueprint, Sections } from "@/constants";
import styles from "./Nav.module.css";
import { CgClose } from "react-icons/cg";

//* ------------------------------------------------------ //
//* ----------------------- EXPORT ----------------------- //
//* ------------------------------------------------------ //

export default function Navigation() {
  const [isMobileNavOverlayVisible, setMobileNavOverlayVisible] =
    useState(false);
  const [isMobileNavHamburgerVisible, setMobileNavHamburgerVisible] =
    useState(true);
  const [activeSectionId, setActiveSectionId] = useState<Sections>(
    Sections.Hero,
  );

  useEffect(() => {
    const sectionIds = siteSectionBlueprint.map((section) => section.id);
    const sectionRatios = new Map<Sections, number>();

    const hashSectionId = window.location.hash.replace("#", "");
    if (hashSectionId) {
      const matchedSection = sectionIds.find((sectionId) => sectionId === hashSectionId);
      if (matchedSection) {
        setActiveSectionId(matchedSection);
      }
    }

    const navHeight =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--height-nav-desktop",
        ),
      ) || 0;

    const updateActiveSection = () => {
      let bestSectionId: Sections | undefined;
      let bestRatio = 0;

      for (const sectionId of sectionIds) {
        const ratio = sectionRatios.get(sectionId) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestSectionId = sectionId;
        }
      }

      if (bestSectionId && bestRatio > 0) {
        setActiveSectionId(bestSectionId);
        return;
      }

      if (window.scrollY <= 16) {
        setActiveSectionId(Sections.Hero);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const targetId = entry.target.id as Sections;
          sectionRatios.set(
            targetId,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }
        updateActiveSection();
      },
      {
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
        rootMargin: `-${navHeight}px 0px -45% 0px`,
      },
    );

    for (const sectionId of sectionIds) {
      const section = document.getElementById(sectionId);
      if (!section) continue;
      observer.observe(section);
    }

    const onScroll = () => {
      if (window.scrollY <= 16) {
        setActiveSectionId(Sections.Hero);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleSectionNav = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: Sections,
  ) => {
    event.preventDefault();
    setActiveSectionId(sectionId);

    if (isMobileNavOverlayVisible) {
      mobileNavClickHandler();
    }

    if (sectionId === Sections.Hero) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#");
      return;
    }

    const section = document.getElementById(sectionId);
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const mobileNavClickHandler = () => {
    setMobileNavHamburgerVisible((prev) => !prev);
    setMobileNavOverlayVisible((prev) => !prev);
  };

  const navHref = (sectionId: Sections) =>
    sectionId === Sections.Hero ? "#" : `#${sectionId}`;

  const renderNavLinks = () =>
    siteSectionBlueprint.map((section) => (
      <Link
        key={section.id}
        href={navHref(section.id)}
        className={`${styles.navLink} ${activeSectionId === section.id ? styles.navLinkActive : ""}`}
        onClick={(event) => handleSectionNav(event, section.id)}
      >
        {section.label}
      </Link>
    ));

  return (
    <>
      <div
        className={`${styles.mobileNavOverlay} ${isMobileNavOverlayVisible ? styles.visible : styles.hidden}`}
      >
        <CgClose className={styles.closeIcon} onClick={mobileNavClickHandler} />
        <div className={styles.navLinksContainer}>{renderNavLinks()}</div>
      </div>

      <nav className={styles.navDesktop}>{renderNavLinks()}</nav>

      <nav
        className={`${styles.navMobile} ${isMobileNavHamburgerVisible ? styles.visible : styles.hidden}`}
      >
        <div
          className={styles.hamburgerContainer}
          onClick={mobileNavClickHandler}
        >
          <div className={styles.hamburgerWrapper}>
            <div className={styles.hamburgerLine} />
            <div className={styles.hamburgerLine} />
            <div className={styles.hamburgerLine} />
          </div>
        </div>
      </nav>
    </>
  );
}
