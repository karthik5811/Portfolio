CREATE TABLE IF NOT EXISTS enquiries (
 id TEXT PRIMARY KEY,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 name TEXT NOT NULL,
 contact TEXT NOT NULL,
 service TEXT NOT NULL,
 description TEXT NOT NULL,
 notification_status TEXT NOT NULL DEFAULT 'pending'
);
