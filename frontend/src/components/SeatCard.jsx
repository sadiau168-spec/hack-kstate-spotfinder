import { Armchair, Zap, Volume2 } from "lucide-react";

export default function SeatCard({ seat, onClick, selected }) {
  return (
    <button
      className={`seat-card ${seat.is_occupied ? "occupied-seat" : "available-seat"} ${selected ? "selected-seat" : ""}`}
      onClick={() => onClick(seat)}
      aria-pressed={selected}
    >
      <div className="seat-top">
        <Armchair size={21} />
        <span className="seat-status">
          {seat.is_occupied ? "Occupied" : "Available"}
        </span>
      </div>

      <h3>{seat.seat_id}</h3>

      <div className="seat-details">
        <span>
          <Zap size={14} />
          {seat.has_outlet ? "Outlet" : "No outlet"}
        </span>
        <span>
          <Volume2 size={14} />
          Noise index: {seat.noise_db}
        </span>
      </div>

      <p className="updated">
        {seat.updated_at
          ? new Date(seat.updated_at).toLocaleTimeString()
          : "Update unavailable"}
      </p>
    </button>
  );
}
