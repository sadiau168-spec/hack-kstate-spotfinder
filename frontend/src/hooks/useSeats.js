import { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "../lib/supabase";

export function useSeats() {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabaseConfigured) {
      setError("Add your Supabase settings to the frontend .env file.");
      setLoading(false);
      return;
    }

    let active = true;

    async function loadSeats() {
      const { data, error } = await supabase
        .from("seats")
        .select("*")
        .order("seat_id");

      if (!active) return;

      if (error) {
        setError(error.message);
      } else {
        setSeats(data || []);
        setError("");
      }

      setLoading(false);
    }

    loadSeats();

    const channel = supabase
      .channel("spotfinder-seat-updates")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "seats"
        },
        () => loadSeats()
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return { seats, loading, error };
}
