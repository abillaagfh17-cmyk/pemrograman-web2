CREATE TABLE IF NOT EXISTS assets (
  code TEXT PRIMARY KEY,
  nup TEXT NOT NULL,
  name TEXT NOT NULL,
  spec TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  brand TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  pic TEXT NOT NULL DEFAULT '',
  acquired DATE NOT NULL,
  acquisition_value NUMERIC(15, 2) NOT NULL CHECK (acquisition_value >= 0),
  asset_condition TEXT NOT NULL CHECK (asset_condition IN ('Baik', 'Rusak Ringan', 'Rusak Berat')),
  status TEXT NOT NULL CHECK (status IN ('Tersedia', 'Dipinjam', 'Perbaikan', 'Afkir')),
  source TEXT NOT NULL DEFAULT '',
  serial TEXT NOT NULL DEFAULT ''
);
