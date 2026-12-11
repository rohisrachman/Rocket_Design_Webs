import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());

// jsdom lacks matchMedia — components read prefers-reduced-motion.
// Default to "reduced" so animation effects resolve synchronously in tests.
window.matchMedia = vi.fn().mockImplementation((query: string) => ({
  matches: query.includes("reduce"),
  media: query,
  onchange: null,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn()
}));

// jsdom lacks IntersectionObserver — used by scroll-reveal components.
// vi.stubGlobal keeps this type-safe without an `as`/@ts-expect-error cast.
class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly scrollMargin = "";
  readonly thresholds: ReadonlyArray<number> = [];
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn((): IntersectionObserverEntry[] => []);
}
vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
