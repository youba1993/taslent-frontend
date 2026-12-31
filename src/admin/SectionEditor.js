import React, { useCallback, useEffect, useState } from 'react';
import { defaultContent } from '../data/defaultContent';
import { ConflictError, fetchSection, publishSection } from '../services/contentService';
import { createItem, fromDraft, toDraft, validateItem } from './draft';
import ItemForm from './ItemForm';

/**
 * Edits one section. Changes stay on this screen until "Publier" sends the whole section.
 * `onDirtyChange` tells the parent whether something would be lost by leaving.
 */
const SectionEditor = ({ section, user, onDirtyChange }) => {
  const [draft, setDraft] = useState(null); // null while loading
  const [version, setVersion] = useState(0);
  const [openId, setOpenId] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text }

  const load = useCallback(async () => {
    setDraft(null);
    setMessage(null);
    setOpenId(null);
    try {
      const published = await fetchSection(section.key);
      setDraft(toDraft(published ? published.items : defaultContent[section.key]));
      setVersion(published ? published.version : 0);
      setDirty(false);
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Le contenu n’a pas pu être chargé.' });
    }
  }, [section]);

  useEffect(() => {
    load();
  }, [load]);

  const hasUnsavedWork = dirty || uploads > 0;
  useEffect(() => {
    onDirtyChange(hasUnsavedWork);
    if (!hasUnsavedWork) {
      return undefined;
    }
    // Asks for confirmation before closing the tab or leaving the page.
    const warn = (event) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasUnsavedWork, onDirtyChange]);

  const edit = (update) => {
    setDraft(update);
    setDirty(true);
    setMessage(null);
  };

  const updateItem = (id, update) =>
    edit((items) =>
      items.map((item) => (item.id === id ? { ...item, values: update(item.values) } : item)),
    );

  const addItem = () => {
    const item = createItem(section);
    // The latest news come first; elsewhere new items go to the end.
    edit((items) => (section.sortedByDate ? [item, ...items] : [...items, item]));
    setOpenId(item.id);
  };

  const moveItem = (index, offset) =>
    edit((items) => {
      const moved = [...items];
      [moved[index], moved[index + offset]] = [moved[index + offset], moved[index]];
      return moved;
    });

  const removeItem = (id) => {
    if (window.confirm('Supprimer cet élément ?')) {
      edit((items) => items.filter((item) => item.id !== id));
    }
  };

  const discard = () => {
    if (window.confirm('Abandonner les modifications non publiées ?')) {
      load();
    }
  };

  const publish = async () => {
    const invalid = draft.find((item) => validateItem(section, item.values).length > 0);
    if (invalid) {
      setOpenId(invalid.id);
      setMessage({ type: 'error', text: validateItem(section, invalid.values).join(' ') });
      return;
    }

    setPublishing(true);
    setMessage(null);
    try {
      setVersion(await publishSection(section.key, fromDraft(draft), version, user.email));
      setDirty(false);
      setOpenId(null);
      setMessage({ type: 'success', text: 'Modifications publiées. Elles sont en ligne.' });
    } catch (error) {
      console.error(error);
      setMessage({
        type: 'error',
        text:
          error instanceof ConflictError
            ? 'Une autre personne a modifié cette rubrique entre-temps. Copiez vos textes, puis abandonnez vos modifications pour charger sa version.'
            : 'La publication a échoué. Vos modifications sont toujours sur cette page : réessayez.',
      });
    } finally {
      setPublishing(false);
    }
  };

  const messageBox = message && (
    <p className={`admin-message admin-${message.type}`} role="alert">
      {message.text}
    </p>
  );

  if (!draft) {
    return messageBox ? (
      <>
        {messageBox}
        <button type="button" onClick={load}>
          Réessayer
        </button>
      </>
    ) : (
      <p role="status">Chargement…</p>
    );
  }

  const titleOf = (values, index) => values[section.titleField] || `Élément ${index + 1}`;

  return (
    <section>
      <h2>{section.label}</h2>
      <p>{section.help}</p>

      <div className="admin-toolbar">
        {!section.fixed && (
          <button type="button" disabled={publishing} onClick={addItem}>
            Ajouter
          </button>
        )}
        <button
          type="button"
          className="admin-primary"
          disabled={!dirty || uploads > 0 || publishing}
          onClick={publish}
        >
          {publishing ? 'Publication…' : 'Publier'}
        </button>
        {dirty && (
          <button type="button" disabled={uploads > 0 || publishing} onClick={discard}>
            Abandonner
          </button>
        )}
      </div>
      {messageBox}

      {/* Nothing can change while publishing, or the change would be marked as published. */}
      <fieldset className="admin-items" disabled={publishing}>
        {draft.length === 0 && <p>Aucun élément pour le moment.</p>}
        <ul>
          {draft.map(({ id, values }, index) => {
            const title = titleOf(values, index);
            const thumbnail = values.image || values.images?.[0];
            const isOpen = id === openId;
            return (
              <li key={id} className="admin-item">
                <div className="admin-item-header">
                  {thumbnail && <img src={thumbnail} alt="" />}
                  <strong>{title}</strong>
                  {values.date && <span>{values.date}</span>}
                  <span className="admin-item-actions">
                    {!section.fixed && !section.sortedByDate && (
                      <>
                        <button
                          type="button"
                          aria-label={`Monter ${title}`}
                          disabled={index === 0}
                          onClick={() => moveItem(index, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          aria-label={`Descendre ${title}`}
                          disabled={index === draft.length - 1}
                          onClick={() => moveItem(index, 1)}
                        >
                          ↓
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Fermer' : 'Modifier'} ${title}`}
                      onClick={() => setOpenId(isOpen ? null : id)}
                    >
                      {isOpen ? 'Fermer' : 'Modifier'}
                    </button>
                    {!section.fixed && (
                      <button
                        type="button"
                        aria-label={`Supprimer ${title}`}
                        onClick={() => removeItem(id)}
                      >
                        Supprimer
                      </button>
                    )}
                  </span>
                </div>
                {/* Kept mounted when closed, so that uploads in progress stay visible. */}
                <div hidden={!isOpen}>
                  <ItemForm
                    section={section}
                    values={values}
                    user={user}
                    onChange={(update) => updateItem(id, update)}
                    onUploading={(change) => setUploads((count) => count + change)}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </section>
  );
};

export default SectionEditor;
