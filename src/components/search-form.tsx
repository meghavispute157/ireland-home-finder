"use client";

import { FormEvent, useState } from "react";

export type SearchFormCriteria = {
  tenure: "rent" | "buy";
  city: string;
  startingDate: string;
  budget: number;
  bedrooms?: number;
  petsAllowed?: boolean;
  furnished?: boolean;
};

type SearchFormProps = {
  onSearch: (criteria: SearchFormCriteria) => void;
};

export function SearchForm({ onSearch }: SearchFormProps) {
  const [tenure, setTenure] = useState<SearchFormCriteria["tenure"] | null>(null);
  const [city, setCity] = useState("");
  const [startingDate, setStartingDate] = useState("");
  const [budget, setBudget] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [petsAllowed, setPetsAllowed] = useState(false);
  const [furnished, setFurnished] = useState(false);

  const budgetLabel = tenure === "rent" ? "Maximum monthly rent (€)" : tenure === "buy" ? "Maximum purchase budget (€)" : "Maximum budget (€)";
  const canSubmit = tenure !== null && city.trim().length > 0 && startingDate.length > 0 && Number(budget) > 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || tenure === null) return;

    onSearch({
      tenure,
      city: city.trim(),
      startingDate,
      budget: Number(budget),
      ...(bedrooms ? { bedrooms: Number(bedrooms) } : {}),
      ...(petsAllowed ? { petsAllowed: true } : {}),
      ...(furnished ? { furnished: true } : {}),
    });
  }

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <p className="eyebrow">Search assistant</p>
      <h2>Tell us what home would suit you.</h2>
      <p className="helper">We ask the essential details before searching, then explain each recommendation.</p>

      <div className="form-grid">
        <fieldset className="field">
          <legend>Are you looking to rent or buy?</legend>
          <div className="choice-row">
            <label className="choice"><input type="radio" name="tenure" value="rent" checked={tenure === "rent"} onChange={() => setTenure("rent")} /> Rent</label>
            <label className="choice"><input type="radio" name="tenure" value="buy" checked={tenure === "buy"} onChange={() => setTenure("buy")} /> Buy</label>
          </div>
        </fieldset>

        <div className="field"><label htmlFor="city">City or area in Ireland</label><input id="city" value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g. Dublin" required /></div>
        <div className="field"><label htmlFor="starting-date">Starting date</label><input id="starting-date" type="date" value={startingDate} onChange={(event) => setStartingDate(event.target.value)} required /></div>
        <div className="field"><label htmlFor="budget">{budgetLabel}</label><input id="budget" type="number" min="1" step="1" value={budget} onChange={(event) => setBudget(event.target.value)} placeholder={tenure === "rent" ? "e.g. 2400" : "e.g. 450000"} required /></div>
        <div className="field"><label htmlFor="bedrooms">Minimum bedrooms <span className="helper">(optional)</span></label><input id="bedrooms" type="number" min="1" max="12" value={bedrooms} onChange={(event) => setBedrooms(event.target.value)} /></div>
      </div>

      <div className="choice-row" style={{ marginTop: "1rem" }}>
        <label className="choice"><input type="checkbox" checked={petsAllowed} onChange={(event) => setPetsAllowed(event.target.checked)} /> Pet-friendly</label>
        <label className="choice"><input type="checkbox" checked={furnished} onChange={(event) => setFurnished(event.target.checked)} /> Furnished</label>
      </div>

      <div className="actions"><button className="primary-button" type="submit" disabled={!canSubmit}>Find suitable homes</button></div>
      {!canSubmit && <p className="error" role="status">Choose rent or buy, city or area, starting date, and a budget to search.</p>}
    </form>
  );
}
