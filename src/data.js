export const BUSES = [
  { id: 1, name: "Karnataka Express", from: "Bangalore", to: "Mysore",    time: "07:00", fare: 300 },
  { id: 2, name: "Royal Rider",       from: "Bangalore", to: "Mysore",    time: "14:30", fare: 350 },
  { id: 3, name: "Coastal Travels",   from: "Bangalore", to: "Chennai",   time: "21:30", fare: 650 },
  { id: 4, name: "Night Star",        from: "Bangalore", to: "Chennai",   time: "06:15", fare: 700 },
  { id: 5, name: "Beach Line",        from: "Bangalore", to: "Goa",       time: "20:00", fare: 1200 },
  { id: 6, name: "Deccan Sleeper",    from: "Bangalore", to: "Hyderabad", time: "22:00", fare: 950 },
  { id: 7, name: "Western Cruiser",   from: "Bangalore", to: "Mumbai",    time: "18:00", fare: 1500 },
  { id: 8, name: "City Link",         from: "Mysore",    to: "Bangalore", time: "08:00", fare: 300 },
  { id: 9, name: "Marina Express",    from: "Chennai",   to: "Bangalore", time: "22:30", fare: 650 },
];

// Demo bookings so the seat map already has taken seats to show
export function demoBookings(date) {
  const b = (id, busId, name, phone, seats) => ({ id, busId, date, name, phone, seats });
  return [
    b(1, 1, "Ravi Kumar",   "9876543210", [0, 1, 2, 3]),     // row 1 full
    b(2, 1, "Priya Sharma", "9845012345", [5, 6]),           // row 2 partly taken
    b(3, 1, "Arjun Rao",    "9900112233", [9, 12, 13, 18]),
    b(4, 3, "Meena Iyer",   "9123456780", [4, 5, 6, 7, 20, 21]),
    b(5, 5, "Rahul Naik",   "9988776655", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14, 15]),
    b(6, 7, "Sneha Patil",  "9090909090", [16, 17, 18]),
  ];
}

export const CITIES = [...new Set(BUSES.flatMap((b) => [b.from, b.to]))].sort();
