import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RocketWorkspace } from "./RocketWorkspace";

describe("RocketWorkspace", () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("renders all 7 updated packages and their explicit sub-packages without personal photos", () => {
    const { container } = render(<RocketWorkspace />);

    const expectedPackages = [
      "Pitch Deck",
      "Machine Learning",
      "Dashboard & Data Management",
      "Brand Consulting",
      "Web Development",
      "Motion Graphic Animation",
      "Infographic & Report"
    ];

    for (const pkg of expectedPackages) {
      expect(screen.getAllByText(pkg).length).toBeGreaterThan(0);
    }

    const expectedSubPackages = [
      "Web Dashboard",
      "Dashboard Excel",
      "Data Analyst",
      "Banner",
      "Flyer",
      "Compro",
      "Company Web",
      "Portofolio Web",
      "Wedding Web"
    ];

    for (const sub of expectedSubPackages) {
      expect(screen.getAllByText(sub).length).toBeGreaterThan(0);
    }

    // Ensure no personal portrait images exist
    expect(container.querySelector('img[src*="profile"]')).toBeNull();
  });

  it("filters packages by category and switches sub-packages in spotlight", async () => {
    const user = userEvent.setup();
    render(<RocketWorkspace />);

    const servicesSection = document.getElementById("services")!;
    const pkgTablist = within(servicesSection).getByRole("tablist", {
      name: /filter service packages by discipline/i
    });
    const digitalTab = within(pkgTablist).getByRole("tab", { name: /digital product/i });
    await user.click(digitalTab);

    const weddingTab = await within(servicesSection).findByRole("button", {
      name: "Wedding Web"
    });
    await user.click(weddingTab);
    expect(
      await within(servicesSection).findByText(/bespoke digital wedding invitation websites/i)
    ).toBeInTheDocument();
  });

  it("transfers a configured Scope Builder blueprint directly into ContactForm", async () => {
    const user = userEvent.setup();
    render(<RocketWorkspace />);

    await user.click(screen.getByRole("button", { name: /send blueprint to contact brief/i }));

    expect(
      screen.getByText(/package & scope details pre-filled for you/i)
    ).toBeInTheDocument();

    const textarea = screen.getByLabelText(/what are you working on/i) as HTMLTextAreaElement;
    expect(textarea.value).toContain("Project Scope Blueprint:");
    expect(textarea.value).toContain("Dashboard & Data Management");
  });
});
