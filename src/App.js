import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import PublicLayout from './components/layout/PublicLayout';
import Accueil from './pages/Accueil';
import Actualites from './pages/Actualites';
import Clubs from './pages/Clubs';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import VieLocale from './pages/VieLocale';
import Village from './pages/Village';

// Loaded on demand: visitors never download the dashboard.
const AdminPage = lazy(() => import('./admin/AdminPage'));

/** Declares every URL of the site. Published URLs must not change: people have bookmarked them. */
function App() {
  return (
    <Routes>
      <Route
        path="/admin"
        element={
          <Suspense fallback={null}>
            <AdminPage />
          </Suspense>
        }
      />
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/village" element={<Village />} />
        <Route path="/vielocale" element={<VieLocale />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/acctualite" element={<Actualites />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/term" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
