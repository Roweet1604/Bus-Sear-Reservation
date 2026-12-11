import { useState } from "react";

export default function BusList({ buses, seatsLeft, selectedId, onSelect }) {
  const [sortBy, setSortBy] = useState("time");
  const sorted = [...buses].sort((a, b) =>
    sortBy === "fare" ? a.fare - b.fare : a.time.localeCompare(b.time)
  );

  return (
    <div className="card">
      <div className="card-head">
        <h2>Buses</h2>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="time">Sort by time</option>
          <option value="fare">Sort by fare</option>
        </select>
      </div>
      {sorted.length === 0 ? (
        <p className="muted">No buses found</p>
      ) : (
        sorted.map((b) => (
          <button
            key={b.id}
            className={"bus-item" + (b.id === selectedId ? " active" : "")}
            onClick={() => onSelect(b)}
          >
            <span>
              <strong>{b.name}</strong>
              <br />
              <span className="muted">{b.from} → {b.to} · {b.time} · {seatsLeft(b)} seats left</span>
            </span>
            <strong>Rs {b.fare}</strong>
          </button>
        ))
      )}
    </div>
  );
}
