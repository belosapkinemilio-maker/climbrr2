import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Using mock data mode.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

// Auth helpers
export const signUp = async (email, password, fullName, role = 'user') => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role
      }
    }
  });
  return { data, error };
};

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  return { user, error };
};

// Profile helpers
export const getProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  return { data, error };
};

export const updateProfile = async (userId, updates) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();
  return { data, error };
};

// Boulder helpers
export const getBoulders = async (gymId = null) => {
  let query = supabase
    .from('boulders')
    .select(`
      *,
      gyms (name, image_url)
    `)
    .eq('is_active', true);
  
  if (gymId) {
    query = query.eq('gym_id', gymId);
  }
  
  const { data, error } = await query.order('created_at', { ascending: false });
  return { data, error };
};

export const getBoulder = async (boulderId) => {
  const { data, error } = await supabase
    .from('boulders')
    .select(`
      *,
      gyms (name, image_url, address),
      attempts (
        id,
        user_id,
        video_url,
        status,
        created_at,
        profiles (full_name, avatar_url)
      )
    `)
    .eq('id', boulderId)
    .single();
  return { data, error };
};

export const createBoulder = async (boulderData) => {
  const { data, error } = await supabase
    .from('boulders')
    .insert(boulderData)
    .select()
    .single();
  return { data, error };
};

// Attempt helpers
export const createAttempt = async (attemptData) => {
  const { data, error } = await supabase
    .from('attempts')
    .insert(attemptData)
    .select()
    .single();
  return { data, error };
};

export const getUserAttempts = async (userId) => {
  const { data, error } = await supabase
    .from('attempts')
    .select(`
      *,
      boulders (name, grade, color),
      profiles (full_name)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return { data, error };
};

export const verifyAttempt = async (attemptId, verifierId, accepted = true, rejectionReason = null) => {
  if (accepted) {
    // Get attempt details
    const { data: attempt, error: fetchError } = await supabase
      .from('attempts')
      .select('boulder_id, user_id')
      .eq('id', attemptId)
      .single();
    
    if (fetchError) return { data: null, error: fetchError };
    
    // Get boulder points
    const { data: boulder } = await supabase
      .from('boulders')
      .select('points_value')
      .eq('id', attempt.boulder_id)
      .single();
    
    // Update attempt status
    const { error: updateError } = await supabase
      .from('attempts')
      .update({
        status: 'verified',
        verified_by: verifierId,
        verified_at: new Date().toISOString()
      })
      .eq('id', attemptId);
    
    if (updateError) return { data: null, error: updateError };
    
    // Create completion
    const { data: completion, error: completionError } = await supabase
      .from('completions')
      .insert({
        boulder_id: attempt.boulder_id,
        user_id: attempt.user_id,
        points_earned: boulder.points_value
      })
      .select()
      .single();
    
    return { data: completion, error: completionError };
  } else {
    const { data, error } = await supabase
      .from('attempts')
      .update({
        status: 'rejected',
        rejection_reason: rejectionReason
      })
      .eq('id', attemptId)
      .select()
      .single();
    return { data, error };
  }
};

export const getPendingAttempts = async (gymId) => {
  const { data, error } = await supabase
    .from('attempts')
    .select(`
      *,
      boulders (name, grade, gym_id),
      profiles (full_name, avatar_url)
    `)
    .eq('status', 'pending')
    .in('boulders.gym_id', [gymId])
    .order('created_at', { ascending: false });
  return { data, error };
};

// Completion helpers
export const getUserCompletions = async (userId) => {
  const { data, error } = await supabase
    .from('completions')
    .select(`
      *,
      boulders (name, grade, color, gyms(name))
    `)
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });
  return { data, error };
};

// Leaderboard helpers
export const getLeaderboard = async (limit = 50) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, avatar_url, total_points, level, role')
    .order('total_points', { ascending: false })
    .limit(limit);
  return { data, error };
};

// Recovery log helpers
export const createRecoveryLog = async (logData) => {
  const { data, error } = await supabase
    .from('recovery_logs')
    .insert(logData)
    .select()
    .single();
  return { data, error };
};

export const getUserRecoveryLogs = async (userId, days = 30) => {
  const { data, error } = await supabase
    .from('recovery_logs')
    .select('*')
    .eq('user_id', userId)
    .gte('log_date', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    .order('log_date', { ascending: false });
  return { data, error };
};

// Tournament helpers
export const getTournaments = async (gymId = null) => {
  let query = supabase
    .from('tournaments')
    .select(`
      *,
      gyms (name, image_url),
      tournament_participants (count)
    `);
  
  if (gymId) {
    query = query.eq('gym_id', gymId);
  }
  
  const { data, error } = await query.order('start_date', { ascending: true });
  return { data, error };
};

export const registerForTournament = async (tournamentId, userId) => {
  const { data, error } = await supabase
    .from('tournament_participants')
    .insert({
      tournament_id: tournamentId,
      user_id: userId
    })
    .select()
    .single();
  return { data, error };
};

// Gym helpers
export const getGyms = async () => {
  const { data, error } = await supabase
    .from('gyms')
    .select('*')
    .order('name');
  return { data, error };
};

export const createGym = async (gymData) => {
  const { data, error } = await supabase
    .from('gyms')
    .insert(gymData)
    .select()
    .single();
  return { data, error };
};

export const getOwnerGyms = async (ownerId) => {
  const { data, error } = await supabase
    .from('gyms')
    .select('*')
    .eq('owner_id', ownerId)
    .order('name');
  return { data, error };
};

// Storage helper for videos
export const uploadVideo = async (file, bucket = 'attempt-videos', path) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    });
  
  if (error) return { data: null, error };
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);
  
  return { data: { ...data, publicUrl }, error: null };
};

export { supabase as default };
