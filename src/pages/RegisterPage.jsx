import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import { AksaraGlyph } from '../components/AksaraGlyph';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';
import { isSupabaseConfigured } from '../services/api';

export function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, user } = useLearning();
  const redirectTo = location.state?.from || '/progress';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationMsg, setConfirmationMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setConfirmationMsg('');

    if (!fullName.trim()) {
      setError('Nama lengkap wajib diisi.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal terdiri dari 6 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await register({ fullName, email, password });
      if (res.needsConfirmation) {
        setConfirmationMsg(
          'Pendaftaran berhasil! Silakan cek kotak masuk email kamu untuk mengonfirmasi akun sebelum masuk.'
        );
      } else {
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Gagal membuat akun baru.');
    } finally {
      setSubmitting(false);
    }
  };

  if (user) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
        <ManuscriptFrame className="p-6 sm:p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#35251E]">
            Akun Aktif
          </h1>
          <p className="text-sm text-[#674634]">
            Kamu sedang masuk sebagai <strong className="text-[#35251E]">{user.name}</strong>.
          </p>
          <Link
            to="/progress"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors"
          >
            Buka Progress Belajar
          </Link>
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
                character="ꦱ"
                slug="sa"
                categorySlug="nglegena"
                title="Aksara Sa"
                size="sm"
              />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E]">
              Daftar Akun SINAWU
            </h1>
            <p className="text-sm text-[#674634]">
              Buat akun pelajar untuk mencatat capaian belajar Aksara Jawamu.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 text-sm text-rose-900 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {confirmationMsg && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm text-emerald-950 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{confirmationMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="reg-name" className="block text-sm font-semibold text-[#35251E]">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Bima Pratama"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/55 text-sm text-[#35251E] placeholder:text-[#674634]/60 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="block text-sm font-semibold text-[#35251E]">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-email"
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
              <label htmlFor="reg-password" className="block text-sm font-semibold text-[#35251E]">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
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

            <div className="space-y-1.5">
              <label
                htmlFor="reg-confirm"
                className="block text-sm font-semibold text-[#35251E]"
              >
                Konfirmasi Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/55 text-sm text-[#35251E] placeholder:text-[#674634]/60 focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#35251E] text-[#F8F2E8] font-semibold text-sm sm:text-base hover:bg-[#674634] transition-all cursor-pointer disabled:opacity-60"
            >
              <UserPlus className="w-4 h-4" />
              <span>{submitting ? 'Mendaftarkan...' : 'Buat Akun'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#E8D9BE] text-center space-y-2">
            <p className="text-sm text-[#674634]">
              Sudah punya akun?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#35251E] underline decoration-[#B18A58] underline-offset-4 hover:text-[#674634]"
              >
                Masuk di sini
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
