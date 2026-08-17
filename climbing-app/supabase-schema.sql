-- ============================================
-- CLIMBING GYM APP - SUPABASE DATABASE SCHEMA
-- ============================================
-- Run this SQL in your Supabase project's SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. PROFILES TABLE (extends auth.users)
-- ============================================
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user' CHECK (role IN ('user', 'owner', 'admin')),
    total_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    theme_preference TEXT DEFAULT 'default',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. GYMS TABLE (for owners to manage their gyms)
-- ============================================
CREATE TABLE gyms (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    address TEXT,
    city TEXT,
    country TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. BOULDERS TABLE (the actual boulder problems)
-- ============================================
CREATE TABLE boulders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    gym_id UUID REFERENCES gyms(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    grade TEXT NOT NULL, -- e.g., "V0", "V1", "V2", etc.
    color TEXT NOT NULL, -- hold color
    location_description TEXT, -- where in the gym
    beta_video_url TEXT, -- official beta video
    qr_code_url TEXT, -- generated QR code image URL
    is_active BOOLEAN DEFAULT true,
    points_value INTEGER DEFAULT 0, -- calculated based on grade
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. ATTEMPTS TABLE (users upload their attempts)
-- ============================================
CREATE TABLE attempts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    boulder_id UUID REFERENCES boulders(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    video_url TEXT NOT NULL, -- user's attempt video
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
    verified_by UUID REFERENCES profiles(id), -- owner who verified
    verified_at TIMESTAMP WITH TIME ZONE,
    rejection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. COMPLETIONS TABLE (awarded when attempt is verified)
-- ============================================
CREATE TABLE completions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    boulder_id UUID REFERENCES boulders(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    points_earned INTEGER NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(boulder_id, user_id) -- prevent duplicate completions
);

-- ============================================
-- 6. TRAINING_PLANS TABLE
-- ============================================
CREATE TABLE training_plans (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    creator_id UUID REFERENCES profiles(id),
    name TEXT NOT NULL,
    description TEXT,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    duration_weeks INTEGER,
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 7. TRAINING_PLAN_EXERCISES TABLE
-- ============================================
CREATE TABLE training_plan_exercises (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    plan_id UUID REFERENCES training_plans(id) ON DELETE CASCADE,
    exercise_name TEXT NOT NULL,
    sets INTEGER,
    reps INTEGER,
    duration_minutes INTEGER,
    rest_seconds INTEGER,
    day_of_week INTEGER, -- 0-6 for days
    week_number INTEGER,
    order_index INTEGER
);

-- ============================================
-- 8. RECOVERY_LOGS TABLE (skin, muscles, tendons)
-- ============================================
CREATE TABLE recovery_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    log_date DATE DEFAULT CURRENT_DATE,
    skin_condition INTEGER CHECK (skin_condition BETWEEN 1 AND 5), -- 1=bad, 5=excellent
    muscle_fatigue INTEGER CHECK (muscle_fatigue BETWEEN 1 AND 5),
    tendon_health INTEGER CHECK (tendon_health BETWEEN 1 AND 5),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 9. TOURNAMENTS TABLE
-- ============================================
CREATE TABLE tournaments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    gym_id UUID REFERENCES gyms(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE,
    registration_deadline TIMESTAMP WITH TIME ZONE,
    max_participants INTEGER,
    entry_fee DECIMAL(10,2),
    prize_pool TEXT,
    status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 10. TOURNAMENT_PARTICIPANTS TABLE
-- ============================================
CREATE TABLE tournament_participants (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    tournament_id UUID REFERENCES tournaments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    final_ranking INTEGER,
    points_awarded INTEGER DEFAULT 0,
    UNIQUE(tournament_id, user_id)
);

-- ============================================
-- 11. ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE achievements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    points_required INTEGER,
    achievement_type TEXT CHECK (achievement_type IN ('grade_milestone', 'total_completions', 'tournament_win', 'streak'))
);

-- ============================================
-- 12. USER_ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE user_achievements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_points ON profiles(total_points DESC);
CREATE INDEX idx_boulders_gym ON boulders(gym_id);
CREATE INDEX idx_boulders_grade ON boulders(grade);
CREATE INDEX idx_attempts_boulder ON attempts(boulder_id);
CREATE INDEX idx_attempts_user ON attempts(user_id);
CREATE INDEX idx_attempts_status ON attempts(status);
CREATE INDEX idx_completions_user ON completions(user_id);
CREATE INDEX idx_completions_boulder ON completions(boulder_id);
CREATE INDEX idx_recovery_logs_user ON recovery_logs(user_id);
CREATE INDEX idx_recovery_logs_date ON recovery_logs(log_date);
CREATE INDEX idx_tournaments_gym ON tournaments(gym_id);
CREATE INDEX idx_tournament_participants ON tournament_participants(tournament_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE gyms ENABLE ROW LEVEL SECURITY;
ALTER TABLE boulders ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_plan_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE recovery_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tournament_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view all, update only their own
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
    FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Gyms: Public view, owners can manage their own
CREATE POLICY "Gyms are viewable by everyone" ON gyms
    FOR SELECT USING (true);
CREATE POLICY "Owners can create gyms" ON gyms
    FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owners can update their gyms" ON gyms
    FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Owners can delete their gyms" ON gyms
    FOR DELETE USING (auth.uid() = owner_id);

-- Boulders: Public view, gym owners can manage
CREATE POLICY "Boulders are viewable by everyone" ON boulders
    FOR SELECT USING (is_active = true);
CREATE POLICY "Gym owners can create boulders" ON boulders
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM gyms WHERE id = gym_id AND owner_id = auth.uid())
    );
CREATE POLICY "Gym owners can update their boulders" ON boulders
    FOR UPDATE USING (
        EXISTS (SELECT 1 FROM gyms WHERE id = gym_id AND owner_id = auth.uid())
    );

-- Attempts: Users create, owners verify
CREATE POLICY "Users can view attempts" ON attempts
    FOR SELECT USING (true);
CREATE POLICY "Users can create attempts" ON attempts
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Owners can update attempts" ON attempts
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM boulders 
            JOIN gyms ON boulders.gym_id = gyms.id 
            WHERE boulders.id = boulder_id AND gyms.owner_id = auth.uid()
        )
    );

-- Completions: System creates, users view
CREATE POLICY "Completions viewable by everyone" ON completions
    FOR SELECT USING (true);
CREATE POLICY "System can create completions" ON completions
    FOR INSERT WITH CHECK (true);

-- Recovery Logs: Users manage their own
CREATE POLICY "Users can view own recovery logs" ON recovery_logs
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own recovery logs" ON recovery_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own recovery logs" ON recovery_logs
    FOR UPDATE USING (auth.uid() = user_id);

-- Tournaments: Public view, users can register
CREATE POLICY "Tournaments viewable by everyone" ON tournaments
    FOR SELECT USING (true);
CREATE POLICY "Gym owners can create tournaments" ON tournaments
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM gyms WHERE id = gym_id AND owner_id = auth.uid())
    );
CREATE POLICY "Users can register for tournaments" ON tournament_participants
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Participants can view their registrations" ON tournament_participants
    FOR SELECT USING (auth.uid() = user_id OR EXISTS (
        SELECT 1 FROM tournaments 
        JOIN gyms ON tournaments.gym_id = gyms.id 
        WHERE tournaments.id = tournament_id AND gyms.owner_id = auth.uid()
    ));

-- Achievements: Public view
CREATE POLICY "Achievements viewable by everyone" ON achievements
    FOR SELECT USING (true);
CREATE POLICY "User achievements viewable by everyone" ON user_achievements
    FOR SELECT USING (true);
CREATE POLICY "System can award achievements" ON user_achievements
    FOR INSERT WITH CHECK (true);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to calculate points based on grade
CREATE OR REPLACE FUNCTION calculate_grade_points(grade TEXT)
RETURNS INTEGER AS $$
DECLARE
    base_points INTEGER;
    grade_num INTEGER;
BEGIN
    -- Extract number from grade (e.g., "V5" -> 5)
    grade_num := SUBSTRING(grade FROM 'V([0-9]+)')::INTEGER;
    
    -- Simple point system: V0=10, V1=20, ..., V10=110
    base_points := (grade_num + 1) * 10;
    
    RETURN base_points;
END;
$$ LANGUAGE plpgsql;

-- Function to update user points on completion
CREATE OR REPLACE FUNCTION add_completion_points()
RETURNS TRIGGER AS $$
BEGIN
    -- Add points to user's total
    UPDATE profiles 
    SET total_points = total_points + NEW.points_earned,
        updated_at = NOW()
    WHERE id = NEW.user_id;
    
    -- Check for level up (every 100 points)
    UPDATE profiles
    SET level = FLOOR(total_points / 100) + 1,
        updated_at = NOW()
    WHERE id = NEW.user_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to add points when completion is created
CREATE TRIGGER trigger_add_completion_points
    AFTER INSERT ON completions
    FOR EACH ROW
    EXECUTE FUNCTION add_completion_points();

-- Function to set boulder points on creation/update
CREATE OR REPLACE FUNCTION set_boulder_points()
RETURNS TRIGGER AS $$
BEGIN
    NEW.points_value := calculate_grade_points(NEW.grade);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-calculate boulder points
CREATE TRIGGER trigger_set_boulder_points
    BEFORE INSERT OR UPDATE ON boulders
    FOR EACH ROW
    EXECUTE FUNCTION set_boulder_points();

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email, full_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'full_name',
        COALESCE(NEW.raw_user_meta_data->>'role', 'user')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to create profile on signup
CREATE TRIGGER trigger_handle_new_user
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- ============================================
-- SEED DATA (MOCK DATA - EASY TO REMOVE)
-- ============================================

-- Insert a sample achievement
INSERT INTO achievements (name, description, icon_url, points_required, achievement_type) VALUES
('First Send', 'Complete your first boulder', '/achievements/first-send.svg', 0, 'total_completions'),
('Grade Master V3', 'Complete 10 boulders at V3', '/achievements/v3-master.svg', 0, 'grade_milestone'),
('Tournament Champion', 'Win a tournament', '/achievements/champion.svg', 0, 'tournament_win');

-- Note: To remove mock data later, simply run:
-- DELETE FROM user_achievements;
-- DELETE FROM achievements;
-- DELETE FROM tournament_participants;
-- DELETE FROM tournaments;
-- DELETE FROM completions;
-- DELETE FROM attempts;
-- DELETE FROM boulders;
-- DELETE FROM gyms;
-- DELETE FROM profiles WHERE id NOT IN (SELECT id FROM auth.users);
