import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SearchForm } from "./search-form";

describe("SearchForm", () => {
  it("requires an explicit rent or buy choice before searching", () => {
    const onSearch = vi.fn();
    render(<SearchForm onSearch={onSearch} />);

    fireEvent.change(screen.getByLabelText(/city or area/i), { target: { value: "Dublin" } });
    fireEvent.change(screen.getByLabelText(/starting date/i), { target: { value: "2026-10-01" } });
    fireEvent.change(screen.getByLabelText(/maximum budget/i), { target: { value: "2400" } });

    expect(screen.getByRole("button", { name: /find suitable homes/i })).toBeDisabled();
  });

  it("does not submit until the required agent interview fields are complete", () => {
    const onSearch = vi.fn();
    render(<SearchForm onSearch={onSearch} />);

    const submit = screen.getByRole("button", { name: /find suitable homes/i });
    expect(submit).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/city or area/i), { target: { value: "Dublin" } });
    fireEvent.change(screen.getByLabelText(/starting date/i), { target: { value: "2026-10-01" } });
    fireEvent.click(screen.getByLabelText(/^rent$/i));
    fireEvent.change(screen.getByLabelText(/maximum monthly rent/i), { target: { value: "2400" } });
    fireEvent.click(submit);

    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({
      tenure: "rent",
      city: "Dublin",
      startingDate: "2026-10-01",
      budget: 2400,
    }));
  });

  it("changes the budget label when the user chooses to buy", () => {
    render(<SearchForm onSearch={vi.fn()} />);

    fireEvent.click(screen.getByLabelText(/buy/i));

    expect(screen.getByLabelText(/maximum purchase budget/i)).toBeInTheDocument();
  });
});
