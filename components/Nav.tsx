//* ------------------------------------------------------ //
//* ----------------------- IMPORT ----------------------- //
//* ------------------------------------------------------ //

import { useEffect, useState, useRef } from "react";
import { siteSectionBlueprint, Sections } from "@/constants";
import { CgClose } from "react-icons/cg";
import styles from "./Nav.module.css";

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

  const desktopNavRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionIds = siteSectionBlueprint.map((section) => section.id);

    const hashSectionId = window.location.hash.replace("#", "");
    if (hashSectionId) {
      const matchedSection = sectionIds.find(
        (sectionId) => sectionId === hashSectionId,
      );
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

    const resolveActiveSection = () => {
      const anchorY = window.scrollY + navHeight + 8;
      let nextActiveSection = Sections.Hero;

      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId);
        if (!section) continue;

        if (section.offsetTop <= anchorY) {
          nextActiveSection = sectionId;
        }
      }

      setActiveSectionId(nextActiveSection);
    };

    resolveActiveSection();
    window.addEventListener("scroll", resolveActiveSection, { passive: true });
    window.addEventListener("resize", resolveActiveSection);

    return () => {
      window.removeEventListener("scroll", resolveActiveSection);
      window.removeEventListener("resize", resolveActiveSection);
    };
  }, []);

  const handleSectionNav = (sectionId: Sections) => {
    setActiveSectionId(sectionId);

    if (isMobileNavOverlayVisible) {
      mobileNavClickHandler();
    }

    if (sectionId === Sections.Hero) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const section = document.getElementById(sectionId);
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavFocus = () => {
    desktopNavRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const mobileNavClickHandler = () => {
    setMobileNavHamburgerVisible((prev) => !prev);
    setMobileNavOverlayVisible((prev) => !prev);
  };

  const renderNavLinks = () =>
    siteSectionBlueprint.map((section) => (
      <button
        type="button"
        key={section.id}
        data-nav-link={section.id}
        className={`${styles.navLink} ${activeSectionId === section.id ? styles.navLinkActive : ""}`}
        tabIndex={0}
        onClick={() => handleSectionNav(section.id)}
        onFocus={handleNavFocus}
      >
        {section.label}
      </button>
    ));

  // * ---------- RETURN ---------- //
  return (
    <>
      <div
        className={`${styles.mobileNavOverlay} ${isMobileNavOverlayVisible ? styles.visible : styles.hidden}`}
      >
        <CgClose className={styles.closeIcon} onClick={mobileNavClickHandler} />
        <div className={styles.navLinksContainer}>{renderNavLinks()}</div>
      </div>

      <nav className={styles.navDesktop} ref={desktopNavRef}>
        {renderNavLinks()}
      </nav>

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
