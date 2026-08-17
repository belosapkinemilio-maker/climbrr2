import { Handler } from '@netlify/functions';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const handler: Handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  if (!supabaseUrl || !supabaseServiceKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Supabase credentials not configured' })
    };
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    const { attemptId, verifierId, accepted, rejectionReason } = JSON.parse(event.body);

    if (!attemptId || !verifierId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    // Get attempt details
    const { data: attempt, error: fetchError } = await supabase
      .from('attempts')
      .select('boulder_id, user_id')
      .eq('id', attemptId)
      .single();

    if (fetchError) {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: 'Attempt not found' })
      };
    }

    if (accepted) {
      // Get boulder points
      const { data: boulder, error: boulderError } = await supabase
        .from('boulders')
        .select('points_value')
        .eq('id', attempt.boulder_id)
        .single();

      if (boulderError) {
        return {
          statusCode: 404,
          body: JSON.stringify({ error: 'Boulder not found' })
        };
      }

      // Update attempt status
      const { error: updateError } = await supabase
        .from('attempts')
        .update({
          status: 'verified',
          verified_by: verifierId,
          verified_at: new Date().toISOString()
        })
        .eq('id', attemptId);

      if (updateError) {
        return {
          statusCode: 500,
          body: JSON.stringify({ error: 'Failed to update attempt' })
        };
      }

      // Create completion (triggers point update via database trigger)
      const { data: completion, error: completionError } = await supabase
        .from('completions')
        .insert({
          boulder_id: attempt.boulder_id,
          user_id: attempt.user_id,
          points_earned: boulder.points_value
        })
        .select()
        .single();

      if (completionError) {
        // Check if it's a duplicate completion
        if (completionError.code === '23505') {
          return {
            statusCode: 409,
            body: JSON.stringify({ error: 'User already has completion for this boulder' })
          };
        }
        return {
          statusCode: 500,
          body: JSON.stringify({ error: 'Failed to create completion' })
        };
      }

      return {
        statusCode: 200,
        body: JSON.stringify({
          message: 'Attempt verified successfully',
          completion,
          pointsAwarded: boulder.points_value
        })
      };
    } else {
      // Reject the attempt
      const { data, error } = await supabase
        .from('attempts')
        .update({
          status: 'rejected',
          rejection_reason: rejectionReason || 'Does not meet criteria'
        })
        .eq('id', attemptId)
        .select()
        .single();

      if (error) {
        return {
          statusCode: 500,
          body: JSON.stringify({ error: 'Failed to reject attempt' })
        };
      }

      return {
        statusCode: 200,
        body: JSON.stringify({
          message: 'Attempt rejected',
          attempt: data
        })
      };
    }
  } catch (error) {
    console.error('Error verifying attempt:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
