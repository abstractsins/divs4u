import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sections } from "@/constants";
import ContactForm from "./ContactForm";

const { tweenCalls } = vi.hoisted(() => {
  const tweenCalls: gsap.TweenVars[] = [];
  return { tweenCalls };
});

vi.mock("@emailjs/browser", () => ({
  default: { init: vi.fn(), sendForm: vi.fn() },
}));

vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    context: (callback: () => void) => {
      callback();
      return { revert: vi.fn() };
    },
    set: vi.fn(),
    to: vi.fn((_target: string, vars: gsap.TweenVars) => {
      tweenCalls.push(vars);
      return { kill: vi.fn(), progress: vi.fn(() => 0) };
    }),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { create: vi.fn(() => ({ kill: vi.fn() })), refresh: vi.fn() },
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.mocked(emailjs.sendForm).mockReset();
  tweenCalls.length = 0;
});

it("keeps an in-progress flip when scrolling requests the same target, but reverses when needed", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
  vi.mocked(gsap.to).mockClear();
  vi.mocked(ScrollTrigger.create).mockClear();
  const user = userEvent.setup();
  render(
    <>
      <button>Outside</button>
      <ContactForm />
    </>,
  );
  const trigger = vi.mocked(ScrollTrigger.create).mock.results.at(-1)?.value;
  const triggerVars = vi.mocked(ScrollTrigger.create).mock.lastCall?.[0];
  expect(trigger).toBeDefined();
  expect(triggerVars?.onEnter).toBeDefined();
  expect(triggerVars?.onLeaveBack).toBeDefined();
  if (!trigger || !triggerVars?.onEnter || !triggerVars.onLeaveBack) {
    throw new Error("Contact scroll trigger was not created.");
  }

  await user.click(screen.getByRole("textbox", { name: "Name" }));
  const openingTween = vi.mocked(gsap.to).mock.results.at(-1)?.value;
  expect(openingTween).toBeDefined();
  expect(tweenCalls.at(-1)?.rotationY).toBe(180);
  const callCount = tweenCalls.length;

  triggerVars.onEnter(trigger);
  expect(tweenCalls).toHaveLength(callCount);
  expect(openingTween?.kill).not.toHaveBeenCalled();

  triggerVars.onLeaveBack(trigger);
  expect(tweenCalls).toHaveLength(callCount);
  await user.click(screen.getByRole("button", { name: "Outside" }));
  expect(openingTween?.kill).toHaveBeenCalledOnce();
  expect(tweenCalls.at(-1)?.rotationY).toBe(0);
});

it("labels the fields and associates validation errors with the affected field", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  const user = userEvent.setup();
  render(<ContactForm />);

  await user.type(screen.getByRole("textbox", { name: "Name" }), "Daniel");
  const email = screen.getByRole("textbox", { name: "Email" });
  await user.type(email, "invalid");
  expect(screen.getByRole("textbox", { name: "Subject" })).toBeInTheDocument();
  await user.type(screen.getByRole("textbox", { name: "Message" }), "Hello");
  await user.click(screen.getByRole("button", { name: "Submit" }));

  expect(email).toHaveAttribute("aria-invalid", "true");
  expect(email).toHaveAccessibleDescription("Email is invalid");
  expect(screen.getByRole("alert")).toHaveTextContent("Email is invalid");
});

it("removes leading whitespace from every editable field", () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  render(<ContactForm />);

  for (const name of ["Name", "Email", "Subject", "Message"]) {
    const field = screen.getByRole("textbox", { name });
    fireEvent.change(field, { target: { value: "  value" } });
    expect(field).toHaveValue("value");
  }
});

it("preserves repeated spaces while editing and collapses them on submit", () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  vi.mocked(emailjs.sendForm).mockReturnValue(new Promise(() => {}));
  render(<ContactForm />);

  const name = screen.getByRole("textbox", { name: "Name" });
  const email = screen.getByRole("textbox", { name: "Email" });
  const subject = screen.getByRole("textbox", { name: "Subject" });
  const message = screen.getByRole("textbox", { name: "Message" });
  fireEvent.change(name, { target: { value: "First   Last" } });
  fireEvent.change(email, { target: { value: "first@example.com" } });
  fireEvent.change(subject, { target: { value: "Hello   there" } });
  fireEvent.change(message, { target: { value: "Hello" } });

  expect(name).toHaveValue("First   Last");
  expect(subject).toHaveValue("Hello   there");
  const form = name.closest("form");
  expect(form).not.toBeNull();
  if (!form) throw new Error("Contact form was not found.");
  Object.defineProperty(form, "contact_number", {
    configurable: true,
    value: form.elements.namedItem("contact_number"),
  });

  fireEvent.submit(form);

  expect(name).toHaveValue("First Last");
  expect(subject).toHaveValue("Hello there");
  expect(emailjs.sendForm).toHaveBeenCalledOnce();
  expect(vi.mocked(emailjs.sendForm).mock.lastCall?.[2]).toBe(form);
});

it("keeps an unavailable Submit focusable and blocks keyboard and form submission", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  vi.mocked(emailjs.sendForm).mockClear();
  const user = userEvent.setup();
  render(
    <section id={Sections.Contact}>
      <ContactForm />
    </section>,
  );
  const submit = screen.getByRole("button", { name: "Submit" });
  const name = screen.getByRole("textbox", { name: "Name" });
  name.focus();
  await user.keyboard("{Enter}");
  expect(name).toHaveFocus();
  screen.getByRole("textbox", { name: "Message" }).focus();
  await user.tab();

  expect(submit).toHaveFocus();
  expect(submit).toHaveAttribute("aria-disabled", "true");
  expect(submit).not.toBeDisabled();
  await user.keyboard("{Enter} ");
  expect(submit).toHaveFocus();
  const form = submit.closest("form");
  expect(form).not.toBeNull();
  if (!form) throw new Error("Contact form was not found.");
  fireEvent.submit(form);

  expect(emailjs.sendForm).not.toHaveBeenCalled();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("enables Submit when required fields are filled and keeps it focusable while sending", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  vi.mocked(emailjs.sendForm).mockReset().mockReturnValue(new Promise(() => {}));
  const user = userEvent.setup();
  render(
    <section id={Sections.Contact}>
      <ContactForm />
    </section>,
  );
  await user.type(screen.getByRole("textbox", { name: "Name" }), "Daniel");
  await user.type(screen.getByRole("textbox", { name: "Email" }), "daniel@example.com");
  await user.type(screen.getByRole("textbox", { name: "Message" }), "Hello");
  await user.tab();
  const submit = screen.getByRole("button", { name: "Submit" });
  expect(submit).toHaveFocus();
  expect(submit).toHaveAttribute("aria-disabled", "false");
  const form = submit.closest("form");
  expect(form).not.toBeNull();
  if (!form) throw new Error("Contact form was not found.");
  Object.defineProperty(form, "contact_number", {
    configurable: true,
    value: form.elements.namedItem("contact_number"),
  });

  await user.keyboard("{Enter}");
  expect(emailjs.sendForm).toHaveBeenCalledOnce();
  expect(submit).toHaveFocus();
  expect(submit).toHaveAttribute("aria-disabled", "true");
  expect(submit).not.toBeDisabled();
  await user.keyboard("{Enter} ");
  fireEvent.submit(form);
  expect(emailjs.sendForm).toHaveBeenCalledOnce();
  expect(submit).toHaveFocus();
});

it("scrolls Contact into view when tabbing into every form control", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
  const user = userEvent.setup();
  const { container } = render(
    <section id={Sections.Contact}>
      <button>Before form</button>
      <ContactForm />
    </section>,
  );
  const section = container.querySelector("section")!;
  const scroll = vi.spyOn(section, "scrollIntoView");
  screen.getByRole("button", { name: "Before form" }).focus();

  for (const name of ["Name", "Email", "Subject", "Message", "Submit"]) {
    scroll.mockClear();
    await user.tab();
    const control = screen.getByRole(name === "Submit" ? "button" : "textbox", {
      name,
    });
    expect(control).toHaveFocus();
    await waitFor(() => expect(scroll).toHaveBeenCalledOnce());
    expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  }

  scroll.mockClear();
  await user.tab({ shift: true });
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveFocus();
  await waitFor(() =>
    expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" }),
  );
});

it("uses instant scrolling for reduced motion and does not scroll on pointer focus", async () => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  const user = userEvent.setup();
  const { container } = render(
    <section id={Sections.Contact}>
      <button>Before form</button>
      <ContactForm />
    </section>,
  );
  const section = container.querySelector("section")!;
  const scroll = vi.spyOn(section, "scrollIntoView");

  await user.click(screen.getByRole("textbox", { name: "Name" }));
  expect(scroll).not.toHaveBeenCalled();

  screen.getByRole("button", { name: "Before form" }).focus();
  await user.tab();
  await waitFor(() =>
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant", block: "start" }),
  );
});

it.each([
  { y: 760, scrollY: 0, expectedTop: 208 },
  { y: 60, scrollY: 200, expectedTop: 180 },
])("keeps the focused control visible when alignment would hide it", async ({ y, scrollY, expectedTop }) => {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
  vi.stubGlobal("innerHeight", 600);
  vi.stubGlobal("scrollY", scrollY);
  vi.mocked(window.scrollTo).mockClear();
  const user = userEvent.setup();
  const { container } = render(
    <section id={Sections.Contact} style={{ scrollMarginTop: "72px" }}>
      <button>Before form</button>
      <ContactForm />
    </section>,
  );
  const section = container.querySelector("section")!;
  vi.spyOn(section, "getBoundingClientRect").mockReturnValue(
    DOMRect.fromRect({ y: 100, height: 900 }),
  );
  const input = screen.getByRole("textbox", { name: "Name" });
  vi.spyOn(input, "getBoundingClientRect").mockReturnValue(
    DOMRect.fromRect({ y, height: 40 }),
  );
  screen.getByRole("button", { name: "Before form" }).focus();
  await user.tab();

  await waitFor(() =>
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: expectedTop,
      behavior: "instant",
    }),
  );
  expect(input).toHaveFocus();
});
