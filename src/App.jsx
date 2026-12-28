import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import CanvasHome from './components/CanvasHome';
import Clarity from '@microsoft/clarity';

const CaseStudyPage = lazy(() => import('./components/CaseStudyPage'));

const App = () => {
  useEffect(() => {
    // Microsoft Clarity Integration
    Clarity.init('vzk09jf34w');
  }, []);

  return (
    <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-white text-gray-500 text-sm">Loading...</div>}>
      <Routes>
        <Route path="/" element={<CanvasHome />} />
        <Route path="/project/:id" element={<CaseStudyPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
