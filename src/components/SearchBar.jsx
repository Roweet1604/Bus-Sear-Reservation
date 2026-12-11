import { CITIES } from "../data.js";

export default function SearchBar({ search, setSearch, onSearch }) {
  const set = (key) => (e) => setSearch({ ...search, [key]: e.target.value });
  const swap = () => setSearch({ ...search, from: search.to, to: search.from });

  return (
    <div className="card">
      <h2>Search buses</h2>
      <datalist id="cities">
        {CITIES.map((c) => <option key={c} value={c} />)}
      </datalist>
      <div className="row">
        <div>
          <label>From</label>
          <input list="cities" value={search.from} onChange={set("from")} placeholder="From city" />
        </div>
        <button className="btn swap" onClick={swap} title="Swap cities">⇄</button>
        <div>
          <label>To</label>
          <input list="cities" value={search.to} onChange={set("to")} placeholder="To city" />
        </div>
        <div>
          <label>Date</label>
          <input type="date" value={search.date} onChange={set("date")} />
        </div>
        <button className="btn" onClick={onSearch}>Search</button>
      </div>
    </div>
  );
}
