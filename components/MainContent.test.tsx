import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ScrollTrigger } from "gsap/ScrollTrigger";

vi.mock("./Nav", () => ({ default: () => null }));
vi.mock("./Footer", () => ({ default: () => null }));
vi.mock("./sections/Contact", () => ({ default: () => null }));
vi.mock("./sections/Projects", () => ({ default: () => null }));
vi.mock("./sections/About", () => ({
  default: () => (
    <section id="About">
      <div className="about-fade-animation" data-testid="about-content" />
    </section>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("finishes revealing About after scrolling past the trigger", async () => {
  let scrollY = 0;
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    }),
  );
  vi.stubGlobal("innerHeight", 640);
  vi.stubGlobal("pageYOffset", 0);
  vi.stubGlobal("scrollY", 0);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return DOMRect.fromRect({
        y: this.id === "About" ? 712 - scrollY : 0,
        width: 400,
        height: 600,
      });
    },
  );
  vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(640);
  vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
  vi.spyOn(document.body, "scrollHeight", "get").mockReturnValue(4000);

  const { default: MainContent } = await import("./MainContent");
  render(<MainContent />);
  act(() => ScrollTrigger.refresh());

  scrollY = 500;
  vi.stubGlobal("pageYOffset", scrollY);
  vi.stubGlobal("scrollY", scrollY);
  act(() => ScrollTrigger.update());

  const trigger = ScrollTrigger.getAll().find((item) => item.trigger?.id === "About");
  expect(trigger?.animation).toBeDefined();
  act(() => {
    trigger?.animation?.progress(0.3);
  });

  scrollY = 1000;
  vi.stubGlobal("pageYOffset", scrollY);
  vi.stubGlobal("scrollY", scrollY);
  act(() => ScrollTrigger.update());

  expect(trigger?.animation?.paused()).toBe(false);
  await waitFor(
    () => {
      expect(screen.getByTestId("about-content")).toHaveStyle({
        opacity: "1",
        filter: "blur(0px)",
      });
    },
    { timeout: 2500 },
  );
});
