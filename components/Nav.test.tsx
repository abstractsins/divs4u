import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { siteSectionBlueprint } from "@/constants";
import Navigation from "./Nav";

const getDesktopNav = () => {
  // The desktop nav is the first <nav>; the mobile hamburger nav is second.
  return screen.getAllByRole("navigation")[0];
};

describe("Navigation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.location.hash = "";
  });

  it("scrolls the nav bar to the top of the screen when a nav item receives focus", async () => {
    const user = userEvent.setup();
    render(<Navigation />);

    const desktopNav = getDesktopNav();

    // Tab to the first focusable element, which is a nav link.
    await user.tab();
    expect(document.activeElement).toHaveAttribute("data-nav-link");

    expect(desktopNav.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("scrolls the nav bar to the top for every nav item, not just the first", () => {
    render(<Navigation />);

    const desktopNav = getDesktopNav();
    const navLinks = within(desktopNav).getAllByRole("button");
    expect(navLinks).toHaveLength(siteSectionBlueprint.length);

    navLinks.forEach((navLink, index) => {
      vi.mocked(desktopNav.scrollIntoView).mockClear();

      navLink.focus();

      expect(desktopNav.scrollIntoView).toHaveBeenCalledTimes(1);
      expect(desktopNav.scrollIntoView).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
      expect(navLinks[index]).toHaveFocus();
    });
  });

  it("renders a nav link for every site section", () => {
    render(<Navigation />);

    const desktopNav = getDesktopNav();
    for (const section of siteSectionBlueprint) {
      expect(
        within(desktopNav).getByRole("button", { name: section.label }),
      ).toBeInTheDocument();
    }
  });
});
