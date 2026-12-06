
import { useMemo, useState } from "react";
import {
  Armchair,
  Wifi,
  Zap,
  Volume2,
  X
} from "lucide-react";

import { useSeats } from "./hooks/useSeats";
import StatsCards from "./components/StatsCards";
import Filters from "./components/Filters";
import SeatCard from "./components/SeatCard";
import Recommendations from "./components/Recommendations";
import FloorMap from "./components/FloorMap";

export default function App() {
  const { seats, loading, error } = useSeats();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  const stats = useMemo(() => ({
    total: seats.length,
    available: seats.filter(s => !s.is_occupied).length,
    occupied: seats.filter(s => s.is_occupied).length,
    outlets: seats.filter(
      s => !s.is_occupied && s.has_outlet
    ).length
  }), [seats]);

  const filteredSeats = seats.filter(seat => {
    const matchesSearch = seat.seat_id
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "available" && !seat.is_occupied) ||
      (filter === "occupied" && seat.is_occupied) ||
      (filter === "outlet" && seat.has_outlet);

    return matchesSearch && matchesFilter;
  });

  const selectedSeat = seats.find(
    seat => seat.seat_id === selectedId
  );

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Armchair size={25} />
          </div>
          <div>
            <h1>SpotFinder</h1>
            <p>SMART STUDY SPACE FINDER</p>
          </div>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          Live dashboard
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">
            YOUR SMART LIBRARY COMPANION
          </p>
          <h2>Find your perfect study spot.</h2>
          <p className="subtitle">
            Check seat availability, power outlets and
            noise information before choosing where to study.
          </p>
        </div>

        <div className="welcome-icon">
          <Armchair size={54} />
        </div>
      </section>

      <StatsCards stats={stats} />

      <section className="seats-section">
        <div className="section-heading">
          <div>
            <h2>Library seat map</h2>
            <p>Select a seat to see its information.</p>
          </div>
        </div>

        <div className="legend">
          <span>
            <i className="legend-dot available" />
            Available
          </span>
          <span>
            <i className="legend-dot occupied" />
            Occupied
          </span>
        </div>

        <Filters
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />
<FloorMap
  seats={filteredSeats}
  selectedId={selectedId}
  onSelect={(seat) => setSelectedId(seat.seat_id)}
/>
        {loading && (
          <p className="message">Loading library seats...</p>
        )}

        {error && (
          <p className="message error">{error}</p>
        )}

        {!loading && !error && (
          <>
            <div className="seat-grid">
              {filteredSeats.map(seat => (
                <SeatCard
                  key={seat.seat_id}
                  seat={seat}
                  selected={selectedId === seat.seat_id}
                  onClick={() =>
                    setSelectedId(
                      selectedId === seat.seat_id
                        ? null
                        : seat.seat_id
                    )
                  }
                />
              ))}
            </div>

            {filteredSeats.length === 0 && (
              <p className="message">
                No seats match your search.
              </p>
            )}

            {selectedSeat && (
              <section className="seat-details-panel">
                <div className="detail-heading">
                  <div>
                    <p className="eyebrow">SELECTED STUDY SPOT</p>
                    <h2>{selectedSeat.seat_id}</h2>
                  </div>

                  <button
                    className="close-detail"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close seat details"
                  >
                    <X size={19} />
                  </button>
                </div>

                <div className="detail-grid">
                  <div>
                    <Armchair size={20} />
                    <strong>
                      {selectedSeat.is_occupied
                        ? "Occupied"
                        : "Available"}
                    </strong>
                    <span>Seat status</span>
                  </div>

                  <div>
                    <Zap size={20} />
                    <strong>
                      {selectedSeat.has_outlet
                        ? "Available"
                        : "No outlet"}
                    </strong>
                    <span>Power outlet</span>
                  </div>

                  <div>
                    <Wifi size={20} />
                    <strong>
                      {selectedSeat.outlet_in_use
                        ? "In use"
                        : "Not in use"}
                    </strong>
                    <span>Outlet usage</span>
                  </div>

                  <div>
                    <Volume2 size={20} />
                    <strong>
                      {selectedSeat.noise_db}
                    </strong>
                    <span>Noise index</span>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </section>

      {!loading && !error && (
        <Recommendations seats={seats} />
      )}

      <footer>
        <p>SpotFinder · Smart Study-Spot Finder</p>
        <p>Find a seat. Focus better.</p>
      </footer>
    </main>
  );
}
