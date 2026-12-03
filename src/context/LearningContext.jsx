import React, { useCallback, useEffect, useState } from 'react';
import {
  fetchCategories,
  fetchLearnedMaterialIds,
  fetchMaterials,
  fetchQuizResults,
  getLearnedMaterialIds,
  getSyncDiagnostics,
  markMaterialLearned,
  toggleMaterialLearned,
} from '../services/api';
import {
  getActiveSessionUserSync,
  getCurrentUser,
  loginAccount,
  logoutAccount,
  normalizeAuthUser,
  persistActiveSessionUser,
  registerAccount,
  updateUserProfile,
} from '../services/auth';
import { getSupabaseClient } from '../services/supabaseClient';
import { LearningContext } from './useLearning';

export function LearningProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [user, setUser] = useState(() => getActiveSessionUserSync());
  const [learnedIds, setLearnedIds] = useState(() => getLearnedMaterialIds());
  const [quizHistory, setQuizHistory] = useState([]);
  const [syncInfo, setSyncInfo] = useState(() => getSyncDiagnostics());
  const [loading, setLoading] = useState(true);

  const syncUserScopedData = useCallback(async (userId = null) => {
    const [learned, results] = await Promise.all([
      fetchLearnedMaterialIds(userId),
      fetchQuizResults(userId),
    ]);
    setLearnedIds(learned);
    setQuizHistory(results);
    setSyncInfo(getSyncDiagnostics());
  }, []);

  const refreshQuizHistory = useCallback(async () => {
    const results = await fetchQuizResults(user?.id || null);
    setQuizHistory(results);
    return results;
  }, [user?.id]);

  const refreshProgress = useCallback(async () => {
    await syncUserScopedData(user?.id || null);
  }, [syncUserScopedData, user?.id]);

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
      const uid = sessionUser?.id || null;
      const [learned, results] = await Promise.all([
        fetchLearnedMaterialIds(uid),
        fetchQuizResults(uid),
      ]);
      if (!active) return;
      setLearnedIds(learned);
      setQuizHistory(results);
      setSyncInfo(getSyncDiagnostics());
      setLoading(false);
    }
    init();

    const client = getSupabaseClient();
    let subscription = null;
    if (client) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        if (!active) return;
        const nextUser = session?.user
          ? normalizeAuthUser({ ...session.user, provider: 'supabase' })
          : null;
        persistActiveSessionUser(nextUser);
        setUser(nextUser);
        void syncUserScopedData(nextUser?.id || null);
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
        setLearnedIds(getLearnedMaterialIds(user?.id || null));
      }
    };
    const onAuthChanged = (e) => {
      const nextUser = e.detail || null;
      setUser(nextUser);
      void syncUserScopedData(nextUser?.id || null);
    };
    window.addEventListener('sinawu:progress-updated', onProgressUpdate);
    window.addEventListener('sinawu:auth-changed', onAuthChanged);
    return () => {
      window.removeEventListener('sinawu:progress-updated', onProgressUpdate);
      window.removeEventListener('sinawu:auth-changed', onAuthChanged);
    };
  }, [syncUserScopedData, user?.id]);

  const login = useCallback(
    async (credentials) => {
      const res = await loginAccount(credentials);
      setUser(res.user);
      await syncUserScopedData(res.user?.id || null);
      return res;
    },
    [syncUserScopedData]
  );

  const register = useCallback(
    async (payload) => {
      const res = await registerAccount(payload);
      if (res.user) {
        setUser(res.user);
        await syncUserScopedData(res.user.id);
      }
      return res;
    },
    [syncUserScopedData]
  );

  const logout = useCallback(async () => {
    await logoutAccount();
    setUser(null);
    await syncUserScopedData(null);
  }, [syncUserScopedData]);

  const updateProfile = useCallback(async (profilePayload) => {
    const updated = await updateUserProfile(profilePayload);
    setUser(updated);
    return updated;
  }, []);

  const toggleLearned = useCallback(
    (materialId) => {
      const next = toggleMaterialLearned(materialId, user?.id || null);
      setLearnedIds(next);
    },
    [user?.id]
  );

  const setLearned = useCallback(
    (materialId, value = true) => {
      const next = markMaterialLearned(materialId, value, user?.id || null);
      setLearnedIds(next);
    },
    [user?.id]
  );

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
        refreshProgress,
        syncInfo,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}
