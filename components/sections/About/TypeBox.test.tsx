import { act, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import TypeBox from "./TypeBox";

describe("TypeBox", () => {
  const originalInnerWidth = window.innerWidth;
  const data = ["Short", "A significantly longer typed sentence"];
  const longestRaw = Math.max(...data.map((line) => line.length));
  const expectedWidthCh = `${Math.max(24, longestRaw + 3)}`;

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    });
  });

  it("sets a stable desktop width token and keeps it stable while typing", () => {
    vi.useFakeTimers();
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1400,
    });

    const { container } = render(
      <TypeBox
        active
        data={data}
        speed={1}
        linePause={1}
        initialIdle={0}
      />,
    );

    const box = container.querySelector<HTMLElement>("div");
    expect(box).not.toBeNull();
    expect(box?.style.width).toBe("");
    expect(box?.style.getPropertyValue("--typebox-width-ch")).toBe(
      expectedWidthCh,
    );

    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(box?.style.width).toBe("");
    expect(box?.style.getPropertyValue("--typebox-width-ch")).toBe(
      expectedWidthCh,
    );
  });

  it("keeps mobile width css-driven and avoids inline width calculations", () => {
    vi.useFakeTimers();
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 384,
    });
    const { container } = render(
      <TypeBox
        active
        data={data}
        speed={1}
        linePause={1}
        initialIdle={0}
      />,
    );
    const box = container.querySelector<HTMLElement>("div");
    expect(box).not.toBeNull();
    expect(box?.style.width).toBe("");
    expect(box?.style.getPropertyValue("--typebox-width-ch")).toBe(
      expectedWidthCh,
    );

    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(box?.style.width).toBe("");
    expect(box?.style.getPropertyValue("--typebox-width-ch")).toBe(
      expectedWidthCh,
    );
  });

  it("does not use inline offset hacks for growth anchoring", () => {
    vi.useFakeTimers();
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1400,
    });

    const { container } = render(
      <TypeBox
        active
        data={data}
        speed={1}
        linePause={1}
        initialIdle={0}
      />,
    );
    const box = container.querySelector<HTMLElement>("div");
    expect(box).not.toBeNull();
    expect(box?.style.top).toBe("");
    expect(box?.style.marginBottom).toBe("");

    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(box?.style.top).toBe("");
    expect(box?.style.marginBottom).toBe("");
  });

  it("skips the decorative animation when tabbing", async () => {
    const user = userEvent.setup();
    const { container, unmount } = render(
      <>
        <button>Before</button>
        <TypeBox active={false} data={data} />
        <button>After</button>
      </>,
    );
    const box = container.querySelector<HTMLElement>("div");
    expect(box).toHaveAttribute("tabindex", "-1");
    expect(box).toHaveAttribute("aria-hidden", "true");
    expect(box).not.toHaveAttribute("aria-live");

    within(container).getByRole("button", { name: "Before" }).focus();
    await user.tab();
    expect(within(container).getByRole("button", { name: "After" })).toHaveFocus();
    unmount();
  });
});
