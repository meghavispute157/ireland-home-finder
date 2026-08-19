import { describe, expect, it } from "vitest";
import { demoListings } from "./listings";
import { findSuitableHomes } from "./search";

describe("findSuitableHomes", () => {
  it("filters rentals by normalized city, availability, and maximum monthly rent", () => {
    const results = findSuitableHomes(
      { tenure: "rent", city: " dUbLiN ", startingDate: "2026-10-01", budget: 2400 },
      demoListings,
    );

    expect(results.map((result) => result.listing.id)).toEqual(["dublin-rent-1"]);
    expect(results[0].reasons).toContain("Within your monthly rent budget");
  });

  it("uses purchase budget rather than monthly rent when buying", () => {
    const results = findSuitableHomes(
      { tenure: "buy", city: "Galway", startingDate: "2026-11-01", budget: 460000 },
      demoListings,
    );

    expect(results).toHaveLength(1);
    expect(results[0].listing.id).toBe("galway-buy-1");
    expect(results[0].reasons).toContain("Within your purchase budget");
  });

  it("prioritizes homes matching optional preferences and names trade-offs", () => {
    const results = findSuitableHomes(
      { tenure: "rent", city: "Cork", startingDate: "2026-10-01", budget: 2200, bedrooms: 2, petsAllowed: true, furnished: true },
      demoListings,
    );

    expect(results).toHaveLength(2);
    expect(results[0].listing.id).toBe("cork-rent-1");
    expect(results[0].reasons).toContain("Pet-friendly");
    expect(results[1].tradeOffs).toContain("Not furnished");
  });

  it("returns no results when a hard constraint is not met", () => {
    expect(findSuitableHomes({ tenure: "rent", city: "Limerick", startingDate: "2026-09-01", budget: 1000 }, demoListings)).toEqual([]);
  });
});
