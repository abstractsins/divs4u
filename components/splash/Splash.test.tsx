import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import Splash from "./Splash";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("turns on automatically after two seconds, then boots after the switch animation", () => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  render(
    <StrictMode>
      <Splash />
    </StrictMode>,
  );
  const power = screen.getByRole("switch", { name: "Power" });

  act(() => vi.advanceTimersByTime(1999));
  expect(power).not.toBeChecked();
  act(() => vi.advanceTimersByTime(1));
  expect(power).toBeChecked();
  expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  act(() => vi.advanceTimersByTime(500));
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute("data-power", "on");
});

it("respects manual toggles before the automatic timeout", () => {
  vi.useFakeTimers();
  render(<Splash />);
  const power = screen.getByRole("switch", { name: "Power" });

  fireEvent.click(power);
  fireEvent.click(power);
  act(() => vi.advanceTimersByTime(2500));

  expect(power).not.toBeChecked();
  expect(document.documentElement).toHaveAttribute("data-power", "off");
});

it.each([false, true])("clears pending timers on unmount (manual toggle: %s)", (manual) => {
  vi.useFakeTimers();
  const { unmount } = render(<Splash />);
  if (manual) fireEvent.click(screen.getByRole("switch", { name: "Power" }));
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
