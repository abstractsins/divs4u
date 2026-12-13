import { render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutBio from "./AboutBio";

const mocks = vi.hoisted(() => {
  const kill = vi.fn();
  const create = vi.fn<
    (vars: ScrollTrigger.Vars) => {
      start: number;
      end: number;
      kill: typeof kill;
    }
  >(() => ({ start: 0, end: 3000, kill }));
  let cleanup: (() => void) | undefined;
  return {
    create,
    kill,
    add: vi.fn((_query: string, callback: () => () => void) => {
      cleanup = callback();
    }),
    revert: vi.fn(() => cleanup?.()),
  };
});

vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    matchMedia: () => ({ add: mocks.add, revert: mocks.revert }),
  },
}));
vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { create: mocks.create },
}));
vi.mock("./AboutIntro", () => ({
  default: () => <div id="about-text-container" />,
}));
vi.mock("./Engineering", () => ({
  default: () => (
    <>
      <h4>Engineering</h4>
      <div id="engineering-text-container" />
    </>
  ),
}));
vi.mock("./Impact", () => ({
  default: () => (
    <>
      <h3>Impact</h3>
      <div id="impact-text-container" />
    </>
  ),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function setup(scroll: number) {
  vi.stubGlobal("innerHeight", 1000);
  vi.stubGlobal("scrollY", scroll);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      const [top, height] =
        this.id === "about-text-container"
          ? [600, 400]
          : this.tagName === "H4"
            ? [1300, 50]
            : this.id === "engineering-text-container"
              ? [1400, 600]
              : this.tagName === "H3"
                ? [2400, 50]
                : [2500, 300];
      return DOMRect.fromRect({ y: top - scroll, height });
    },
  );
  const view = render(<AboutBio />);
  const snap = mocks.create.mock.calls[0][0].snap;
  if (
    !snap ||
    typeof snap !== "object" ||
    !("snapTo" in snap) ||
    typeof snap.snapTo !== "function"
  ) {
    throw new Error("Expected a custom bio centering function.");
  }
  return { ...view, snapTo: snap.snapTo };
}

it("nudges a nearby intro to the viewport center", () => {
  const { snapTo } = setup(400);
  expect(snapTo(400 / 3000) * 3000).toBeCloseTo(300);
});

it("centers engineering content together with its heading", () => {
  const { snapTo } = setup(1250);
  expect(snapTo(1250 / 3000) * 3000).toBeCloseTo(1150);
});

it("leaves scrolling alone outside the nudge radius, including its boundary", () => {
  const { snapTo } = setup(480);
  expect(snapTo(480 / 3000) * 3000).toBeCloseTo(480);
  expect(snapTo(800 / 3000) * 3000).toBeCloseTo(800);
});

it("cleans up the scroll trigger on unmount", () => {
  const { unmount } = setup(400);
  unmount();
  expect(mocks.kill).toHaveBeenCalledOnce();
});
