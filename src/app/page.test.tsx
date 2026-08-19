import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("turns the guided interview into transparent home recommendations", () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText(/city or area/i), { target: { value: "Dublin" } });
    fireEvent.change(screen.getByLabelText(/starting date/i), { target: { value: "2026-10-01" } });
    fireEvent.click(screen.getByLabelText(/^rent$/i));
    fireEvent.change(screen.getByLabelText(/maximum monthly rent/i), { target: { value: "2400" } });
    fireEvent.click(screen.getByRole("button", { name: /find suitable homes/i }));

    expect(screen.getByText(/riverside apartment/i)).toBeInTheDocument();
    expect(screen.getByText(/demo data only/i)).toBeInTheDocument();
  });
});
