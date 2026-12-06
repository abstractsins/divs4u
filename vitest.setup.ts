import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom does not implement scrollIntoView or scrollTo.
Element.prototype.scrollIntoView = vi.fn();
window.scrollTo = vi.fn();
