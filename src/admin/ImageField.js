import React, { useState } from 'react';
import { uploadImage } from '../services/uploadService';

/**
 * Photo field, for one photo or several (`multiple`). `onChange` receives a function that
 * computes the new list from the current one, because uploads finish at any time.
 */
const ImageField = ({ label, images, multiple, user, onChange, onUploading }) => {
  const [pending, setPending] = useState(0);
  const [errors, setErrors] = useState([]);

  const handleFiles = async (event) => {
    const files = [...event.target.files];
    event.target.value = ''; // Allows choosing the same file again.
    setErrors([]);
    setPending(files.length);
    onUploading(1);

    // One at a time, to keep the chosen order and spare slow connections.
    for (const file of files) {
      try {
        const url = await uploadImage(file, user);
        onChange((current) => (multiple ? [...current, url] : [url]));
      } catch (error) {
        console.error(error);
        setErrors((current) => [...current, error.message]);
      }
      setPending((count) => count - 1);
    }
    onUploading(-1);
  };

  return (
    <fieldset className="admin-images">
      <legend>{label}</legend>
      <div className="admin-thumbnails">
        {images.map((url, index) => (
          <div key={`${url}-${index}`} className="admin-thumbnail">
            <img src={url} alt="" />
            {multiple && (
              <button
                type="button"
                aria-label={`Retirer la photo ${index + 1}`}
                onClick={() => onChange((current) => current.filter((_, i) => i !== index))}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
      <label className="admin-upload">
        {multiple ? 'Ajouter des photos' : 'Choisir une photo'}
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={pending > 0}
          onChange={handleFiles}
        />
      </label>
      {pending > 0 && <p role="status">Envoi en cours… ({pending})</p>}
      {errors.map((message, index) => (
        <p key={index} className="admin-error" role="alert">
          {message}
        </p>
      ))}
    </fieldset>
  );
};

export default ImageField;
