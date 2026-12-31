import React, { useEffect, useState } from 'react';
import { isAdmin, onUserChange, signInWithGoogle, signOut } from '../services/authService';
import SectionEditor from './SectionEditor';
import { sections } from './sections';

// Closing the Google window is a choice, not an error.
const CANCELLED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'];

/** Signs the admin in with Google, then shows the editor of the chosen section. */
const Dashboard = () => {
  // access: 'checking' | 'signedOut' | 'denied' | 'granted' | 'error'
  const [session, setSession] = useState({ access: 'checking', user: null });
  const [signInFailed, setSignInFailed] = useState(false);
  const [section, setSection] = useState(sections[0]);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    let latestUser; // Ignores the answer for a user who has signed out since.
    const unsubscribe = onUserChange(async (user) => {
      latestUser = user;
      if (!user) {
        setSession({ access: 'signedOut', user: null });
        return;
      }
      setSession({ access: 'checking', user });
      let access;
      try {
        access = (await isAdmin(user)) ? 'granted' : 'denied';
      } catch (error) {
        console.error(error);
        access = 'error';
      }
      if (latestUser === user) {
        setSession({ access, user });
      }
    });
    return () => {
      latestUser = undefined;
      unsubscribe();
    };
  }, []);

  const handleSignIn = async () => {
    setSignInFailed(false);
    try {
      await signInWithGoogle();
    } catch (error) {
      if (!CANCELLED.includes(error.code)) {
        console.error(error);
        setSignInFailed(true);
      }
    }
  };

  const confirmLeaving = () =>
    !dirty || window.confirm('Les modifications non publiées seront perdues. Continuer ?');

  const { access, user } = session;

  if (access === 'checking') {
    return <p role="status">Vérification de l’accès…</p>;
  }

  if (access === 'signedOut') {
    return (
      <>
        <p>Connectez-vous avec un compte Google autorisé.</p>
        <button type="button" className="admin-primary" onClick={handleSignIn}>
          Se connecter avec Google
        </button>
        {signInFailed && (
          <p className="admin-message admin-error" role="alert">
            La connexion a échoué. Réessayez.
          </p>
        )}
      </>
    );
  }

  const account = (
    <p className="admin-account">
      {user.email}{' '}
      <button type="button" onClick={() => confirmLeaving() && signOut()}>
        Se déconnecter
      </button>
    </p>
  );

  if (access !== 'granted') {
    return (
      <>
        {account}
        <p className="admin-message admin-error" role="alert">
          {access === 'denied'
            ? 'Ce compte n’est pas autorisé à modifier le site.'
            : 'L’accès n’a pas pu être vérifié. Rechargez la page.'}
        </p>
      </>
    );
  }

  return (
    <>
      {account}
      <nav className="admin-tabs" aria-label="Rubriques">
        {sections.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-current={item === section}
            onClick={() => item !== section && confirmLeaving() && setSection(item)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <SectionEditor key={section.key} section={section} user={user} onDirtyChange={setDirty} />
    </>
  );
};

export default Dashboard;
