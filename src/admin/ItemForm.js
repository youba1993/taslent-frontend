import React from 'react';
import ImageField from './ImageField';

const INPUT_TYPES = { text: 'text', url: 'url', date: 'date' };

/** Form of one item, built from the fields of its section. */
const ItemForm = ({ section, values, user, onChange, onUploading }) => (
  <div className="admin-form">
    {section.fields.map(({ name, label, type }) => {
      const setValue = (value) => onChange((current) => ({ ...current, [name]: value }));

      if (type === 'image' || type === 'images') {
        const multiple = type === 'images';
        const toList = (value) => (multiple ? value : [value].filter(Boolean));
        return (
          <ImageField
            key={name}
            label={label}
            multiple={multiple}
            images={toList(values[name])}
            user={user}
            onUploading={onUploading}
            onChange={(update) =>
              onChange((current) => {
                const images = update(toList(current[name]));
                return { ...current, [name]: multiple ? images : images[0] };
              })
            }
          />
        );
      }

      const InputTag = type === 'textarea' ? 'textarea' : 'input';
      return (
        <label key={name}>
          {label}
          <InputTag
            {...(type === 'textarea' ? { rows: 6 } : { type: INPUT_TYPES[type] })}
            value={values[name] ?? ''}
            onChange={(event) => setValue(event.target.value)}
          />
        </label>
      );
    })}
  </div>
);

export default ItemForm;
