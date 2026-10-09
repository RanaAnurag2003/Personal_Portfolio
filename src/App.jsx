import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Layout from './components/common/Layout';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

import './index.css';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
