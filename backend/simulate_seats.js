import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Missing Supabase configuration.");
  process.exit(1);
}

const supabase = createClient(url, key);

const physicalSeats = new Set([
  "HALE-201",
  "HALE-202",
  "HALE-203"
]);

const simulatedSeats = Array.from(
  { length: 35 },
  (_, index) => `HALE-${201 + index}`
).filter((seat) => !physicalSeats.has(seat));

async function simulateSeat() {
  const seatId =
    simulatedSeats[Math.floor(Math.random() * simulatedSeats.length)];

  const seatNumber = Number(seatId.split("-")[1]);
  const hasOutlet = seatNumber % 2 === 0;
  const isOccupied = Math.random() > 0.5;

  const seatData = {
    seat_id: seatId,
    is_occupied: isOccupied,
    has_outlet: hasOutlet,
    outlet_in_use: hasOutlet && isOccupied && Math.random() > 0.6,
    noise_db: Math.floor(35 + Math.random() * 35),
    updated_at: new Date().toISOString()
  };

  const { error } = await supabase
    .from("seats")
    .upsert(seatData);

  if (error) {
    console.error("Update failed:", error.message);
    return;
  }

  console.log("Updated:", seatData);
}

console.log("SpotFinder seat simulator started.");

await simulateSeat();

setInterval(simulateSeat, 5000);
