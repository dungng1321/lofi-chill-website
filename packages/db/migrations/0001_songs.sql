CREATE TABLE songs (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT, -- NULL when unknown
  mood TEXT NOT NULL CHECK (mood IN ('chill', 'jazzy', 'sleep')),
  src TEXT NOT NULL UNIQUE, -- /audio/<file in R2> or a full https:// link
  duration INTEGER, -- seconds
  source_url TEXT, -- page of the song, to credit it
  license_url TEXT,
  search_text TEXT NOT NULL, -- toSearchText(title + artist)
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX songs_mood ON songs (mood);

CREATE VIRTUAL TABLE songs_search USING fts5(
  search_text, content='songs', content_rowid='id'
);

CREATE TRIGGER songs_after_insert AFTER INSERT ON songs BEGIN
  INSERT INTO songs_search (rowid, search_text) VALUES (new.id, new.search_text);
END;

CREATE TRIGGER songs_after_delete AFTER DELETE ON songs BEGIN
  INSERT INTO songs_search (songs_search, rowid, search_text)
  VALUES ('delete', old.id, old.search_text);
END;

CREATE TRIGGER songs_after_update AFTER UPDATE ON songs BEGIN
  INSERT INTO songs_search (songs_search, rowid, search_text)
  VALUES ('delete', old.id, old.search_text);
  INSERT INTO songs_search (rowid, search_text) VALUES (new.id, new.search_text);
END;
