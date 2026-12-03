import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';
import { isSupabaseConfigured } from '../services/api';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user } = useLearning();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const redirectTo = location.state?.from || '/progress';
  const redirectReason = location.state?.reason || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Mohon isi email dan kata sandi terlebih dahulu.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Gagal masuk ke akun.');
    } finally {
      setSubmitting(false);
    }
  };

  if (user) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
        <ManuscriptFrame className="p-6 sm:p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#35251E]">
            Kamu Sudah Masuk
          </h1>
          <p className="text-sm text-[#674634]">
            Sedang masuk sebagai <strong className="text-[#35251E]">{user.name}</strong> ({user.email}).
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/progress"
              className="px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors"
            >
              Lihat Progress Belajar
            </Link>
            <Link
              to="/pustaka"
              className="px-5 py-2.5 rounded-xl border border-[#B18A58] text-[#35251E] text-sm font-semibold hover:bg-[#E8D9BE]/60 transition-colors"
            >
              Buka Pustaka Aksara
            </Link>
          </div>
        </ManuscriptFrame>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <ManuscriptFrame className="p-6 sm:p-10">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center rounded-2xl bg-[#F8F2E8] border border-[#DECBB0] p-2 mb-1">
              <AksaraGlyph
                character="ꦲ"
                slug="ha"
                categorySlug="nglegena"
                title="Aksara Ha"
                size="sm"
              />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              Masuk ke SINAWU
            </h1>
            <p className="text-sm text-[#674634]">
              Simpan perkembangan materi dan riwayat nilai kuismu di akun pribadimu.
            </p>
          </div>

          {redirectReason && !error && (
            <div
              role="status"
              className="rounded-xl bg-[#E8D9BE]/75 border border-[#B18A58] px-4 py-3 text-sm text-[#35251E] flex items-start gap-2.5"
            >
              <Lock className="w-4 h-4 text-[#674634] shrink-0 mt-0.5" />
              <span>{redirectReason}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 text-sm text-rose-900 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#35251E]">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/55 text-sm text-[#35251E] placeholder:text-[#674634]/60 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-[#35251E]"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/55 text-sm text-[#35251E] placeholder:text-[#674634]/60 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#674634] hover:text-[#35251E] cursor-pointer"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#35251E] text-[#F8F2E8] font-semibold text-sm sm:text-base hover:bg-[#674634] transition-all cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              <span>{submitting ? 'Memproses...' : 'Masuk'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#E8D9BE] text-center space-y-2">
            <p className="text-sm text-[#674634]">
              Belum punya akun?{' '}
              <Link
                to="/daftar"
                state={{ from: redirectTo }}
                className="font-semibold text-[#35251E] underline decoration-[#B18A58] underline-offset-4 hover:text-[#674634]"
              >
                Daftar di sini
              </Link>
            </p>
            <p className="text-[11px] text-[#674634]/85">
              Mode autentikasi:{' '}
              {isSupabaseConfigured()
                ? 'Supabase Auth Aktif'
                : 'Akun Lokal Browser (siap dihubungkan ke Supabase)'}
            </p>
          </div>
        </div>
      </ManuscriptFrame>
    </div>
  );
}
