import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it } from "vitest";
import PowerToggle from "./PowerToggle";

it("exposes one keyboard-operable switch with its checked state", async () => {
  function Example() {
    const [checked, setChecked] = useState(false);
    return (
      <PowerToggle
        checked={checked}
        handleToggle={() => setChecked((value) => !value)}
      />
    );
  }

  const user = userEvent.setup();
  render(<Example />);
  const power = screen.getByRole("switch", { name: "Power" });
  await user.tab();
  expect(power).toHaveFocus();
  expect(power).not.toBeChecked();
  await user.keyboard(" ");
  expect(power).toBeChecked();
  await user.keyboard(" ");
  expect(power).not.toBeChecked();
  await user.keyboard("{Enter}");
  expect(power).toBeChecked();
});
