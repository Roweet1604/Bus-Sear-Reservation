export const SEATS = 40;
export const PER_ROW = 4;

export const seatName = (i) => Math.floor(i / PER_ROW) + 1 + "ABCD"[i % PER_ROW];

// Array of 40 booleans: true = taken, for one bus on one date
export function takenSeats(bookings, busId, date) {
  const taken = Array(SEATS).fill(false);
  bookings
    .filter((b) => b.busId === busId && b.date === date)
    .forEach((b) => b.seats.forEach((s) => (taken[s] = true)));
  return taken;
}

// O(n) sliding window: first k free seats side by side in one row, or -1
export function findTogether(taken, k) {
  let free = 0;
  for (let i = 0; i < SEATS; i++) {
    if (!taken[i]) free++; // seat enters the window
    if (i >= k && !taken[i - k]) free--; // seat leaves the window
    const start = i - k + 1;
    if (start >= 0 && free === k && Math.floor(start / PER_ROW) === Math.floor(i / PER_ROW)) {
      return start;
    }
  }
  return -1;
}
