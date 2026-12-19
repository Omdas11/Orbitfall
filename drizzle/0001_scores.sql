CREATE TABLE scores (id TEXT PRIMARY KEY, name TEXT NOT NULL, score INTEGER NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX top_runs ON scores(score DESC,created ASC);
