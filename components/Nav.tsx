//* ------------------------------------------------------ //
//* ----------------------- IMPORT ----------------------- //
//* ------------------------------------------------------ //

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { siteSectionBlueprint, Sections } from "@/constants";
import { CgClose } from "react-icons/cg";
import {
  getScrollBehavior,
  navigateToSection,
} from "@/utils/sectionNavigation";
import styles from "./Nav.module.css";

//* ------------------------------------------------------ //
//* ----------------------- EXPORT ----------------------- //
//* ------------------------------------------------------ //

export default function Navigation() {
  const [isMobileNavOverlayVisible, setMobileNavOverlayVisible] =
    useState(false);
  const [activeSectionId, setActiveSectionId] = useState<Sections>(
    Sections.Hero,
  );
  const [isClient, setIsClient] = useState(false);

  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isMobileNavOverlayVisible) mobileCloseRef.current?.focus();
  }, [isMobileNavOverlayVisible]);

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

  const handleSectionNav = (sectionId: Sections, isMobile: boolean) => {
    setActiveSectionId(sectionId);
    setMobileNavOverlayVisible(false);
    if (isMobile) mobileToggleRef.current?.focus({ preventScroll: true });
    navigateToSection(sectionId);
  };

  const closeMobileNav = () => {
    setMobileNavOverlayVisible(false);
    mobileToggleRef.current?.focus();
  };

  const handleNavFocus = () => {
    if (window.innerWidth <= 768) return;
    desktopNavRef.current?.scrollIntoView({
      behavior: getScrollBehavior(),
      block: "start",
    });
  };

  const renderNavLinks = (isMobile: boolean) =>
    siteSectionBlueprint.map((section) => (
      <button
        type="button"
        key={section.id}
        data-nav-link={section.id}
        className={`${styles.navLink} ${activeSectionId === section.id ? styles.navLinkActive : ""}`}
        onClick={() => handleSectionNav(section.id, isMobile)}
        onFocus={handleNavFocus}
      >
        {section.label}
      </button>
    ));

  const mobileNavigation = (
    <>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${styles.mobileNavOverlay} ${isMobileNavOverlayVisible ? styles.visible : styles.hidden}`}
        aria-hidden={!isMobileNavOverlayVisible}
        inert={!isMobileNavOverlayVisible}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMobileNav();
          }
        }}
        onBlur={(event) => {
          if (
            event.relatedTarget instanceof Node &&
            !event.currentTarget.contains(event.relatedTarget) &&
            event.relatedTarget !== mobileToggleRef.current
          ) {
            setMobileNavOverlayVisible(false);
          }
        }}
      >
        <button
          ref={mobileCloseRef}
          type="button"
          className={styles.closeIcon}
          aria-label="Close navigation"
          onClick={closeMobileNav}
        >
          <CgClose aria-hidden="true" />
        </button>
        <div className={styles.navLinksContainer}>{renderNavLinks(true)}</div>
      </nav>

      <div className={styles.navMobile}>
        <button
          ref={mobileToggleRef}
          type="button"
          className={styles.hamburgerContainer}
          aria-label={
            isMobileNavOverlayVisible ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isMobileNavOverlayVisible}
          aria-controls="mobile-navigation"
          onClick={() => setMobileNavOverlayVisible((visible) => !visible)}
        >
          <div className={styles.hamburgerWrapper}>
            <div className={styles.hamburgerLine} />
            <div className={styles.hamburgerLine} />
            <div className={styles.hamburgerLine} />
          </div>
        </button>
      </div>
    </>
  );

  // * ---------- RETURN ---------- //
  return (
    <>
      {isClient ? createPortal(mobileNavigation, document.body) : null}

      <nav
        ref={desktopNavRef}
        className={styles.navDesktop}
        aria-label="Main navigation"
      >
        {renderNavLinks(false)}
      </nav>
    </>
  );
}
