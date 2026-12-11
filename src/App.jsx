import { useState, useEffect } from "react";
import { BUSES, demoBookings } from "./data.js";
import { takenSeats, seatName, SEATS } from "./seatUtils.js";
import SearchBar from "./components/SearchBar.jsx";
import BusList from "./components/BusList.jsx";
import SeatGrid from "./components/SeatGrid.jsx";
import BookingForm from "./components/BookingForm.jsx";
import MyBookings from "./components/MyBookings.jsx";

const now = new Date();
const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function App() {
  const [search, setSearch] = useState({ from: "Bangalore", to: "Mysore", date: today });
  const [results, setResults] = useState(BUSES.filter((b) => b.from === "Bangalore" && b.to === "Mysore"));
  const [bus, setBus] = useState(BUSES[0]);
  const [selected, setSelected] = useState([]);
  const [ticket, setTicket] = useState(null);
  const [bookings, setBookings] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("bookings") || "[]");
    return saved.length ? saved : demoBookings(today);
  });

  function resetDemo() {
    setBookings(demoBookings(today));
    setSearch({ from: "Bangalore", to: "Mysore", date: today });
    setResults(BUSES.filter((b) => b.from === "Bangalore" && b.to === "Mysore"));
    setBus(BUSES[0]);
    setSelected([]);
    setTicket(null);
  }

  useEffect(() => localStorage.setItem("bookings", JSON.stringify(bookings)), [bookings]);

  const taken = bus ? takenSeats(bookings, bus.id, search.date) : [];
  const seatsLeft = (b) => takenSeats(bookings, b.id, search.date).filter((t) => !t).length;

  function doSearch() {
    const f = search.from.trim().toLowerCase();
    const t = search.to.trim().toLowerCase();
    setResults(BUSES.filter((b) => b.from.toLowerCase().includes(f) && b.to.toLowerCase().includes(t)));
    setBus(null);
    setSelected([]);
    setTicket(null);
  }

  function chooseBus(b) {
    setBus(b);
    setSelected([]);
    setTicket(null);
  }

  function toggleSeat(i) {
    if (taken[i]) return;
    setSelected(selected.includes(i) ? selected.filter((s) => s !== i) : [...selected, i]);
  }

  // Returns an error message, or null on success
  function book(name, phone) {
    if (selected.length === 0) return "Please select at least one seat.";
    if (!name.trim()) return "Please enter the passenger name.";
    if (!/^\d{10}$/.test(phone)) return "Phone number must be exactly 10 digits.";
    if (selected.some((i) => taken[i])) return "A seat was already taken, so nothing was booked.";
    const booking = {
      id: Date.now(),
      busId: bus.id,
      date: search.date,
      name: name.trim(),
      phone,
      seats: [...selected].sort((a, b) => a - b),
    };
    setBookings([...bookings, booking]);
    setTicket(booking);
    setSelected([]);
    return null;
  }

  const ticketBus = ticket && BUSES.find((b) => b.id === ticket.busId);

  return (
    <>
      <header>
        <h1>🚌 Bus Seat Reservation</h1>
        <p>Search, pick your seats and book in seconds</p>
        <button className="btn demo" onClick={resetDemo}>Reset demo data</button>
      </header>
      <main>
        <SearchBar search={search} setSearch={setSearch} onSearch={doSearch} />

        {results && <BusList buses={results} seatsLeft={seatsLeft} selectedId={bus?.id} onSelect={chooseBus} />}

        {ticket && (
          <div className="card ticket">
            <h2>✅ Ticket confirmed</h2>
            <p><strong>{ticket.name}</strong> ({ticket.phone})</p>
            <p>{ticketBus.name}: {ticketBus.from} → {ticketBus.to}</p>
            <p>{ticket.date} at {ticketBus.time} · Seats {ticket.seats.map(seatName).join(", ")}</p>
            <p><strong>Total paid: Rs {ticket.seats.length * ticketBus.fare}</strong></p>
          </div>
        )}

        {bus && (
          <div className="grid">
            <SeatGrid bus={bus} date={search.date} taken={taken} selected={selected} onToggle={toggleSeat} />
            <BookingForm
              fare={bus.fare}
              selected={selected}
              taken={taken}
              setSelected={setSelected}
              onBook={book}
              seatsLeft={SEATS - taken.filter(Boolean).length}
            />
          </div>
        )}

        <MyBookings bookings={bookings} onCancel={(id) => setBookings(bookings.filter((b) => b.id !== id))} />
      </main>
    </>
  );
}
