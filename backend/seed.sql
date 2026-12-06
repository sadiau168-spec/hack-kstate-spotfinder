
INSERT INTO public.seats (
    seat_id,
    is_occupied,
    has_outlet,
    outlet_in_use,
    noise_db
)
SELECT
    'HALE-' || seat_number,
    FALSE,
    seat_number % 2 = 0,
    FALSE,
    35 + (seat_number % 20)
FROM generate_series(201, 235) AS seat_number
ON CONFLICT (seat_id) DO NOTHING;
