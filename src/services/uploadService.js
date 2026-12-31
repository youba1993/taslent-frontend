const SIGNATURE_URL = '/.netlify/functions/upload-auth';
const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';
const MAX_SIZE_MB = 20;

/** Uploads a photo to ImageKit and returns its address. Errors carry a message for the admin. */
export async function uploadImage(file, user) {
  if (!file.type.startsWith('image/')) {
    throw new Error(`« ${file.name} » n'est pas une image.`);
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    throw new Error(`« ${file.name} » dépasse ${MAX_SIZE_MB} Mo.`);
  }

  // A signature is valid for one upload, and is only delivered to admins.
  const signatureResponse = await fetch(SIGNATURE_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await user.getIdToken()}` },
  });
  if (!signatureResponse.ok) {
    throw new Error("L'envoi de photos a été refusé ou n'est pas configuré.");
  }
  const { publicKey, signature, expire, token } = await signatureResponse.json();

  const form = new FormData();
  form.append('file', file);
  form.append('fileName', file.name);
  form.append('folder', '/Taslent/Dashboard');
  form.append('publicKey', publicKey);
  form.append('signature', signature);
  form.append('expire', expire);
  form.append('token', token);
  const uploadResponse = await fetch(IMAGEKIT_UPLOAD_URL, { method: 'POST', body: form });
  if (!uploadResponse.ok) {
    throw new Error(`L'envoi de « ${file.name} » a échoué.`);
  }
  return (await uploadResponse.json()).url;
}
