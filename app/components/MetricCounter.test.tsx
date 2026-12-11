import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MetricCounter } from "./MetricCounter";

describe("MetricCounter", () => {
  // matchMedia is stubbed to prefers-reduced-motion in vitest.setup.ts,
  // so the counter renders its final value immediately (no animation).
  it("renders the final value with suffix when motion is reduced", () => {
    render(<MetricCounter value={100} suffix="%" />);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("renders without a suffix by default", () => {
    render(<MetricCounter value={8} />);
    expect(screen.getByText("8")).toBeInTheDocument();
  });
});
