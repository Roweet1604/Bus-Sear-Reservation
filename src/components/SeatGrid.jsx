import { Fragment } from "react";
import { seatName, PER_ROW } from "../seatUtils.js";

export default function SeatGrid({ bus, date, taken, selected, onToggle }) {
  return (
    <div className="card">
      <h2>{bus.from} → {bus.to}</h2>
      <p className="muted">{bus.name} · {date} · {bus.time}</p>
      <div className="bus">
        <div className="front">FRONT 🛞</div>
        <div className="seats">
          {taken.map((isTaken, i) => (
            <Fragment key={i}>
              {i % PER_ROW === 2 && <div />}
              <button
                className={"seat" + (isTaken ? " taken" : selected.includes(i) ? " selected" : "")}
                onClick={() => onToggle(i)}
              >
                {seatName(i)}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div className="legend">
        <span><i className="dot" />Free</span>
        <span><i className="dot sel" />Selected</span>
        <span><i className="dot tak" />Taken</span>
      </div>
    </div>
  );
}
