-- MakerMind Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE user_tier AS ENUM ('free', 'maker', 'pro');
CREATE TYPE design_status AS ENUM ('draft', 'generated', 'printed');

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  tier user_tier DEFAULT 'free',
  designs_this_month INTEGER DEFAULT 0,
  printer_model TEXT,
  settings JSONB DEFAULT '{}'::jsonb
);

-- Spaces (saved scan locations)
CREATE TABLE spaces (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  dimensions JSONB, -- {width, depth, height}
  material TEXT,
  thumbnail_url TEXT
);

-- Designs
CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  space_id UUID REFERENCES spaces(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  template TEXT NOT NULL,
  parameters JSONB NOT NULL DEFAULT '{}'::jsonb,
  dimensions JSONB NOT NULL, -- {width, depth, height}
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  stl_url TEXT,
  threemf_url TEXT,
  thumbnail_url TEXT,
  print_settings JSONB, -- Bambu settings
  status design_status DEFAULT 'draft'
);

-- Conversations (chat history)
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  design_id UUID REFERENCES designs(id) ON DELETE SET NULL,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage logs (for billing & analytics)
CREATE TABLE usage_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL, -- 'analyze', 'generate', 'export'
  tokens_used INTEGER,
  cost_usd NUMERIC(10, 4),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB
);

-- Indexes
CREATE INDEX idx_spaces_user_id ON spaces(user_id);
CREATE INDEX idx_designs_user_id ON designs(user_id);
CREATE INDEX idx_designs_space_id ON designs(space_id);
CREATE INDEX idx_conversations_user_id ON conversations(user_id);
CREATE INDEX idx_usage_logs_user_id ON usage_logs(user_id);
CREATE INDEX idx_usage_logs_created_at ON usage_logs(created_at);

-- Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE spaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Users can only see their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own spaces" ON spaces
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own designs" ON designs
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own conversations" ON conversations
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own usage" ON usage_logs
  FOR SELECT USING (auth.uid() = user_id);

-- Functions
-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER designs_updated_at
  BEFORE UPDATE ON designs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER conversations_updated_at
  BEFORE UPDATE ON conversations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Reset monthly design count (run via cron)
CREATE OR REPLACE FUNCTION reset_monthly_designs()
RETURNS void AS $$
BEGIN
  UPDATE users SET designs_this_month = 0;
END;
$$ LANGUAGE plpgsql;

-- Check design limit
CREATE OR REPLACE FUNCTION check_design_limit(p_user_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
  v_tier user_tier;
  v_count INTEGER;
  v_limit INTEGER;
BEGIN
  SELECT tier, designs_this_month INTO v_tier, v_count
  FROM users WHERE id = p_user_id;
  
  v_limit := CASE v_tier
    WHEN 'free' THEN 3
    WHEN 'maker' THEN 999999
    WHEN 'pro' THEN 999999
    ELSE 3
  END;
  
  RETURN v_count < v_limit;
END;
$$ LANGUAGE plpgsql;

-- Increment design count
CREATE OR REPLACE FUNCTION increment_design_count(p_user_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE users 
  SET designs_this_month = designs_this_month + 1
  WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql;
