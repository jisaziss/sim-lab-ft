import { useState, useEffect } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useSimLab } from '@/hooks/use-simlab';
import { QRCodeSVG } from '@/components/simlab/QRCodeSVG';
import type { LabApplication } from '@/lib/simlab-types';

export const Route = createFileRoute('/verifikasi')({
  component: VerifikasiPage,
});

function VerifikasiPage() {
  const { getCertificate } = useSimLab();
  const navigate = useNavigate();

  const [inputNumber, setInputNumber] = useState<string>('SLFT/2026/0130');
  const [searchResult, setSearchResult] = useState<
    | { status: 'idle' }
    | { status: 'found'; app: LabApplication }
    | { status: 'not_found'; query: string }
  >({ status: 'idle' });

  // Handle query param if URL has ?no=
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const no = params.get('no');
      if (no) {
        setInputNumber(no);
        const match = getCertificate(no);
        if (match) {
          setSearchResult({ status: 'found', app: match });
        } else {
          setSearchResult({ status: 'not_found', query: no });
        }
      }
    }
  }, [getCertificate]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = inputNumber.trim();
    if (!query) return;

    const match = getCertificate(query);
    if (match) {
      setSearchResult({ status: 'found', app: match });
    } else {
      setSearchResult({ status: 'not_found', query });
    }
  };

  const handleTestInvalid = () => {
    setInputNumber('SLFT/2026/0000');
    setSearchResult({ status: 'not_found', query: 'SLFT/2026/0000' });
  };

  return (
    <div className="min-h-screen bg-[#f6f4ee] flex flex-col font-sans text-foreground">
      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="font-display text-3xl font-bold text-[#091b30] tracking-tight">
          SIM-LAB
        </Link>
        <Link
          to="/"
          className="pill-outline px-6 py-2 text-xs font-semibold tracking-wider uppercase border-slate-300 hover:border-[#091b30]"
        >
          BERANDA
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 lg:py-10 flex flex-col justify-center">
        {searchResult.status === 'idle' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.9] tracking-tight">
                VERIFIKASI KEASLIAN SERTIFIKAT
              </h1>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Pastikan dokumen benar diterbitkan oleh Laboratorium Pengujian Material FT.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Card: Input Nomor Sertifikat */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-slate-200/60 flex flex-col justify-between">
                <form onSubmit={handleSearch} className="space-y-6">
                  <h2 className="font-display text-3xl font-bold text-[#091b30] uppercase">
                    MASUKKAN NOMOR SERTIFIKAT
                  </h2>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">
                      Nomor sertifikat
                    </label>
                    <input
                      type="text"
                      required
                      value={inputNumber}
                      onChange={(e) => setInputNumber(e.target.value)}
                      placeholder="SLFT/2026/0130"
                      className="w-full px-5 py-3.5 rounded-xl bg-[#f6f4ee] border border-slate-200 text-base font-bold text-[#091b30] uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                    />
                    <p className="text-xs text-slate-400 mt-2">
                      Nomor tercantum pada bagian atas sertifikat hasil uji.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider text-center"
                    >
                      PERIKSA SERTIFIKAT
                    </button>
                    <button
                      type="button"
                      onClick={handleTestInvalid}
                      className="pill-outline px-6 py-3 text-xs font-semibold bg-[#f4efe6] border-slate-300 text-center"
                    >
                      COBA NOMOR TIDAK VALID
                    </button>
                  </div>
                </form>

                <div className="pt-6 border-t border-slate-100 text-xs text-slate-400 mt-8">
                  Pemeriksaan ini tidak memerlukan akun.
                </div>
              </div>

              {/* Right Yellow Card: QR info */}
              <div className="lg:col-span-5 bg-[#fdb813] rounded-3xl p-8 lg:p-10 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#091b30]">PUNYA QR?</h2>
                  <p className="text-slate-900 font-medium text-sm mt-2 leading-relaxed">
                    Pindai kode QR pada dokumen untuk membuka halaman verifikasi resmi.
                  </p>
                </div>

                <div className="my-8 flex justify-center">
                  <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <QRCodeSVG
                      value={`https://simlab-ft.ac.id/verifikasi?no=${inputNumber}`}
                      size={160}
                    />
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-800">
                  Nomor contoh: SLFT/2026/0130
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State: Found / Valid (Sertifikat valid.png & Verifikasi beton K-350.png) */}
        {searchResult.status === 'found' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.9] tracking-tight">
                SERTIFIKAT TERVERIFIKASI
              </h1>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Hasil pemeriksaan dokumen pada basis data sertifikat SIM-LAB FT.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6 max-w-4xl">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#1b6e49] text-white">
                  VALID · Sertifikat aktif
                </span>
                <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-4 uppercase">
                  DOKUMEN INI ASLI.
                </h2>
              </div>

              <div className="space-y-4 pt-2 text-sm border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Nomor sertifikat</span>
                  <span className="sm:col-span-2 font-bold text-[#091b30] text-base">
                    {searchResult.app.certificate?.certificateNumber}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Pemohon</span>
                  <span className="sm:col-span-2 font-medium text-[#091b30]">
                    {searchResult.app.organization}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Pengujian</span>
                  <span className="sm:col-span-2 font-medium text-[#091b30]">
                    {searchResult.app.testType} · {searchResult.app.sampleCount} benda uji
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Hasil rata-rata</span>
                  <span className="sm:col-span-2 font-bold text-[#091b30]">
                    {searchResult.app.testResult?.averageStrengthMpa
                      ? `${searchResult.app.testResult.averageStrengthMpa} MPa`
                      : searchResult.app.testType.includes('Baja')
                      ? 'Tegangan leleh 425 MPa · Kuat tarik 610 MPa'
                      : '35,52 MPa'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Tanggal terbit</span>
                  <span className="sm:col-span-2 font-medium text-[#091b30]">
                    {searchResult.app.certificate?.issuedAt}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
                  <span className="text-slate-400">Pengesahan</span>
                  <span className="sm:col-span-2 font-medium text-[#091b30]">
                    {searchResult.app.certificate?.approvedBy} ·{' '}
                    {searchResult.app.certificate?.approvedByTitle}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSearchResult({ status: 'idle' })}
                  className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                >
                  PERIKSA SERTIFIKAT LAIN
                </button>
                <Link
                  to={`/sertifikat/${searchResult.app.certificate?.certificateNumber.replace(/\//g, '-')}`}
                  className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                >
                  LIHAT DOKUMEN
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* State: Not Found (Sertifikat tidak ditemukan.png) */}
        {searchResult.status === 'not_found' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.9] tracking-tight">
                SERTIFIKAT TIDAK DITEMUKAN
              </h1>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Nomor yang diperiksa belum terdaftar pada sistem SIM-LAB FT.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6 max-w-4xl">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#f05523] text-white">
                  Tidak terverifikasi
                </span>
                <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-4 uppercase">
                  PERIKSA KEMBALI NOMORNYA.
                </h2>
                <div className="font-display text-3xl font-bold text-[#f05523] mt-2">
                  {searchResult.query}
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
                Pastikan seluruh angka dan tanda pemisah sesuai dengan dokumen.
                <br />
                Jika nomor sudah benar tetapi belum ditemukan, hubungi laboratorium penerbit. Jangan
                gunakan dokumen ini sebagai bukti hasil pengujian sebelum terverifikasi.
              </p>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSearchResult({ status: 'idle' })}
                  className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                >
                  COBA LAGI
                </button>
                <Link
                  to="/"
                  className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                >
                  KEMBALI KE BERANDA
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 border-t border-slate-200 text-xs text-slate-400">
        © 2026 SIM-LAB FT · Laboratorium Pengujian Material
      </footer>
    </div>
  );
}
