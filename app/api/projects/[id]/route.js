import { isAdminAuthenticated, unauthorizedResponse } from '../../../../lib/admin-auth';
import {
  MAX_UPLOAD_SIZE,
  PROJECT_IMAGES_BUCKET,
  removeStoredFile,
  uploadFile,
} from '../../../../lib/storage';
import { getSupabaseClients } from '../../../../lib/supabase';

async function getUpdateBody(request) {
  if (request.headers.get('content-type')?.includes('multipart/form-data')) {
    const formData = await request.formData();
    const image = formData.get('image');
    return {
      title: formData.get('title'),
      description: formData.get('description'),
      link: formData.get('link'),
      image: typeof image === 'string' ? image : '',
      imageFile: typeof image === 'string' ? formData.get('imageFile') : image,
    };
  }

  return { ...(await request.json()), imageFile: null };
}

export async function PUT(request, { params }) {
  if (!isAdminAuthenticated(request)) return unauthorizedResponse();

  try {
    const { id } = await params;
    const { title, description, link, image, imageFile } = await getUpdateBody(request);
    if (!title || !description || !link) {
      return Response.json(
        {
          success: false,
          message: 'title, description, and link are required.',
        },
        { status: 400 },
      );
    }

    let updatedImage = typeof image === 'string' ? image : '';
    if (imageFile && typeof imageFile !== 'string' && imageFile.size > 0) {
      if (!imageFile.type.startsWith('image/')) {
        return Response.json(
          { success: false, message: 'Only image files are allowed.' },
          { status: 400 },
        );
      }
      if (imageFile.size > MAX_UPLOAD_SIZE) {
        return Response.json(
          { success: false, message: 'Image must be 10 MB or smaller.' },
          { status: 413 },
        );
      }
      updatedImage = await uploadFile(PROJECT_IMAGES_BUCKET, imageFile);
    }

    const { supabaseAdmin } = getSupabaseClients();
    const { data, error } = await supabaseAdmin
      .from('projects')
      .update({
        title,
        description,
        link,
        image: updatedImage || null,
      })
      .eq('id', id)
      .select();

    if (error) throw error;
    if (imageFile && typeof imageFile !== 'string' && imageFile.size > 0 && image) {
      await removeStoredFile(PROJECT_IMAGES_BUCKET, image);
    }
    return Response.json({ success: true, project: data[0] });
  } catch (error) {
    console.error('Error updating project:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  if (!isAdminAuthenticated(request)) return unauthorizedResponse();

  try {
    const { id } = await params;
    const { supabase, supabaseAdmin } = getSupabaseClients();
    const { data: project, error: fetchError } = await supabase
      .from('projects')
      .select('image')
      .eq('id', id)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') throw fetchError;
    if (project?.image) {
      await removeStoredFile(PROJECT_IMAGES_BUCKET, project.image);
    }

    const { error } = await supabaseAdmin
      .from('projects')
      .delete()
      .eq('id', id);
    if (error) throw error;

    return Response.json({ success: true, message: `Project ${id} deleted.` });
  } catch (error) {
    console.error('Error deleting project:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
