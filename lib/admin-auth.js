import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin';
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function getSignature(expiresAt, password) {
  return createHmac('sha256', password)
    .update(`portfolio-admin:${expiresAt}`)
    .digest('hex');
}

export function createAdminCookie(password) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const signature = getSignature(expiresAt, password);
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';

  return `${COOKIE_NAME}=${expiresAt}.${signature}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_DURATION_SECONDS}${secure}`;
}

export function clearAdminCookie() {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
}

export function isAdminAuthenticated(request) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;

  const cookie = request.headers
    .get('cookie')
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);

  if (!cookie) return false;

  const [expiresAt, signature] = cookie.split('.');
  const expiry = Number(expiresAt);
  if (!Number.isSafeInteger(expiry) || expiry <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expected = getSignature(expiry, password);
  const actualBuffer = Buffer.from(signature || '', 'hex');
  const expectedBuffer = Buffer.from(expected, 'hex');

  return (
    actualBuffer.length === expectedBuffer.length &&
    timingSafeEqual(actualBuffer, expectedBuffer)
  );
}

export function unauthorizedResponse() {
  return Response.json(
    { success: false, message: 'Admin authentication required.' },
    { status: 401 },
  );
}

export function missingAdminPasswordResponse() {
  return Response.json(
    { success: false, message: 'ADMIN_PASSWORD must be configured.' },
    { status: 503 },
  );
}
