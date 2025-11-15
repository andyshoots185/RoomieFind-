
CREATE TABLE hostels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  landlord_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price_per_month REAL NOT NULL,
  address TEXT,
  city TEXT,
  latitude REAL,
  longitude REAL,
  availability TEXT,
  total_rooms INTEGER,
  available_rooms INTEGER,
  amenities TEXT,
  rules TEXT,
  image_urls TEXT,
  is_active BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_hostels_landlord_id ON hostels(landlord_id);
CREATE INDEX idx_hostels_city ON hostels(city);
CREATE INDEX idx_hostels_is_active ON hostels(is_active);
