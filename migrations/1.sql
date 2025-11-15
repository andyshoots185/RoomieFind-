
CREATE TABLE user_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mocha_user_id TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  name TEXT,
  age INTEGER,
  campus TEXT,
  bio TEXT,
  phone TEXT,
  avatar_url TEXT,
  gender TEXT,
  personality TEXT,
  habits TEXT,
  preferences TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_profiles_mocha_user_id ON user_profiles(mocha_user_id);
CREATE INDEX idx_user_profiles_role ON user_profiles(role);
