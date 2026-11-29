//* ------------------------------------------------------ //
//* ----------------------- IMPORT ----------------------- //
//* ------------------------------------------------------ //

import Link from "next/link";
import { useState, type MouseEvent } from "react";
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

  const handleSectionNav = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: Sections,
  ) => {
    event.preventDefault();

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
