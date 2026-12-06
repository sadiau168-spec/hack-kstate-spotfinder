
import { Armchair, Zap } from "lucide-react";

export default function FloorMap({ seats, onSelect, selectedId }) {
  const seatRows = [
    seats.slice(0, 7),
    seats.slice(7, 14),
    seats.slice(14, 21),
    seats.slice(21, 28),
    seats.slice(28, 35)
  ];

  return (
    <section className="floor-map-section">
      <div className="floor-map-heading">
        <div>
          <p className="eyebrow">INTERACTIVE LIBRARY LAYOUT</p>
          <h2>Explore the floor</h2>
          <p>Select any seat to view its details.</p>
        </div>
        <span className="floor-label">HALE LIBRARY</span>
      </div>

      <div className="floor-map">
        <div className="floor-entrance">MAIN ENTRANCE</div>

        <div className="floor-zone">
          <span className="zone-label">STUDY AREA</span>

          {seatRows.map((row, rowIndex) => (
            <div className="floor-row" key={rowIndex}>
              {row.map((seat) => (
                <button
                  key={seat.seat_id}
                  className={`floor-seat ${
                    seat.is_occupied ? "floor-occupied" : "floor-available"
                  } ${selectedId === seat.seat_id ? "floor-selected" : ""}`}
                  onClick={() => onSelect(seat)}
                  title={`${seat.seat_id} - ${
                    seat.is_occupied ? "Occupied" : "Available"
                  }`}
                  aria-pressed={selectedId === seat.seat_id}
                >
                  <Armchair size={19} />
                  <span>{seat.seat_id.replace("HALE-", "")}</span>
                  {seat.has_outlet && <Zap size={11} />}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="floor-legend">
          <span><i className="legend-dot available" /> Available</span>
          <span><i className="legend-dot occupied" /> Occupied</span>
          <span><Zap size={13} /> Has outlet</span>
        </div>
      </div>
    </section>
  );
}
