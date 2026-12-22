import { isAdminAuthenticated, unauthorizedResponse } from '../../../lib/admin-auth';
import { getSupabaseClients } from '../../../lib/supabase';

export async function GET() {
  try {
    const { supabase } = getSupabaseClients();
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return Response.json({ success: true, projects: data });
  } catch (error) {
    console.error('Error fetching projects:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated(request)) return unauthorizedResponse();

  try {
    const { title, description, image, link } = await request.json();
    if (!title || !description || !link) {
      return Response.json(
        {
          success: false,
          message: 'title, description, and link are required.',
        },
        { status: 400 },
      );
    }

    const { supabaseAdmin } = getSupabaseClients();
    const { data, error } = await supabaseAdmin
      .from('projects')
      .insert([{ title, description, image: image || null, link }])
      .select();

    if (error) throw error;
    return Response.json({ success: true, project: data[0] }, { status: 201 });
  } catch (error) {
    console.error('Error adding project:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
