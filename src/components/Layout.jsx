import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  FileCheck2,
  Home,
  LineChart,
  LogIn,
  LogOut,
  Menu,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useLearning } from '../context/useLearning';
import { isSupabaseConfigured } from '../services/api';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/pustaka', label: 'Pustaka Aksara', icon: BookOpen },
  { to: '/latihan', label: 'Ruang Latihan', icon: Sparkles },
  { to: '/kuis', label: 'Kuis', icon: FileCheck2 },
  { to: '/progress', label: 'Progress Belajar', icon: LineChart },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useLearning();
  const navigate = useNavigate();
  const supabaseActive = isSupabaseConfigured();

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col manuscript-bg text-[#35251E]">
      {/* Header Navigasi Utama */}
      <header className="sticky top-0 z-40 border-b border-[#B18A58]/35 bg-[#F8F2E8]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 sm:h-18 flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none shrink-0"
              onClick={() => setMobileOpen(false)}
            >
              <div className="w-10 h-10 rounded-xl bg-[#35251E] text-[#E8D9BE] border border-[#B18A58] flex items-center justify-center shadow-sm group-hover:bg-[#674634] transition-colors">
                <span className="aksara-jawa text-xl leading-none pt-0.5" aria-hidden="true">
                  ꦱ
                </span>
              </div>
              <div className="leading-tight">
                <span className="font-display font-bold text-lg tracking-wide text-[#35251E] block">
                  SINAWU
                </span>
                <span className="text-[11px] font-medium text-[#674634] hidden sm:block">
                  Aksara Jawa Learning Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation (>=1024px) */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#35251E] text-[#F8F2E8] shadow-sm'
                        : 'text-[#674634] hover:text-[#35251E] hover:bg-[#E8D9BE]/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Desktop Auth Controls (>=1024px) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {user ? (
                <>
                  <Link
                    to="/profil"
                    title="Buka Profil Saya"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E8D9BE]/75 border border-[#B18A58]/50 text-xs font-semibold text-[#35251E] hover:bg-[#E8D9BE] transition-colors"
                  >
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-5 h-5 rounded-full object-cover border border-[#B18A58]"
                      />
                    ) : (
                      <User className="w-3.5 h-3.5 text-[#674634]" />
                    )}
                    <span className="max-w-[120px] truncate">{user.name}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#674634] hover:text-rose-800 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#35251E] border border-[#B18A58]/60 bg-[#FFFBF4] hover:bg-[#E8D9BE]/60 transition-colors"
                  >
                    <LogIn className="w-4 h-4 text-[#B18A58]" />
                    <span>Masuk</span>
                  </Link>
                  <Link
                    to="/daftar"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-[#35251E] text-[#F8F2E8] hover:bg-[#674634] transition-colors"
                  >
                    <UserPlus className="w-4 h-4 text-[#B18A58]" />
                    <span>Daftar</span>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile & Tablet Menu Button (<1024px) */}
            <div className="flex lg:hidden items-center gap-2">
              {!user && (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#35251E] border border-[#B18A58]/60 bg-[#FFFBF4]"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#B18A58]" />
                  <span>Masuk</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center p-2 rounded-xl border border-[#B18A58]/50 text-[#35251E] hover:bg-[#E8D9BE]/60 cursor-pointer"
                aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <nav
            className="lg:hidden border-t border-[#B18A58]/25 bg-[#FFFBF4] px-4 py-3 space-y-1 shadow-lg"
            aria-label="Navigasi mobile"
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#35251E] text-[#F8F2E8]'
                      : 'text-[#674634] hover:bg-[#E8D9BE]/50 hover:text-[#35251E]'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </NavLink>
            ))}

            <div className="pt-2 mt-2 border-t border-[#E8D9BE] space-y-1.5">
              {user ? (
                <>
                  <Link
                    to="/profil"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-[#E8D9BE]/50 flex items-center justify-between gap-2.5 text-sm font-semibold text-[#35251E] hover:bg-[#E8D9BE]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.name}
                          className="w-6 h-6 rounded-full object-cover border border-[#B18A58] shrink-0"
                        />
                      ) : (
                        <User className="w-4 h-4 text-[#674634] shrink-0" />
                      )}
                      <span className="truncate">{user.name}</span>
                    </span>
                    <span className="text-xs text-[#674634] shrink-0">Edit Profil →</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-800 hover:bg-rose-50 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar Akun</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#B18A58] bg-[#FFFBF4] text-sm font-semibold text-[#35251E]"
                  >
                    <LogIn className="w-4 h-4 text-[#B18A58]" />
                    <span>Masuk</span>
                  </Link>
                  <Link
                    to="/daftar"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#35251E] text-sm font-semibold text-[#F8F2E8]"
                  >
                    <UserPlus className="w-4 h-4 text-[#B18A58]" />
                    <span>Daftar</span>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#B18A58]/35 bg-[#35251E] text-[#E8D9BE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#B18A58]/20 border border-[#B18A58] flex items-center justify-center text-[#F8F2E8]">
                  <span className="aksara-jawa text-lg" aria-hidden="true">
                    ꦱ
                  </span>
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-[#F8F2E8]">SINAWU</h2>
                  <p className="text-xs text-[#E8D9BE]/75">Budaya Jawa Tengah</p>
                </div>
              </div>
              <p className="text-sm text-[#E8D9BE]/85 leading-relaxed max-w-sm">
                Mengenal Aksara, Menjaga Warisan Budaya. Platform edukasi interaktif untuk
                mempelajari Aksara Jawa secara bertahap bagi pelajar dan pemula.
              </p>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-[#B18A58] uppercase tracking-wider mb-3">
                Navigasi Cepat
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-[#E8D9BE]/85 hover:text-[#F8F2E8] hover:underline underline-offset-4 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/login"
                    className="text-[#E8D9BE]/85 hover:text-[#F8F2E8] hover:underline underline-offset-4 transition-colors"
                  >
                    Masuk / Daftar Akun
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-[#B18A58] uppercase tracking-wider mb-3">
                Sistem & Standar Aksara
              </h3>
              <p className="text-sm text-[#E8D9BE]/85 leading-relaxed mb-3">
                Menggunakan aset gambar Aksara Nglegena serta dukungan Unicode{' '}
                <span className="font-medium text-[#F8F2E8]">Noto Sans Javanese</span>.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border border-[#B18A58]/40 bg-[#674634]/35 text-[#E8D9BE]">
                <Compass className="w-3.5 h-3.5 text-[#B18A58]" />
                <span>
                  Sumber Data:{' '}
                  {supabaseActive ? 'Supabase REST API Aktif' : 'Katalog Lokal + Penyimpanan Browser'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#B18A58]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E8D9BE]/70">
            <p>© {CURRENT_YEAR} SINAWU — Platform Edukasi Aksara Jawa.</p>
            <p className="aksara-jawa text-sm text-[#B18A58]" aria-label="Hanacaraka">
              ꦲꦤꦕꦫꦏ · ꦢꦠꦱꦮꦭ · ꦥꦝꦗꦪꦚ · ꦩꦒꦧꦛꦔ
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
