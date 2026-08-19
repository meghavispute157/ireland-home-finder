export type DisplayRecommendation = {
  score: number;
  reasons: string[];
  tradeOffs: string[];
  listing: {
    id: string;
    title: string;
    city: string;
    tenure: "rent" | "buy";
    price: number;
    bedrooms: number;
    availableFrom: string;
    furnished: boolean;
    petsAllowed: boolean;
    sourceName: string;
    sourceUrl: string;
  };
};

type ResultsPanelProps = {
  results: DisplayRecommendation[];
  onReset: () => void;
};

function formatPrice(price: number, tenure: "rent" | "buy") {
  return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price) + (tenure === "rent" ? " / month" : "");
}

export function ResultsPanel({ results, onReset }: ResultsPanelProps) {
  if (results.length === 0) {
    return <section className="empty-state" aria-live="polite"><h2>No demo homes match those hard requirements.</h2><p>Try expanding your area, date, or budget. The homes in this MVP are fictional demo data only.</p><button className="secondary-button" onClick={onReset}>Adjust your search</button></section>;
  }

  return <section aria-live="polite"><div className="results-header"><div><p className="eyebrow">Transparent matches</p><h2>{results.length} suitable demo home{results.length === 1 ? "" : "s"}</h2></div><button className="secondary-button" onClick={onReset}>Start a new search</button></div><div className="notice">Demo data only — no live property availability is being claimed. Always confirm information with the original provider.</div><div className="results-grid">{results.map(({ listing, reasons, tradeOffs }) => <article className="result-card" key={listing.id}><p className="eyebrow">{listing.city} · {listing.tenure === "rent" ? "Rental" : "For sale"}</p><h3>{listing.title}</h3><p className="price">{formatPrice(listing.price, listing.tenure)}</p><p className="metadata">{listing.bedrooms} bedroom{listing.bedrooms === 1 ? "" : "s"} · Available {listing.availableFrom}</p><div className="tags">{listing.furnished && <span className="tag">Furnished</span>}{listing.petsAllowed && <span className="tag">Pet-friendly</span>}</div><div className="explanation"><strong>Why it fits</strong><ul>{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>{tradeOffs.length > 0 && <><strong style={{ display: "block", marginTop: ".75rem" }}>Trade-offs</strong><ul>{tradeOffs.map((tradeOff) => <li key={tradeOff}>{tradeOff}</li>)}</ul></>}</div><p className="helper">Source: {listing.sourceName}</p><a className="result-link" href={listing.sourceUrl} target="_blank" rel="noreferrer">View listing source</a></article>)}</div></section>;
}
