-- Expanded schema for orders, suppliers, usage tracking, and delivery
CREATE TABLE IF NOT EXISTS suppliers (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  rating FLOAT DEFAULT 4.5,
  verified BOOLEAN DEFAULT TRUE,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS water_products (
  id BIGSERIAL PRIMARY KEY,
  supplier_id BIGINT NOT NULL REFERENCES suppliers(id),
  product_name TEXT NOT NULL,
  quantity_liters INT NOT NULL,
  price_per_unit FLOAT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  supplier_id BIGINT NOT NULL REFERENCES suppliers(id),
  product_id BIGINT REFERENCES water_products(id),
  quantity INT NOT NULL,
  total_price FLOAT NOT NULL,
  status TEXT DEFAULT 'pending',
  delivery_address TEXT NOT NULL,
  payment_method TEXT,
  order_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  estimated_delivery TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS water_usage (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  liters_used INT NOT NULL,
  usage_date DATE NOT NULL,
  cost FLOAT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS deliveries (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id),
  status TEXT DEFAULT 'pending',
  latitude FLOAT,
  longitude FLOAT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  delivered_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS refill_reminders (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  message TEXT NOT NULL,
  reminder_date DATE NOT NULL,
  sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS irrigation_tips (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert sample suppliers
INSERT INTO suppliers (name, location, rating, phone) VALUES
  ('CleanSpring Co-op', 'Village Central', 4.8, '+91-9876543210'),
  ('VillageWell Trust', 'North Ward', 4.6, '+91-9876543211'),
  ('Rural Water Collective', 'South Market', 4.7, '+91-9876543212')
ON CONFLICT DO NOTHING;

-- Insert sample water products
INSERT INTO water_products (supplier_id, product_name, quantity_liters, price_per_unit) VALUES
  (1, '20L Can', 20, 2.50),
  (1, '50L Drum', 50, 5.50),
  (2, '20L Can', 20, 2.40),
  (2, '200L Tank', 200, 18.00),
  (3, '20L Can', 20, 2.45),
  (3, '100L Container', 100, 9.50)
ON CONFLICT DO NOTHING;

-- Insert sample irrigation tips
INSERT INTO irrigation_tips (title, content, category) VALUES
  ('Drip Irrigation Benefits', 'Drip irrigation delivers water directly to plant roots, reducing water waste by up to 60% compared to traditional methods.', 'Conservation'),
  ('Best Time to Water', 'Water your crops early morning (5-7 AM) or late evening (6-8 PM) to minimize evaporation.', 'Timing'),
  ('Soil Moisture Check', 'Squeeze soil in your hand—if water drips, it''s wet; if it forms a ball, it''s moist; if it crumbles, it needs water.', 'Testing'),
  ('Mulching Tips', 'Apply 3-4 inches of mulch around plants to retain moisture and keep soil cool.', 'Conservation'),
  ('Seasonal Water Needs', 'During monsoon, reduce irrigation frequency. In dry season, increase watering from once to twice weekly.', 'Seasonal')
ON CONFLICT DO NOTHING;
