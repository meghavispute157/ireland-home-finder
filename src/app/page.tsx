"use client";

import { useState } from "react";
import { ResultsPanel } from "@/components/results-panel";
import { SearchForm, type SearchFormCriteria } from "@/components/search-form";
import { demoListings } from "@/lib/listings";
import { findSuitableHomes } from "@/lib/search";
import type { Recommendation } from "@/lib/types";

export default function Home() {
  const [results, setResults] = useState<Recommendation[] | null>(null);

  function search(criteria: SearchFormCriteria) {
    setResults(findSuitableHomes(criteria, demoListings));
  }

  function reset() {
    setResults(null);
  }

  return (
    <main>
      <header className="hero">
        <div className="shell">
          <p className="eyebrow">Ireland Home Finder</p>
          <h1>A clearer way to find a home in Ireland.</h1>
          <p>
            Describe the home you need and get transparent recommendations. This open-source MVP
            uses fictional demo homes while we prepare approved property-data integrations.
          </p>
        </div>
      </header>

      <div className="shell search-layout">
        <SearchForm onSearch={search} />
        <div>
          {results === null ? (
            <section className="empty-state">
              <h2>Your guided search starts here</h2>
              <p>
                Tell the assistant whether you want to rent or buy, where you want to live, when
                you need the home, and what you can afford. We will only show homes that meet the
                non-negotiable details.
              </p>
              <p className="notice">
                Human control matters: future agent actions such as contacting a provider or
                sharing personal information will always require your explicit approval.
              </p>
            </section>
          ) : (
            <ResultsPanel results={results} onReset={reset} />
          )}
        </div>
      </div>
    </main>
  );
}
