ALTER TABLE bookings ADD COLUMN urgent_start INTEGER REFERENCES booking_slots(starts_at);
CREATE INDEX urgent_start_idx ON bookings(urgent_start);
