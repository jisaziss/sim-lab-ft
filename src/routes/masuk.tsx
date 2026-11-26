import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useSimLab } from '@/hooks/use-simlab';
import type { Role } from '@/lib/simlab-types';
import heroTeam from '@/assets/hero-team.webp';
import certificate from '@/assets/certificate.webp';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export const Route = createFileRoute('/masuk')({
  component: MasukPage,
});

/** Credential map: email → { password, role, path } */
const CREDENTIALS: Record<string, { password: string; role: Role; path: string }> = {
  'andi@ciptakarya.co.id': { password: 'simlab123', role: 'klien', path: '/klien' },
  'rina@simlab-ft.ac.id': { password: 'simlab123', role: 'admin', path: '/admin' },
  'budi.santoso@simlab-ft.ac.id': { password: 'simlab123', role: 'teknisi', path: '/teknisi' },
  'dr.hendra@simlab-ft.ac.id': { password: 'simlab123', role: 'kepala', path: '/kepala' },
  'verifikator@auditor.id': { password: 'simlab123', role: 'verifikator', path: '/verifikasi' },
};

function MasukPage() {
  const { setRole } = useSimLab();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate brief async for UX
    setTimeout(() => {
      const cred = CREDENTIALS[email.trim().toLowerCase()];
      if (!cred || cred.password !== password) {
        setError('Email atau kata sandi salah. Periksa kembali data Anda.');
        setLoading(false);
        return;
      }
      setRole(cred.role);
      navigate({ to: cred.path });
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#f6f4ee] flex flex-col font-sans">
      {/* Top Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="font-display text-3xl font-bold text-[#091b30] tracking-tight">
          SIM-LAB
        </Link>
        <Link
          to="/"
          className="pill-outline px-6 py-2 text-xs font-semibold tracking-wider uppercase border-slate-300 hover:border-[#091b30]"
        >
          KEMBALI KE BERANDA
        </Link>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Yellow Banner */}
        <div className="lg:col-span-5 bg-[#fdb813] rounded-3xl p-8 lg:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden min-h-[460px]">
          <div>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.88] tracking-tight">
              SATU SISTEM.
              <br />
              SETIAP PERAN.
            </h1>
            <p className="mt-4 text-slate-900 font-medium text-base lg:text-lg leading-snug">
              Uji material, terlacak.
              <br />
              Dari sampel hingga sertifikat.
            </p>
          </div>

          <div className="relative mt-8 pt-4">
            <img
              src={certificate}
              alt="Sertifikat preview"
              className="absolute -top-6 left-0 w-20 shadow-lg rounded-sm origin-center -rotate-6 z-10 hidden sm:block"
            />
            <div className="relative rounded-2xl overflow-hidden bg-amber-400/30 pt-4 flex items-end justify-center">
              <img
                src={heroTeam}
                alt="Tim laboratorium SIM-LAB"
                className="w-full max-h-64 object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-7 flex flex-col justify-center lg:pl-4">
          <div className="mb-8">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] leading-tight">
              SELAMAT DATANG
            </h2>
            <p className="text-slate-600 mt-2 text-sm md:text-base">
              Masuk dengan email dan kata sandi untuk melanjutkan.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-md">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-[#091b30] uppercase tracking-wider">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="nama@instansi.id"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#091b30] placeholder-slate-400 outline-none focus:border-[#091b30] focus:ring-2 focus:ring-[#091b30]/10 transition"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-semibold text-[#091b30] uppercase tracking-wider">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm text-[#091b30] placeholder-slate-400 outline-none focus:border-[#091b30] focus:ring-2 focus:ring-[#091b30]/10 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#091b30] transition"
                  tabIndex={-1}
                  aria-label={showPw ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                >
                  {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#091b30] py-3.5 text-sm font-bold text-white tracking-wide uppercase hover:bg-[#0d2540] transition-colors disabled:opacity-60"
            >
              {loading ? 'Memverifikasi...' : 'Masuk'}
            </button>
          </form>

          <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between max-w-md">
            <span>Gunakan email & kata sandi yang terdaftar di sistem.</span>
            <Link to="/verifikasi" className="underline hover:text-[#091b30]">
              Verifikasi sertifikat publik →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
