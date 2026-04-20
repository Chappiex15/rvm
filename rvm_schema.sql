-- RVM Ecosystem Schema

-- 1. Profiles table to store role and points
CREATE TABLE IF NOT EXISTS rvm_profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  role TEXT CHECK (role IN ('user', 'isp', 'institution', 'admin')) DEFAULT 'user',
  points INTEGER DEFAULT 0,
  balance_cash DECIMAL(10,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Machines table
CREATE TABLE IF NOT EXISTS rvm_machines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  status TEXT CHECK (status IN ('online', 'offline', 'error', 'full')) DEFAULT 'online',
  fill_level_plastic INTEGER DEFAULT 0, -- percentage
  fill_level_can INTEGER DEFAULT 0, -- percentage
  capacity_plastic INTEGER DEFAULT 1000,
  capacity_can INTEGER DEFAULT 500,
  isp_id UUID REFERENCES rvm_profiles(id),
  institution_id UUID REFERENCES rvm_profiles(id),
  last_maintenance TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Transactions table
CREATE TABLE IF NOT EXISTS rvm_transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES rvm_profiles(id),
  machine_id UUID REFERENCES rvm_machines(id),
  item_type TEXT CHECK (item_type IN ('plastic', 'can')),
  points_earned INTEGER NOT NULL,
  cash_value DECIMAL(10,4),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Alerts table
CREATE TABLE IF NOT EXISTS rvm_alerts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  machine_id UUID REFERENCES rvm_machines(id),
  severity TEXT CHECK (severity IN ('info', 'warning', 'critical')),
  message TEXT NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE rvm_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rvm_machines ENABLE ROW LEVEL SECURITY;
ALTER TABLE rvm_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rvm_alerts ENABLE ROW LEVEL SECURITY;

-- Basic Policies (Simplified for development)
CREATE POLICY "Public read for machines" ON rvm_machines FOR SELECT USING (true);
CREATE POLICY "Users can read their own profile" ON rvm_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can read their own transactions" ON rvm_transactions FOR SELECT USING (auth.uid() = user_id);
