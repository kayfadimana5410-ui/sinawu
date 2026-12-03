import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { RequireAuth } from './components/RequireAuth';
import { LearningProvider } from './context/LearningContext';
import { BerandaPage } from './pages/BerandaPage';
import { DetailMateriPage } from './pages/DetailMateriPage';
import { HasilKuisPage } from './pages/HasilKuisPage';
import { KuisPage } from './pages/KuisPage';
import { LatihanPage } from './pages/LatihanPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilPage } from './pages/ProfilPage';
import { ProgressPage } from './pages/ProgressPage';
import { PustakaPage } from './pages/PustakaPage';
import { RegisterPage } from './pages/RegisterPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <LearningProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<BerandaPage />} />
            <Route path="/pustaka" element={<PustakaPage />} />
            <Route path="/materi/:id" element={<DetailMateriPage />} />
            <Route path="/latihan" element={<LatihanPage />} />
            <Route
              path="/kuis"
              element={
                <RequireAuth reason="Masuk atau daftar akun terlebih dahulu untuk mengikuti Kuis dan mencatat nilaimu.">
                  <KuisPage />
                </RequireAuth>
              }
            />
            <Route
              path="/hasil-kuis"
              element={
                <RequireAuth reason="Masuk atau daftar akun untuk melihat Hasil Kuis pribadimu.">
                  <HasilKuisPage />
                </RequireAuth>
              }
            />
            <Route
              path="/progress"
              element={
                <RequireAuth reason="Masuk atau daftar akun untuk melihat dan menyimpan Progress Belajarmu.">
                  <ProgressPage />
                </RequireAuth>
              }
            />
            <Route
              path="/profil"
              element={
                <RequireAuth reason="Masuk atau daftar akun untuk mengelola Profil pribadimu.">
                  <ProfilPage />
                </RequireAuth>
              }
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/daftar" element={<RegisterPage />} />
            <Route path="/register" element={<Navigate to="/daftar" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LearningProvider>
  );
}

export default App;
