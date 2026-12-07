import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Sections, siteSectionBlueprint } from "@/constants";
import Navigation from "./Nav";

describe("Navigation", () => {
  afterEach(cleanup);
  beforeEach(() => {
    vi.clearAllMocks();
    window.location.hash = "";
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1024,
    });
  });

  it("scrolls the nav to the top when tabbing into it", async () => {
    const user = userEvent.setup();
    render(<Navigation />);

    await user.tab();

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(document.activeElement).toHaveAttribute("data-nav-link");
    expect(nav.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("scrolls the nav to the top for every desktop nav item", () => {
    render(<Navigation />);

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const navLinks = within(nav).getAllByRole("button");
    expect(navLinks).toHaveLength(siteSectionBlueprint.length);

    for (const navLink of navLinks) {
      vi.mocked(nav.scrollIntoView).mockClear();
      navLink.focus();

      expect(navLink).toHaveFocus();
      expect(nav.scrollIntoView).toHaveBeenCalledTimes(1);
      expect(nav.scrollIntoView).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
    }
  });

  it("renders a nav link for every site section", () => {
    render(<Navigation />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    for (const section of siteSectionBlueprint) {
      expect(
        within(nav).getByRole("button", { name: section.label }),
      ).toBeInTheDocument();
    }
  });

  it("keeps focus on the desktop navigation button and scrolls on activation", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <Navigation />
        <section id={Sections.About}>
          <h2>About Daniel</h2>
        </section>
      </>,
    );
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const about = within(nav).getByRole("button", { name: "About" });
    about.focus();
    await user.keyboard("{Enter}");

    expect(about).toHaveFocus();
    expect(
      container.querySelector("section")?.scrollIntoView,
    ).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("uses instant scrolling when reduced motion is requested", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
    try {
      const { container } = render(
        <>
          <Navigation />
          <section id={Sections.Contact}>
            <h2>Contact Daniel</h2>
          </section>
        </>,
      );
      const nav = screen.getByRole("navigation", { name: "Main navigation" });
      const contact = within(nav).getByRole("button", { name: "Contact" });
      contact.focus();
      expect(nav.scrollIntoView).toHaveBeenCalledWith({
        behavior: "instant",
        block: "start",
      });
      vi.mocked(nav.scrollIntoView).mockClear();
      await user.click(contact);
      expect(
        container.querySelector("section")?.scrollIntoView,
      ).toHaveBeenCalledWith({
        behavior: "instant",
        block: "start",
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("opens and closes the mobile menu with keyboard focus management", async () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: 375,
    });
    const user = userEvent.setup();
    render(<Navigation />);

    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const mobileNav = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    expect(
      within(mobileNav).getByRole("button", { name: "Close navigation" }),
    ).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });

  it("closes the mobile menu and restores focus to its toggle", async () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: 375,
    });
    const user = userEvent.setup();
    const { container } = render(
      <>
        <Navigation />
        <section id={Sections.About}>
          <h2>About Daniel</h2>
        </section>
      </>,
    );
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    await user.click(toggle);
    const nav = screen.getByRole("navigation", { name: "Mobile navigation" });
    await user.click(within(nav).getByRole("button", { name: "About" }));
    expect(toggle).toHaveFocus();
    expect(
      container.querySelector("section")?.scrollIntoView,
    ).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });

  it("does not scroll the desktop nav when a mobile menu item receives focus", async () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: 375,
    });
    const user = userEvent.setup();
    render(<Navigation />);

    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    const mobileNav = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    const desktopNav = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    vi.mocked(desktopNav.scrollIntoView).mockClear();
    within(mobileNav).getByRole("button", { name: "About" }).focus();
    expect(desktopNav.scrollIntoView).not.toHaveBeenCalled();
  });

  it("closes the mobile menu when focus leaves it", async () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: 375,
    });
    const user = userEvent.setup();
    render(
      <>
        <Navigation />
        <button>Outside</button>
      </>,
    );
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.getByRole("button", { name: "Outside" })).toHaveFocus();
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });

  it("keeps focus on Home and scrolls to the top", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Navigation />
        <div id={Sections.Hero}>
          <button>Power</button>
        </div>
      </>,
    );
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const home = within(nav).getByRole("button", { name: "Home" });
    await user.click(home);
    expect(home).toHaveFocus();
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });
});
