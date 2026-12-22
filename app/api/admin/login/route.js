import {
  clearAdminCookie,
  createAdminCookie,
  missingAdminPasswordResponse,
} from '../../../../lib/admin-auth';

export async function POST(request) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return missingAdminPasswordResponse();

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: 'A valid JSON request body is required.' },
      { status: 400 },
    );
  }

  if (typeof body?.password !== 'string' || body.password !== password) {
    return Response.json(
      { success: false, message: 'Incorrect password.' },
      { status: 401 },
    );
  }

  return Response.json(
    { success: true },
    { headers: { 'Set-Cookie': createAdminCookie(password) } },
  );
}

export async function DELETE() {
  return Response.json(
    { success: true },
    { headers: { 'Set-Cookie': clearAdminCookie() } },
  );
}
