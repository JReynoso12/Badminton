-- Seed data for BadmintonPro
-- Run after schema migration

INSERT INTO courts (name, image, price_per_hour) VALUES
  ('Court A', '/badminton-photo.png', 45),
  ('Court B', '/badminton-photo.png', 45),
  ('Court C (Premium)', '/badminton-photo.png', 65)
ON CONFLICT DO NOTHING;
