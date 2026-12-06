import { Armchair, Wifi, Users, Zap } from "lucide-react";

const cards = [
  { key: "total", label: "Total seats", icon: Armchair, color: "blue" },
  { key: "available", label: "Available", icon: Wifi, color: "green" },
  { key: "occupied", label: "Occupied", icon: Users, color: "orange" },
  { key: "outlets", label: "Available with outlets", icon: Zap, color: "purple" }
];

export default function StatsCards({ stats }) {
  return (
    <section className="stats-grid">
      {cards.map(({ key, label, icon: Icon, color }) => (
        <div className="stat-card" key={key}>
          <div className={`stat-icon ${color}`}>
            <Icon size={21} />
          </div>
          <div>
            <p>{label}</p>
            <h2>{stats[key]}</h2>
          </div>
        </div>
      ))}
    </section>
  );
}
