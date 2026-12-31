const crypto = require('crypto');

const SIGNATURE_LIFETIME_SECONDS = 10 * 60;

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

/** Reads the email of a Firebase ID token WITHOUT verifying it: see isAdmin. */
function readEmail(idToken) {
  try {
    const payload = JSON.parse(Buffer.from(idToken.split('.')[1], 'base64url').toString());
    return typeof payload.email === 'string' ? payload.email.toLowerCase() : null;
  } catch {
    return null;
  }
}

/**
 * Reads admins/{email} in Firestore on behalf of the user. Firestore verifies the token, and
 * firestore.rules only lets users read their own entry, so a 200 proves a genuine admin.
 */
async function isAdmin(idToken) {
  const email = readEmail(idToken);
  if (!email) {
    return false;
  }
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  const host = emulator ? `http://${emulator}` : 'https://firestore.googleapis.com';
  const project = process.env.REACT_APP_FIREBASE_PROJECT_ID;
  const response = await fetch(
    `${host}/v1/projects/${project}/databases/(default)/documents/admins/${encodeURIComponent(email)}`,
    { headers: { Authorization: `Bearer ${idToken}` } },
  );
  if (response.status >= 500) {
    throw new Error(`Firestore answered ${response.status}`);
  }
  return response.status === 200;
}

/** Gives admins a short-lived ImageKit signature, so the private key never reaches the browser. */
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return reply(405, { error: 'Method not allowed' });
  }

  const { IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, REACT_APP_FIREBASE_PROJECT_ID } = process.env;
  if (!IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_PUBLIC_KEY || !REACT_APP_FIREBASE_PROJECT_ID) {
    console.error('upload-auth: missing environment variables, see .env.example');
    return reply(500, { error: 'Not configured' });
  }

  const idToken = (event.headers.authorization || '').replace(/^Bearer /, '');
  try {
    if (!(await isAdmin(idToken))) {
      return reply(403, { error: 'Forbidden' });
    }
  } catch (error) {
    console.error('upload-auth:', error);
    return reply(502, { error: 'Could not check access' });
  }

  const token = crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + SIGNATURE_LIFETIME_SECONDS;
  const signature = crypto
    .createHmac('sha1', IMAGEKIT_PRIVATE_KEY)
    .update(token + expire)
    .digest('hex');
  return reply(200, { token, expire, signature, publicKey: IMAGEKIT_PUBLIC_KEY });
};
