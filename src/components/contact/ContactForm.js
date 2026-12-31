import React, { useState } from 'react';
import './ContactForm.css';

// Netlify detects forms in the static HTML only: keep these field names in sync
// with the hidden "contact" form in public/index.html.
const ContactForm = () => {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  }

  return (
    <div className="form-container">
      <h1>Envoyez-nous vos messages</h1>
      <form id="contact" name="contact" method="POST" onSubmit={handleSubmit}>
        <input type="hidden" name="form-name" value="contact" />
        <input required type="text" name="nom" id="nom" placeholder="Nom" aria-label="Nom" />
        <input
          required
          type="text"
          name="prenom"
          id="prenom"
          placeholder="Prénom"
          aria-label="Prénom"
        />
        <input
          required
          type="email"
          name="email"
          id="email"
          placeholder="Email"
          aria-label="Email"
        />
        <input
          required
          type="tel"
          name="tel"
          id="tel"
          placeholder="Numéro de téléphone"
          aria-label="Numéro de téléphone"
        />
        <input
          required
          type="text"
          name="sujet"
          id="sujet"
          placeholder="Sujet"
          aria-label="Sujet"
        />
        <textarea
          name="message"
          id="message"
          placeholder="Ecrivez votre message ici.."
          aria-label="Message"
          rows={4}
        ></textarea>
        <button type="submit" disabled={status === 'sending'}>
          Envoyez
        </button>
        <p className="form-status" role="status">
          {status === 'sent' && 'Votre message a bien été envoyé. Merci !'}
          {status === 'error' && "L'envoi a échoué. Veuillez réessayer plus tard."}
        </p>
      </form>
    </div>
  );
};

export default ContactForm;
