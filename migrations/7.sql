
CREATE TABLE saved_hostels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  hostel_id INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_saved_hostels_user_id ON saved_hostels(user_id);
CREATE INDEX idx_saved_hostels_hostel_id ON saved_hostels(hostel_id);
