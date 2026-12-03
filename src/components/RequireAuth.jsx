import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useLearning } from '../context/useLearning';

/**
 * Melindungi fitur evaluasi & pencatatan capaian (/kuis, /hasil-kuis, /progress)
 * agar tersimpan rapi ke akun pengguna.
 */
export function RequireAuth({ children, reason }) {
  const { user } = useLearning();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          reason:
            reason ||
            'Masuk atau daftar akun terlebih dahulu untuk mengakses Kuis dan menyimpan Progress Belajarmu.',
        }}
      />
    );
  }

  return children;
}
