import React from 'react';
import ImageSlider from '../common/ImageSlider';
import './NewsList.css';

// Dates are stored as YYYY-MM-DD, without a time zone.
const formatDate = (date) =>
  new Date(date).toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

/** News published from the dashboard, most recent first. */
const NewsList = ({ news }) => (
  <section className="news-list">
    {[...news]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((item) => (
        <article key={`${item.date}-${item.title}`} className="news-item">
          <h3>{item.title}</h3>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          {item.images.length > 0 && (
            <div className="news-images">
              <ImageSlider images={item.images} label={item.title} />
            </div>
          )}
          <p>{item.text}</p>
        </article>
      ))}
  </section>
);

export default NewsList;
