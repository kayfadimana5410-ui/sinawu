import { createContext, useContext } from 'react';

export const LearningContext = createContext(null);

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning harus digunakan di dalam LearningProvider');
  }
  return ctx;
}
