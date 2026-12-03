import React, { useCallback, useEffect, useState } from 'react';
import {
  fetchCategories,
  fetchLearnedMaterialIds,
  fetchMaterials,
  fetchQuizResults,
  getLearnedMaterialIds,
  markMaterialLearned,
  toggleMaterialLearned,
} from '../services/api';
import {
  getActiveSessionUserSync,
  getCurrentUser,
  getSupabaseClient,
  loginAccount,
  logoutAccount,
  registerAccount,
  updateUserProfile,
} from '../services/auth';
import { LearningContext } from './useLearning';

export function LearningProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [user, setUser] = useState(() => getActiveSessionUserSync());
  const [learnedIds, setLearnedIds] = useState(() => getLearnedMaterialIds());
  const [quizHistory, setQuizHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshQuizHistory = useCallback(async () => {
    const results = await fetchQuizResults();
    setQuizHistory(results);
    return results;
  }, []);

  const syncUserScopedData = useCallback(async () => {
    const [learned, results] = await Promise.all([
      fetchLearnedMaterialIds(),
      fetchQuizResults(),
    ]);
    setLearnedIds(learned);
    setQuizHistory(results);
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      setLoading(true);
      const [sessionUser, cats, mats] = await Promise.all([
        getCurrentUser(),
        fetchCategories(),
        fetchMaterials(),
      ]);
      if (!active) return;
      setUser(sessionUser);
      setCategories(cats);
      setMaterials(mats);
      const [learned, results] = await Promise.all([
        fetchLearnedMaterialIds(),
        fetchQuizResults(),
      ]);
      if (!active) return;
      setLearnedIds(learned);
      setQuizHistory(results);
      setLoading(false);
    }
    init();

    const client = getSupabaseClient();
    let subscription = null;
    if (client) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        if (!active) return;
        const nextUser = session?.user
          ? {
              id: session.user.id,
              email: session.user.email,
              name:
                session.user.user_metadata?.full_name ||
                session.user.email?.split('@')[0] ||
                'Pelajar',
              avatarUrl: session.user.user_metadata?.avatar_url || '',
              provider: 'supabase',
            }
          : null;
        setUser(nextUser);
        syncUserScopedData();
      });
      subscription = data?.subscription || null;
    }

    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, [syncUserScopedData]);

  useEffect(() => {
    const onProgressUpdate = (e) => {
      if (Array.isArray(e.detail)) {
        setLearnedIds(e.detail);
      } else {
        setLearnedIds(getLearnedMaterialIds());
      }
    };
    const onAuthChanged = (e) => {
      setUser(e.detail || null);
      syncUserScopedData();
    };
    window.addEventListener('sinawu:progress-updated', onProgressUpdate);
    window.addEventListener('sinawu:auth-changed', onAuthChanged);
    return () => {
      window.removeEventListener('sinawu:progress-updated', onProgressUpdate);
      window.removeEventListener('sinawu:auth-changed', onAuthChanged);
    };
  }, [syncUserScopedData]);

  const login = useCallback(
    async (credentials) => {
      const res = await loginAccount(credentials);
      setUser(res.user);
      await syncUserScopedData();
      return res;
    },
    [syncUserScopedData]
  );

  const register = useCallback(
    async (payload) => {
      const res = await registerAccount(payload);
      if (res.user) {
        setUser(res.user);
        await syncUserScopedData();
      }
      return res;
    },
    [syncUserScopedData]
  );

  const logout = useCallback(async () => {
    await logoutAccount();
    setUser(null);
    await syncUserScopedData();
  }, [syncUserScopedData]);

  const updateProfile = useCallback(async (profilePayload) => {
    const updated = await updateUserProfile(profilePayload);
    setUser(updated);
    return updated;
  }, []);

  const toggleLearned = useCallback((materialId) => {
    const next = toggleMaterialLearned(materialId);
    setLearnedIds(next);
  }, []);

  const setLearned = useCallback((materialId, value = true) => {
    const next = markMaterialLearned(materialId, value);
    setLearnedIds(next);
  }, []);

  const isLearned = useCallback(
    (materialId) => learnedIds.includes(Number(materialId)),
    [learnedIds]
  );

  return (
    <LearningContext.Provider
      value={{
        categories,
        materials,
        user,
        learnedIds,
        quizHistory,
        loading,
        login,
        register,
        logout,
        updateProfile,
        toggleLearned,
        setLearned,
        isLearned,
        refreshQuizHistory,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}
