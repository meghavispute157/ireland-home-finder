import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ResultsPanel } from "./results-panel";

describe("ResultsPanel", () => {
  it("shows a recommendation's source, reasons, and trade-offs", () => {
    render(
      <ResultsPanel
        results={[
          {
            score: 92,
            reasons: ["Within your monthly rent budget", "Pet-friendly"],
            tradeOffs: ["One fewer bedroom than preferred"],
            listing: {
              id: "demo-1",
              title: "Riverside Apartment",
              city: "Dublin",
              tenure: "rent",
              price: 2200,
              bedrooms: 1,
              availableFrom: "2026-09-01",
              furnished: true,
              petsAllowed: true,
              sourceName: "Ireland Home Finder demo data",
              sourceUrl: "https://example.com/demo-1",
            },
          },
        ]}
        onReset={vi.fn()}
      />,
    );

    expect(screen.getByText(/riverside apartment/i)).toBeInTheDocument();
    expect(screen.getByText(/within your monthly rent budget/i)).toBeInTheDocument();
    expect(screen.getByText(/one fewer bedroom than preferred/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view listing source/i })).toHaveAttribute(
      "href",
      "https://example.com/demo-1",
    );
  });

  it("explains when no homes meet the hard requirements", () => {
    render(<ResultsPanel results={[]} onReset={vi.fn()} />);

    expect(screen.getByText(/no demo homes match/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /adjust your search/i })).toBeInTheDocument();
  });
});
