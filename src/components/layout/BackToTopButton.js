import React, { useEffect, useState } from 'react';

// Distance scrolled, in pixels, before the button appears.
const VISIBLE_AFTER = 20;

/** Floating button that brings the visitor back to the top of the page. */
const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > VISIBLE_AFTER);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility);
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Retour en haut de la page"
      style={{ display: visible ? 'block' : 'none' }}
      onClick={() => window.scrollTo(0, 0)}
    >
      <i className="fa-solid fa-arrow-up"></i>
    </button>
  );
};

export default BackToTopButton;
