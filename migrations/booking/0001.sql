CREATE TABLE booking_slots (
  starts_at INTEGER PRIMARY KEY CHECK (starts_at % 1800 = 0),
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1))
);

CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('initial', 'legal', 'urgent')),
  starts_at INTEGER UNIQUE REFERENCES booking_slots(starts_at),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  language TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  CHECK ((kind = 'initial') = (starts_at IS NOT NULL))
);
