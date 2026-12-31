import React, { lazy, Suspense } from 'react';
import { isFirebaseConfigured } from '../services/firebaseConfig';
import './AdminPage.css';

// Loads the Firebase SDK, which fails to start without a configuration.
const Dashboard = lazy(() => import('./Dashboard'));

/** Administration page (/admin). */
const AdminPage = () => (
  <main className="admin">
    <header className="admin-header">
      <h1>Administration</h1>
      <a href="/">Voir le site</a>
    </header>
    {isFirebaseConfigured ? (
      <Suspense fallback={<p role="status">Chargement…</p>}>
        <Dashboard />
      </Suspense>
    ) : (
      <p>Le tableau de bord n’est pas encore configuré : voir docs/dashboard-setup.md.</p>
    )}
  </main>
);

export default AdminPage;
