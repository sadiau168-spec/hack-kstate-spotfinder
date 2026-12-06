
import { useEffect, useState } from "react";

const initialSeats = Array.from({ length: 35 }, (_, index) => {
  const number = index + 201;

  return {
    seat_id: `HALE-${number}`,
    is_occupied: [202, 205, 209, 214, 218, 223, 229].includes(number),
    has_outlet: number % 2 === 0,
    outlet_in_use: false,
    noise_db: 35 + (number % 20),
    updated_at: new Date().toISOString(),
  };
});

export function useSeats() {
  const [seats, setSeats] = useState(initialSeats);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeats((currentSeats) => {
        const updated = [...currentSeats];
        const randomIndex = Math.floor(Math.random() * updated.length);

        updated[randomIndex] = {
          ...updated[randomIndex],
          is_occupied: !updated[randomIndex].is_occupied,
          updated_at: new Date().toISOString(),
        };

        return updated;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return { seats, loading, error };
}

