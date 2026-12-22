import { isAdminAuthenticated, unauthorizedResponse } from '../../../../lib/admin-auth';
import {
  MAX_UPLOAD_SIZE,
  PROJECT_IMAGES_BUCKET,
  uploadFile,
} from '../../../../lib/storage';

export async function POST(request) {
  if (!isAdminAuthenticated(request)) return unauthorizedResponse();

  try {
    const formData = await request.formData();
    const image = formData.get('image');

    if (!image || typeof image === 'string') {
      return Response.json(
        { success: false, message: 'No image file provided.' },
        { status: 400 },
      );
    }
    if (!image.type.startsWith('image/')) {
      return Response.json(
        { success: false, message: 'Only image files are allowed.' },
        { status: 400 },
      );
    }
    if (image.size > MAX_UPLOAD_SIZE) {
      return Response.json(
        { success: false, message: 'Image must be 10 MB or smaller.' },
        { status: 413 },
      );
    }

    const url = await uploadFile(PROJECT_IMAGES_BUCKET, image);
    return Response.json({ success: true, url });
  } catch (error) {
    console.error('Error uploading image:', error.message);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
