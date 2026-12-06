import { Lightbulb, Zap, Volume2 } from "lucide-react";

export default function Recommendations({ seats }) {
  const recommended = seats
    .filter((seat) => !seat.is_occupied)
    .sort((a, b) => {
      const aScore = (a.has_outlet ? 10 : 0) - a.noise_db / 10;
      const bScore = (b.has_outlet ? 10 : 0) - b.noise_db / 10;
      return bScore - aScore;
    })
    .slice(0, 3);

  return (
    <section className="recommendations">
      <div className="recommendation-heading">
        <Lightbulb size={21} />
        <div>
          <h2>Recommended study spots</h2>
          <p>Available seats ranked by outlet availability and lower noise readings.</p>
        </div>
      </div>

      {recommended.length === 0 ? (
        <p>No available seats to recommend right now.</p>
      ) : (
        <div className="recommendation-list">
          {recommended.map((seat) => (
            <div className="recommendation-item" key={seat.seat_id}>
              <strong>{seat.seat_id}</strong>
              <span><Zap size={14} /> {seat.has_outlet ? "Has outlet" : "No outlet"}</span>
              <span><Volume2 size={14} /> Index: {seat.noise_db}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
