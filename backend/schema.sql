
CREATE TABLE IF NOT EXISTS public.seats (
    seat_id TEXT PRIMARY KEY,
    is_occupied BOOLEAN NOT NULL DEFAULT FALSE,
    has_outlet BOOLEAN NOT NULL DEFAULT TRUE,
    outlet_in_use BOOLEAN NOT NULL DEFAULT FALSE,
    noise_db DOUBLE PRECISION NOT NULL DEFAULT 40,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_noise
    CHECK (noise_db >= 0 AND noise_db <= 150),

    CONSTRAINT valid_outlet_usage
    CHECK (NOT outlet_in_use OR has_outlet)
);

ALTER TABLE public.seats ENABLE ROW LEVEL SECURITY;

-- Allow users to read seat availability.
CREATE POLICY "Seats are viewable"
ON public.seats
FOR SELECT
TO anon, authenticated
USING (true);

-- Do not enable public writes.
-- Sensor updates should go through a protected backend.
