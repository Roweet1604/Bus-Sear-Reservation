import { useState } from "react";
import { findTogether, seatName } from "../seatUtils.js";

export default function BookingForm({ fare, selected, taken, setSelected, onBook, seatsLeft }) {
  const [k, setK] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  function find() {
    const start = findTogether(taken, k);
    if (start === -1) return setMsg(`No row has ${k} free seats together.`);
    const seats = Array.from({ length: k }, (_, j) => start + j);
    setSelected(seats);
    setMsg(`Found ${k} seats together: ${seats.map(seatName).join(", ")}.`);
  }

  function submit() {
    const error = onBook(name, phone);
    setMsg(error || "");
    if (!error) {
      setName("");
      setPhone("");
    }
  }

  return (
    <div className="card">
      <h2>Book seats</h2>
      <p className="muted">{seatsLeft} seats left</p>

      <label>Find seats together</label>
      <div className="row">
        <select value={k} onChange={(e) => setK(Number(e.target.value))}>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} seat{n > 1 ? "s" : ""}</option>)}
        </select>
        <button className="btn" onClick={find}>Find</button>
      </div>

      <label>Passenger name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      <label>Phone</label>
      <input
        value={phone}
        maxLength={10}
        inputMode="numeric"
        placeholder="10 digits"
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
      />

      <div className="total">
        Seats: {selected.length ? [...selected].sort((a, b) => a - b).map(seatName).join(", ") : "none"}
        <br />
        <strong>Total fare: Rs {selected.length * fare}</strong>
      </div>
      <button className="btn full" onClick={submit}>Book now</button>
      {msg && <div className="msg">{msg}</div>}
    </div>
  );
}
