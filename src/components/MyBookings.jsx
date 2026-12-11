import { BUSES } from "../data.js";
import { seatName } from "../seatUtils.js";

export default function MyBookings({ bookings, onCancel }) {
  return (
    <div className="card">
      <h2>My bookings</h2>
      {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
      {bookings.map((b) => {
        const bus = BUSES.find((x) => x.id === b.busId);
        return (
          <div key={b.id} className="booking">
            <div>
              <strong>{b.name}</strong> ({b.phone})
              <br />
              {bus.from} → {bus.to} · {b.date} {bus.time} · Seats {b.seats.map(seatName).join(", ")} · Rs{" "}
              {b.seats.length * bus.fare}
            </div>
            <button className="btn red" onClick={() => onCancel(b.id)}>Cancel</button>
          </div>
        );
      })}
    </div>
  );
}
