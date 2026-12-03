import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  Camera,
  CheckCircle2,
  Cloud,
  HardDrive,
  LineChart,
  LogOut,
  Mail,
  Save,
  Trash2,
  User,
} from 'lucide-react';
import { ManuscriptFrame } from '../components/Ornaments';
import { useLearning } from '../context/useLearning';
import { isSupabaseConfigured } from '../services/api';

function resizeImageToDataUrl(file, maxSize = 240) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser tidak mendukung pemrosesan gambar.'));
          return;
        }
        // Crop center square
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxSize, maxSize);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'S';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfilPage() {
  const { user, materials, learnedIds, quizHistory, updateProfile, logout } = useLearning();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [fullName, setFullName] = useState(user?.name || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const supabaseActive = isSupabaseConfigured();
  const latestQuiz = quizHistory[0] || null;
  const totalMaterials = materials.length;
  const pct = totalMaterials > 0 ? Math.round((learnedIds.length / totalMaterials) * 100) : 0;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setMessage('');
    if (!file.type.startsWith('image/')) {
      setError('Mohon pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran gambar maksimal 5 MB.');
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file, 240);
      setAvatarUrl(dataUrl);
    } catch (err) {
      setError(err.message || 'Gagal memproses foto.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    try {
      await updateProfile({ fullName, avatarUrl });
      setMessage('Profil berhasil diperbarui.');
    } catch (err) {
      setError(err.message || 'Gagal menyimpan profil.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <ManuscriptFrame className="p-6 sm:p-10">
        <div className="space-y-8">
          {/* Header Profil & Avatar */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-[#E8D9BE]">
            <div className="relative group shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={`Foto profil ${fullName || user?.name}`}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-[#B18A58] shadow-md bg-[#F8F2E8]"
                />
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#35251E] text-[#F8F2E8] border-4 border-[#B18A58] shadow-md flex items-center justify-center font-display font-bold text-2xl sm:text-3xl">
                  {getInitials(fullName || user?.name)}
                </div>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#B18A58] text-[#FFFBF4] border-2 border-[#FFFBF4] flex items-center justify-center shadow hover:bg-[#674634] transition-colors cursor-pointer"
                title="Ubah foto profil"
                aria-label="Ubah foto profil"
              >
                <Camera className="w-4 h-4" />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="text-center sm:text-left space-y-1.5 flex-1 min-w-0">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58] block">
                Profil Pelajar SINAWU
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35251E] truncate">
                {user?.name}
              </h1>
              <p className="text-sm text-[#674634] inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#B18A58]" />
                <span className="truncate">{user?.email}</span>
              </p>

              <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F2E8] border border-[#B18A58]/60 text-xs font-semibold text-[#35251E] hover:bg-[#E8D9BE]/70 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#B18A58]" />
                  <span>Ganti Foto</span>
                </button>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl('')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Foto</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Info Status Sinkronisasi Akun */}
          <div
            className={`rounded-xl border px-4 py-3.5 text-xs sm:text-sm flex items-start gap-3 ${
              supabaseActive
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                : 'bg-[#E8D9BE]/55 border-[#B18A58]/50 text-[#35251E]'
            }`}
          >
            {supabaseActive ? (
              <Cloud className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <HardDrive className="w-5 h-5 text-[#B18A58] shrink-0 mt-0.5" />
            )}
            <div className="space-y-0.5">
              <p className="font-semibold">
                {supabaseActive
                  ? 'Sinkronisasi Cloud Aktif (Supabase)'
                  : 'Mode Akun Lokal Browser'}
              </p>
              <p className="opacity-90 leading-relaxed">
                {supabaseActive
                  ? 'Akun, progress belajar, dan hasil kuismu tersimpan di database Supabase sehingga dapat diakses dari HP maupun laptop.'
                  : 'Saat ini akun baru tersimpan di browser perangkat ini saja (localStorage). Untuk login dari HP dan laptop dengan akun yang sama, hubungkan Supabase di Environment Variables hosting.'}
              </p>
            </div>
          </div>

          {/* Form Edit Profil */}
          <form onSubmit={handleSave} className="space-y-4">
            {message && (
              <div
                role="status"
                className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm text-emerald-950 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 text-sm text-rose-900"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="profile-name"
                  className="block text-sm font-semibold text-[#35251E]"
                >
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#674634] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="profile-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8F2E8] border border-[#B18A58]/55 text-sm text-[#35251E] focus:outline-none focus:ring-2 focus:ring-[#B18A58]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-email"
                  className="block text-sm font-semibold text-[#35251E]"
                >
                  Email Akun
                </label>
                <input
                  id="profile-email"
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full px-4 py-3 rounded-xl bg-[#E8D9BE]/45 border border-[#DECBB0] text-sm text-[#674634] cursor-not-allowed"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#35251E] text-[#F8F2E8] text-sm font-semibold hover:bg-[#674634] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4 text-[#B18A58]" />
                <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-800 text-sm font-semibold hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Akun</span>
              </button>
            </div>
          </form>

          {/* Ringkasan Capaian Akun */}
          <div className="pt-4 border-t border-[#E8D9BE] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/progress"
              className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-4 hover:border-[#B18A58] transition-colors flex items-center justify-between"
            >
              <div>
                <span className="text-xs text-[#674634] block">Materi Dipelajari</span>
                <span className="font-display font-bold text-xl text-[#35251E]">
                  {learnedIds.length} / {totalMaterials} ({pct}%)
                </span>
              </div>
              <LineChart className="w-6 h-6 text-[#B18A58]" />
            </Link>

            <Link
              to="/progress"
              className="rounded-xl bg-[#F8F2E8] border border-[#DECBB0] p-4 hover:border-[#B18A58] transition-colors flex items-center justify-between"
            >
              <div>
                <span className="text-xs text-[#674634] block">Nilai Kuis Terakhir</span>
                <span className="font-display font-bold text-xl text-[#35251E]">
                  {latestQuiz ? `${latestQuiz.score} (${quizHistory.length} sesi)` : 'Belum ada kuis'}
                </span>
              </div>
              <Award className="w-6 h-6 text-[#B18A58]" />
            </Link>
          </div>
        </div>
      </ManuscriptFrame>
    </div>
  );
}
