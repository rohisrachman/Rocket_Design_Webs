import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./ContactForm";

const services = ["Data Processing", "Machine Learning"];

describe("ContactForm", () => {
  beforeEach(() => {
    // onSubmit navigates via window.location.href — stub it so jsdom doesn't throw.
    Object.defineProperty(window, "location", {
      writable: true,
      value: { href: "" }
    });
  });

  it("renders all fields and the service options", () => {
    render(<ContactForm services={services} />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/working on/i)).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Machine Learning" })).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm services={services} />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a service/i)).toBeInTheDocument();
  });

  it("rejects an invalid email format", async () => {
    const user = userEvent.setup();
    render(<ContactForm services={services} />);

    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument();
  });

  it("submits valid data and shows the success state", async () => {
    const user = userEvent.setup();
    render(<ContactForm services={services} />);

    await user.type(screen.getByLabelText(/name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");
    await user.type(
      screen.getByLabelText(/working on/i),
      "We need a churn prediction dashboard for Q3."
    );
    await user.selectOptions(screen.getByLabelText(/service/i), "Machine Learning");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() =>
      expect(screen.getByText(/your draft is ready/i)).toBeInTheDocument()
    );
    expect(window.location.href).toContain("mailto:hello@therocketdesign.com");
    expect(window.location.href).toContain("Machine%20Learning");
  });
});
