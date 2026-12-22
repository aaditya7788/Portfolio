import { getSupabaseClients } from '../../../lib/supabase';

const RESUME_KEY = 'current_resume';

export async function GET() {
  try {
    const { supabase } = getSupabaseClients();
    const { data, error } = await supabase
      .from('settings')
      .select('value')
      .eq('key', RESUME_KEY)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return Response.json({ success: true, url: data?.value || null });
  } catch (error) {
    console.error('Error fetching resume URL:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
