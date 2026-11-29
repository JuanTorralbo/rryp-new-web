CREATE TABLE booking_payments (
  booking_id TEXT PRIMARY KEY REFERENCES bookings(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents IN (35000, 50000)),
  received_at INTEGER
);
INSERT INTO booking_payments (booking_id, amount_cents)
SELECT id, CASE kind WHEN 'legal' THEN 35000 ELSE 50000 END FROM bookings WHERE kind != 'initial';
CREATE TRIGGER create_booking_payment AFTER INSERT ON bookings WHEN NEW.kind != 'initial'
BEGIN
  INSERT INTO booking_payments (booking_id, amount_cents)
  VALUES (NEW.id, CASE NEW.kind WHEN 'legal' THEN 35000 ELSE 50000 END);
END;
