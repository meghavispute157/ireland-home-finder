export type Tenure = "rent" | "buy";

export type SearchCriteria = {
  tenure: Tenure;
  city: string;
  startingDate: string;
  budget: number;
  bedrooms?: number;
  petsAllowed?: boolean;
  furnished?: boolean;
};

export type Listing = {
  id: string;
  title: string;
  city: string;
  tenure: Tenure;
  price: number;
  bedrooms: number;
  availableFrom: string;
  furnished: boolean;
  petsAllowed: boolean;
  sourceName: string;
  sourceUrl: string;
};

export type Recommendation = {
  listing: Listing;
  score: number;
  reasons: string[];
  tradeOffs: string[];
};
