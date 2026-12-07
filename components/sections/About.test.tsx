import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ScrollTrigger } from "gsap/ScrollTrigger";

vi.mock("./About/AboutBio", () => ({ default: () => null }));
vi.mock("./About/TypeBox", () => ({
  default: ({ active }: { active: boolean }) => (
    <div data-testid="typebox">{active ? "active" : "inactive"}</div>
  ),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("starts the TypeBox when keyboard scrolling brings it into view", async () => {
  let scrollY = 0;
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    }),
  );
  const { default: About } = await import("./About");
  vi.stubGlobal("innerHeight", 640);
  vi.stubGlobal("pageYOffset", 0);
  vi.stubGlobal("scrollY", 0);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      const top = this.querySelector('[data-testid="typebox"]')
        ? 1188 - scrollY
        : 0;
      return DOMRect.fromRect({ y: top, width: 400, height: 60 });
    },
  );
  vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(640);
  vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
  vi.spyOn(document.body, "scrollHeight", "get").mockReturnValue(4000);

  render(<About />);
  act(() => ScrollTrigger.refresh());
  expect(screen.getByTestId("typebox")).toHaveTextContent(/^inactive$/);

  scrollY = 640;
  vi.stubGlobal("pageYOffset", scrollY);
  vi.stubGlobal("scrollY", scrollY);
  act(() => ScrollTrigger.update());

  expect(screen.getByTestId("typebox")).toHaveTextContent(/^active$/);
});
