import type { Listing } from "./types";

const demoSource = "Ireland Home Finder demo data";

export const demoListings: Listing[] = [
  { id: "dublin-rent-1", title: "Riverside Apartment", city: "Dublin", tenure: "rent", price: 2200, bedrooms: 2, availableFrom: "2026-09-01", furnished: true, petsAllowed: true, sourceName: demoSource, sourceUrl: "https://example.com/demo/dublin-rent-1" },
  { id: "dublin-rent-2", title: "Grand Canal Townhome", city: "Dublin", tenure: "rent", price: 2800, bedrooms: 3, availableFrom: "2026-08-15", furnished: true, petsAllowed: false, sourceName: demoSource, sourceUrl: "https://example.com/demo/dublin-rent-2" },
  { id: "cork-rent-1", title: "Shandon Garden Flat", city: "Cork", tenure: "rent", price: 2100, bedrooms: 2, availableFrom: "2026-09-15", furnished: true, petsAllowed: true, sourceName: demoSource, sourceUrl: "https://example.com/demo/cork-rent-1" },
  { id: "cork-rent-2", title: "Marina Studio", city: "Cork", tenure: "rent", price: 1550, bedrooms: 1, availableFrom: "2026-09-01", furnished: false, petsAllowed: true, sourceName: demoSource, sourceUrl: "https://example.com/demo/cork-rent-2" },
  { id: "galway-buy-1", title: "Salthill Family Home", city: "Galway", tenure: "buy", price: 445000, bedrooms: 3, availableFrom: "2026-10-01", furnished: false, petsAllowed: true, sourceName: demoSource, sourceUrl: "https://example.com/demo/galway-buy-1" },
  { id: "limerick-rent-1", title: "Milk Market Terrace", city: "Limerick", tenure: "rent", price: 1450, bedrooms: 2, availableFrom: "2026-09-01", furnished: false, petsAllowed: false, sourceName: demoSource, sourceUrl: "https://example.com/demo/limerick-rent-1" },
  { id: "limerick-buy-1", title: "Riverbank Cottage", city: "Limerick", tenure: "buy", price: 310000, bedrooms: 3, availableFrom: "2026-10-15", furnished: false, petsAllowed: true, sourceName: demoSource, sourceUrl: "https://example.com/demo/limerick-buy-1" },
];
