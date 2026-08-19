import type { Listing, Recommendation, SearchCriteria } from "./types";

const normalizeCity = (city: string) => city.trim().toLocaleLowerCase("en-IE");

function describeBedrooms(listing: Listing, requested: number, reasons: string[], tradeOffs: string[]) {
  if (listing.bedrooms >= requested) {
    reasons.push(`Meets your ${requested}-bedroom preference`);
    return 18;
  }

  const difference = requested - listing.bedrooms;
  tradeOffs.push(difference === 1 ? "One fewer bedroom than preferred" : `${difference} fewer bedrooms than preferred`);
  return -8 * difference;
}

function scoreListing(listing: Listing, criteria: SearchCriteria): Omit<Recommendation, "listing"> {
  const reasons = ["Matches your city and housing type", criteria.tenure === "rent" ? "Within your monthly rent budget" : "Within your purchase budget", `Available by ${criteria.startingDate}`];
  const tradeOffs: string[] = [];
  const budgetHeadroom = Math.max(0, criteria.budget - listing.price) / criteria.budget;
  let score = 60 + Math.min(15, Math.round(budgetHeadroom * 30));

  if (criteria.bedrooms) score += describeBedrooms(listing, criteria.bedrooms, reasons, tradeOffs);
  if (criteria.petsAllowed) {
    if (listing.petsAllowed) { reasons.push("Pet-friendly"); score += 10; }
    else tradeOffs.push("Pets are not listed as allowed");
  }
  if (criteria.furnished) {
    if (listing.furnished) { reasons.push("Furnished"); score += 8; }
    else tradeOffs.push("Not furnished");
  }

  return { score, reasons, tradeOffs };
}

export function findSuitableHomes(criteria: SearchCriteria, listings: Listing[]): Recommendation[] {
  const targetCity = normalizeCity(criteria.city);
  return listings
    .filter((listing) => listing.tenure === criteria.tenure)
    .filter((listing) => normalizeCity(listing.city) === targetCity)
    .filter((listing) => listing.availableFrom <= criteria.startingDate)
    .filter((listing) => listing.price <= criteria.budget)
    .map((listing) => ({ listing, ...scoreListing(listing, criteria) }))
    .sort((a, b) => b.score - a.score || a.listing.price - b.listing.price);
}
