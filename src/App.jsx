import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';

// Route-level code splitting keeps the initial bundle small (Recharts, jsPDF etc. load on demand).
const WhatIsEndo = lazy(() => import('./pages/WhatIsEndo.jsx'));
const Diagnostics = lazy(() => import('./pages/Diagnostics.jsx'));
const Treatments = lazy(() => import('./pages/Treatments.jsx'));
const CostCalculator = lazy(() => import('./pages/CostCalculator.jsx'));
const Tools = lazy(() => import('./pages/Tools.jsx'));
const FAQ = lazy(() => import('./pages/FAQ.jsx'));
const Articles = lazy(() => import('./pages/Articles.jsx'));
const ArticleReader = lazy(() => import('./pages/ArticleReader.jsx'));
const Nutrition = lazy(() => import('./pages/Nutrition.jsx'));
const Products = lazy(() => import('./pages/Products.jsx'));
const Impressum = lazy(() => import('./pages/Impressum.jsx'));
const Kontakt = lazy(() => import('./pages/Kontakt.jsx'));
const Datenschutz = lazy(() => import('./pages/Datenschutz.jsx'));
const Quellen = lazy(() => import('./pages/Quellen.jsx'));
const Facts = lazy(() => import('./pages/Facts.jsx'));
const LinkHub = lazy(() => import('./pages/LinkHub.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function App() {
  return (
    <Routes>
      {/* Link-in-bio page for Instagram/TikTok: standalone, without navbar/footer */}
      <Route path="/links" element={<Suspense fallback={<div className="min-h-screen" />}><LinkHub /></Suspense>} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/was-ist-endometriose" element={<WhatIsEndo />} />
        <Route path="/diagnostik" element={<Diagnostics />} />
        <Route path="/behandlungen" element={<Treatments />} />
        <Route path="/kostenrechner" element={<CostCalculator />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/artikel" element={<Articles />} />
        <Route path="/artikel/:slug" element={<ArticleReader />} />
        <Route path="/zahlen" element={<Facts />} />
        <Route path="/ernaehrung" element={<Nutrition />} />
        <Route path="/produkte" element={<Products />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/quellen" element={<Quellen />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
