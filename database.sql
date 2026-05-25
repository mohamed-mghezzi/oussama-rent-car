-- =====================================================
-- Oussama Rent Car — Supabase SQL Schema
-- انسخ هذا الكود كاملاً في Supabase SQL Editor وشغّله
-- =====================================================

-- ── 1. جدول السيارات ──────────────────────────────
CREATE TABLE IF NOT EXISTS cars (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('economy','suv','luxury')),
  price         INTEGER NOT NULL CHECK (price > 0),
  seats         INTEGER DEFAULT 5,
  fuel_type     TEXT DEFAULT 'بنزين',
  transmission  TEXT DEFAULT 'أوتوماتيك',
  year          INTEGER DEFAULT 2024,
  image         TEXT,
  description   TEXT,
  features      TEXT[] DEFAULT '{}',
  status        TEXT DEFAULT 'available' CHECK (status IN ('available','booked','maintenance')),
  featured      BOOLEAN DEFAULT false,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 2. جدول الحجوزات ──────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name   TEXT NOT NULL,
  customer_phone  TEXT NOT NULL,
  customer_email  TEXT,
  car_id          UUID REFERENCES cars(id) ON DELETE SET NULL,
  car_name        TEXT,
  start_date      DATE NOT NULL,
  end_date        DATE NOT NULL,
  days            INTEGER NOT NULL CHECK (days > 0),
  total_price     INTEGER NOT NULL CHECK (total_price >= 0),
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled')),
  payment_method  TEXT DEFAULT 'cash' CHECK (payment_method IN ('cash','bank_transfer','card')),
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. جدول الرسائل ──────────────────────────────
CREATE TABLE IF NOT EXISTS messages (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  phone       TEXT,
  email       TEXT,
  message     TEXT NOT NULL,
  status      TEXT DEFAULT 'unread' CHECK (status IN ('unread','read')),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── 4. جدول الإعدادات ────────────────────────────
CREATE TABLE IF NOT EXISTS settings (
  key         TEXT PRIMARY KEY,
  value       TEXT,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. تحديث updated_at تلقائياً ─────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER cars_updated_at    BEFORE UPDATE ON cars    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── 6. Row Level Security (مهم للأمان) ────────────
ALTER TABLE cars     ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- السماح للجميع بقراءة السيارات (الموقع العام)
CREATE POLICY "cars_public_read"    ON cars     FOR SELECT USING (true);

-- السماح بإنشاء حجوزات ورسائل (عبر الموقع)
CREATE POLICY "bookings_insert"     ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "messages_insert"     ON messages FOR INSERT WITH CHECK (true);

-- السماح للـ anon بقراءة وتعديل كل شيء (للوحة التحكم)
-- ملاحظة: في الإنتاج استخدم authenticated users
CREATE POLICY "cars_all"            ON cars     FOR ALL  USING (true) WITH CHECK (true);
CREATE POLICY "bookings_all"        ON bookings FOR ALL  USING (true) WITH CHECK (true);
CREATE POLICY "messages_all"        ON messages FOR ALL  USING (true) WITH CHECK (true);
CREATE POLICY "settings_all"        ON settings FOR ALL  USING (true) WITH CHECK (true);

-- ── 7. بيانات افتراضية للسيارات ──────────────────
INSERT INTO cars (name, type, price, seats, fuel_type, transmission, year, image, description, features, status, featured) VALUES
('BMW X5 2024',           'suv',     25000, 7, 'بنزين',  'أوتوماتيك', 2024, 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=600&q=80',  'سيارة دفع رباعي فاخرة مع تقنيات متطورة',         ARRAY['تكييف هواء','GPS','مقاعد جلد','كاميرا خلفية','شاشة لمس'],   'available', true),
('Mercedes C-Class 2024', 'luxury',  22000, 5, 'بنزين',  'أوتوماتيك', 2024, 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=600&q=80',  'سيارة سيدان فاخرة مع راحة استثنائية',             ARRAY['تكييف هواء','مقاعد جلد','شاشة لمس','تثبيت سرعة'],          'available', false),
('Toyota Corolla 2023',   'economy',  8500, 5, 'بنزين',  'أوتوماتيك', 2023, 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',  'سيارة اقتصادية موفرة مثالية للتنقل اليومي',       ARRAY['تكييف هواء','راديو','مرايا كهربائية'],                      'available', false),
('Range Rover Sport 2024','suv',     35000, 5, 'ديزل',   'أوتوماتيك', 2024, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',  'دفع رباعي رياضي فاخر للمدينة والطرق الوعرة',      ARRAY['تكييف هواء','مقاعد تدفئة','نظام صوتي','فتحة سقف'],          'available', true),
('Audi A6 2023',          'luxury',  28000, 5, 'بنزين',  'أوتوماتيك', 2023, 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80',  'سيارة ألمانية بأعلى معايير الجودة والأناقة',      ARRAY['تكييف هواء','GPS','كاميرا 360°','مقاعد جلد','Wi-Fi'],       'available', false),
('Hyundai Tucson 2024',   'suv',     12000, 5, 'بنزين',  'أوتوماتيك', 2024, 'https://images.unsplash.com/photo-1612825173281-9a193378527e?auto=format&fit=crop&w=600&q=80', 'دفع رباعي عائلي بتصميم عصري وميزات متقدمة',       ARRAY['تكييف هواء','شاشة لمس','كاميرا خلفية','مقاعد جلد'],        'available', false);

-- ── 8. إعدادات افتراضية ──────────────────────────
INSERT INTO settings (key, value) VALUES
('company_name',    'Oussama Rent Car'),
('phone_1',         '+213563701707'),
('phone_2',         '+213799707963'),
('email',           'info@oussama-rent-car.dz'),
('address',         'الجزائر العاصمة، الجزائر'),
('working_hours',   'الأحد-الخميس: 8ص-10م | الجمعة-السبت: 9ص-8م'),
('facebook',        'https://www.facebook.com/share/19riwEe6Fc/'),
('instagram',       'https://www.instagram.com/oussama.rent.car'),
('whatsapp',        'https://wa.me/213563701707'),
('cloudinary_name', ''),
('cloudinary_preset','')
ON CONFLICT (key) DO NOTHING;

-- =====================================================
-- تم! قاعدة البيانات جاهزة ✅
-- =====================================================
