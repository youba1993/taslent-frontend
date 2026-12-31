// Checks firestore.rules and the upload function against the Firestore emulator.
// Run with "npm run test:firebase" (requires Java 11 or later).
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { before, test } = require('node:test');
const { handler } = require('../netlify/functions/upload-auth');

const PROJECT = 'demo-taslent';
const DOCUMENTS = `projects/${PROJECT}/databases/(default)/documents`;
const API = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1`;

Object.assign(process.env, {
  REACT_APP_FIREBASE_PROJECT_ID: PROJECT,
  IMAGEKIT_PUBLIC_KEY: 'public_test',
  IMAGEKIT_PRIVATE_KEY: 'private_test',
});

const base64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

/** ID token accepted by the emulator, which does not check signatures. */
function tokenFor(email, { verified = true, provider = 'google.com' } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: `https://securetoken.google.com/${PROJECT}`,
    aud: PROJECT,
    sub: email,
    user_id: email,
    iat: now,
    auth_time: now,
    exp: now + 3600,
    email,
    email_verified: verified,
    firebase: { sign_in_provider: provider, identities: {} },
  };
  return `${base64({ alg: 'none', typ: 'JWT' })}.${base64(payload)}.`;
}

const ADMIN = tokenFor('admin@example.com');
const STRANGER = tokenFor('stranger@example.com');
const OWNER = 'owner'; // Bypasses the rules, emulator only.

const request = async (path, token, options = {}) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  return (await fetch(`${API}/${path}`, { ...options, headers })).status;
};
const read = (path, token) => request(`${DOCUMENTS}/${path}`, token);

/** Publishes a section the way the dashboard does. */
function publish(section, version, token, { updatedBy = 'admin@example.com', extra = {} } = {}) {
  const write = {
    update: {
      name: `${DOCUMENTS}/content/${section}`,
      fields: {
        items: { arrayValue: { values: [] } },
        version: { integerValue: version },
        updatedBy: { stringValue: updatedBy },
        ...extra,
      },
    },
    updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
  };
  return request(`${DOCUMENTS}:commit`, token, {
    method: 'POST',
    body: JSON.stringify({ writes: [write] }),
  });
}

const callUpload = (token, httpMethod = 'POST') =>
  handler({ httpMethod, headers: token ? { authorization: `Bearer ${token}` } : {} });

before(async () => {
  const seeded = await request(`${DOCUMENTS}/admins?documentId=admin@example.com`, OWNER, {
    method: 'POST',
    body: JSON.stringify({ fields: {} }),
  });
  assert.equal(seeded, 200);
});

test('an admin publishes, everybody reads', async () => {
  assert.equal(await publish('news', 1, ADMIN), 200);
  assert.equal(await read('content/news'), 200);
  assert.equal(await publish('news', 2, ADMIN), 200);
});

test('an outdated or skipped version is refused', async () => {
  assert.equal(await publish('gallery', 1, ADMIN), 200);
  assert.equal(await publish('gallery', 1, ADMIN), 403);
  assert.equal(await publish('gallery', 3, ADMIN), 403);
});

test('the case of the email does not matter', async () => {
  assert.equal(await publish('banners', 1, tokenFor('Admin@Example.com')), 200);
});

test('nobody else can publish', async () => {
  const intruders = [
    undefined,
    STRANGER,
    tokenFor('admin@example.com', { verified: false }),
    tokenFor('admin@example.com', { provider: 'password' }),
  ];
  for (const token of intruders) {
    assert.equal(await publish('clubs', 1, token), 403);
  }
});

test('an admin cannot store anything else', async () => {
  assert.equal(await publish('unknown', 1, ADMIN), 403);
  assert.equal(await publish('clubs', 1, ADMIN, { updatedBy: 'other@example.com' }), 403);
  assert.equal(await publish('clubs', 1, ADMIN, { extra: { x: { nullValue: null } } }), 403);
  assert.equal(await request(`${DOCUMENTS}/content/news`, ADMIN, { method: 'DELETE' }), 403);
});

test('the list of admins is private and read-only', async () => {
  assert.equal(await read('admins/admin@example.com', ADMIN), 200);
  assert.equal(await read('admins/admin@example.com', STRANGER), 403);
  assert.equal(await read('admins', ADMIN), 403);
  const addition = { method: 'POST', body: JSON.stringify({ fields: {} }) };
  for (const token of [ADMIN, STRANGER]) {
    const path = `${DOCUMENTS}/admins?documentId=stranger@example.com`;
    assert.equal(await request(path, token, addition), 403);
  }
});

test('an admin gets a valid upload signature', async () => {
  const response = await callUpload(ADMIN);
  assert.equal(response.statusCode, 200);
  const { token, expire, signature, publicKey } = JSON.parse(response.body);
  const expected = crypto
    .createHmac('sha1', 'private_test')
    .update(token + expire)
    .digest('hex');
  assert.equal(signature, expected);
  assert.equal(publicKey, 'public_test');
  const lifetime = expire - Date.now() / 1000;
  assert.ok(lifetime > 0 && lifetime < 3600, 'ImageKit requires less than one hour');
});

test('nobody else gets an upload signature', async () => {
  assert.equal((await callUpload(ADMIN, 'GET')).statusCode, 405);
  for (const token of [undefined, 'garbage', 'a.b.c', STRANGER]) {
    assert.equal((await callUpload(token)).statusCode, 403);
  }
});
