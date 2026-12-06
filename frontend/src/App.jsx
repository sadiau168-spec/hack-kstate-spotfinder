import { useMemo, useState } from "react";
import {
  Search,
  Wifi,
  Zap,
  Volume2,
  Armchair,
  RefreshCw
} from "lucide-react";
import { useSeats } from "./hooks/useSeats";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={21} />
      </div>
      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default function App() {
  const { seats, loading, error } = useSeats();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const stats = useMemo(() => ({
    total: seats.length,
    available: seats.filter((s) => !s.is_occupied).length,
    occupied: seats.filter((s) => s.is_occupied).length,
    outlets: seats.filter((s) => s.has_outlet && !s.is_occupied).length
  }), [seats]);

  const filteredSeats = seats.filter((seat) => {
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

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><Armchair size={25} /></div>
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
          <p className="eyebrow">YOUR SMART LIBRARY COMPANION</p>
          <h2>Find your perfect study spot.</h2>
          <p className="subtitle">
            Check seat availability, power outlets and noise information
            before choosing where to study.
          </p>
        </div>
        <div className="welcome-icon"><Armchair size={54} /></div>
      </section>

      <section className="stats-grid">
        <StatCard icon={Armchair} label="Total seats" value={stats.total} color="blue" />
        <StatCard icon={Wifi} label="Available" value={stats.available} color="green" />
        <StatCard icon={Armchair} label="Occupied" value={stats.occupied} color="orange" />
        <StatCard icon={Zap} label="Available seats with outlets" value={stats.outlets} color="purple" />
      </section>

      <section className="seats-section">
        <div className="section-heading">
          <div>
            <h2>Library seat map</h2>
            <p>Choose a seat to see its current information.</p>
          </div>
          <button className="refresh-button" onClick={() => window.location.reload()}>
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <div className="legend">
          <span><i className="legend-dot available" /> Available</span>
          <span><i className="legend-dot occupied" /> Occupied</span>
          <span><i className="legend-dot unknown" /> Not loaded</span>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search seat ID..."
            />
          </div>

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All seats</option>
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="outlet">Has outlet</option>
          </select>
        </div>

        {loading && <p className="message">Loading library seats...</p>}

        {error && <p className="message error">{error}</p>}

        {!loading && !error && (
          <div className="seat-grid">
            {filteredSeats.map((seat) => (
              <div
                className={`seat-card ${seat.is_occupied ? "occupied-seat" : "available-seat"}`}
                key={seat.seat_id}
              >
                <div className="seat-top">
                  <Armchair size={21} />
                  <span className="seat-status">
                    {seat.is_occupied ? "Occupied" : "Available"}
                  </span>
                </div>
                <h3>{seat.seat_id}</h3>
                <div className="seat-details">
                  <span><Zap size={14} /> {seat.has_outlet ? "Outlet" : "No outlet"}</span>
                  <span><Volume2 size={14} /> Noise index: {seat.noise_db}</span>
                </div>
                <p className="updated">
                  {seat.updated_at
                    ? `Updated ${new Date(seat.updated_at).toLocaleTimeString()}`
                    : "Update time unavailable"}
                </p>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredSeats.length === 0 && (
          <p className="message">No seats match your search.</p>
        )}
      </section>

      <footer>
        <p>SpotFinder · Smart Study-Spot Finder</p>
        <p>Find a seat. Focus better.</p>
      </footer>
    </main>
  );
}
