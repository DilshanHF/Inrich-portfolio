import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import FurnitureCatalog from './pages/FurnitureCatalog';
import QualityCare from './pages/QualityCare';
import { Contact } from './pages/Contact';
import { InteriorServices } from './pages/InteriorServices';
import { InrichGroup } from './pages/InrichGroup';
export function App() {
  return <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/interior-services" element={<InteriorServices />} />
        <Route path="/furniture" element={<FurnitureCatalog />} />
        <Route path="/quality-care" element={<QualityCare />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/inrich-group" element={<InrichGroup />} />
      </Routes>
    </Layout>;
}