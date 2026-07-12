import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import WhatIsEndo from './pages/WhatIsEndo.jsx';
import Diagnostics from './pages/Diagnostics.jsx';
import Treatments from './pages/Treatments.jsx';
import CostCalculator from './pages/CostCalculator.jsx';
import Tools from './pages/Tools.jsx';
import FAQ from './pages/FAQ.jsx';
import Impressum from './pages/Impressum.jsx';
import Datenschutz from './pages/Datenschutz.jsx';
import Quellen from './pages/Quellen.jsx';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/was-ist-endometriose" element={<WhatIsEndo />} />
        <Route path="/diagnostik" element={<Diagnostics />} />
        <Route path="/behandlungen" element={<Treatments />} />
        <Route path="/kostenrechner" element={<CostCalculator />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/quellen" element={<Quellen />} />
      </Route>
    </Routes>
  );
}

export default App;
