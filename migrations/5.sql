
CREATE TABLE roommate_matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id_1 TEXT NOT NULL,
  user_id_2 TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_matches_user_id_1 ON roommate_matches(user_id_1);
CREATE INDEX idx_matches_user_id_2 ON roommate_matches(user_id_2);
CREATE INDEX idx_matches_status ON roommate_matches(status);
