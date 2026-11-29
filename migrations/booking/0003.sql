ALTER TABLE booking_payments ADD COLUMN bank_order TEXT;
CREATE UNIQUE INDEX bank_order_unique ON booking_payments(bank_order);
