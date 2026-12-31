import { isWebUrl } from '../utils/links';

// While being edited, each item is wrapped as { id, values }: the id identifies it even if it
// is moved or removed while a photo is still uploading.
let nextId = 1;
const wrap = (values) => ({ id: nextId++, values });

export const toDraft = (items) => items.map(wrap);
export const fromDraft = (draft) => draft.map(({ values }) => values);

/** New empty item with every field of the section. */
export function createItem(section) {
  const emptyValue = (field) => {
    if (field.type === 'images') return [];
    if (field.type === 'date') return new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
    return '';
  };
  return wrap(Object.fromEntries(section.fields.map((field) => [field.name, emptyValue(field)])));
}

/** Problems preventing the publication of an item, as messages for the admin. */
export function validateItem(section, values) {
  return section.fields.flatMap(({ name, label, type, required }) => {
    const value = values[name];
    const isEmpty = !value || value.length === 0 || (typeof value === 'string' && !value.trim());
    if (isEmpty) {
      return required ? [`« ${label} » est obligatoire.`] : [];
    }
    if (type === 'url' && !isWebUrl(value)) {
      return [`« ${label} » doit commencer par https://`];
    }
    return [];
  });
}
