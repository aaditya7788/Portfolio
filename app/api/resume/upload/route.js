import { isAdminAuthenticated, unauthorizedResponse } from '../../../../lib/admin-auth';
import {
  MAX_UPLOAD_SIZE,
  RESUMES_BUCKET,
  removeStoredFile,
  uploadFile,
} from '../../../../lib/storage';
import { getSupabaseClients } from '../../../../lib/supabase';

const RESUME_KEY = 'current_resume';

export async function POST(request) {
  if (!isAdminAuthenticated(request)) return unauthorizedResponse();

  try {
    const formData = await request.formData();
    const resume = formData.get('resume');
    if (!resume || typeof resume === 'string') {
      return Response.json(
        { success: false, message: 'No PDF file provided.' },
        { status: 400 },
      );
    }
    if (resume.type !== 'application/pdf') {
      return Response.json(
        { success: false, message: 'Only PDF files are allowed.' },
        { status: 400 },
      );
    }
    if (resume.size > MAX_UPLOAD_SIZE) {
      return Response.json(
        { success: false, message: 'Resume must be 10 MB or smaller.' },
        { status: 413 },
      );
    }

    const { supabase } = getSupabaseClients();
    const { data: existing, error: lookupError } = await supabase
      .from('settings')
      .select('value')
      .eq('key', RESUME_KEY)
      .single();

    if (lookupError && lookupError.code !== 'PGRST116') throw lookupError;

    const publicUrl = await uploadFile(
      RESUMES_BUCKET,
      resume,
      'application/pdf',
    );
    const { error: upsertError } = await supabase
      .from('settings')
      .upsert({ key: RESUME_KEY, value: publicUrl }, { onConflict: 'key' });

    if (upsertError) throw upsertError;
    if (existing?.value) {
      await removeStoredFile(RESUMES_BUCKET, existing.value);
    }

    return Response.json({ success: true, url: publicUrl });
  } catch (error) {
    console.error('Error uploading resume:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
