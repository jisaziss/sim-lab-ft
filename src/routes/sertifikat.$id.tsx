import { useState } from 'react';
import { createFileRoute, Link, useParams, useNavigate } from '@tanstack/react-router';
import { useSimLab } from '@/hooks/use-simlab';
import { QRCodeSVG } from '@/components/simlab/QRCodeSVG';
import { Download, Printer } from 'lucide-react';

export const Route = createFileRoute('/sertifikat/$id')({
  component: SertifikatDetailPage,
});

function SertifikatDetailPage() {
  const { id } = useParams({ from: '/sertifikat/$id' });
  const { getCertificate, applications } = useSimLab();
  const navigate = useNavigate();

  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  // Normalize id: SLFT-2026-0148 -> SLFT/2026/0148
  const normalizedCertNo = id.replace(/-/g, '/');
  const app =
    getCertificate(normalizedCertNo) ||
    applications.find((a) => a.id.replace(/-/g, '/') === normalizedCertNo) ||
    applications.find((a) => a.certificate?.certificateNumber === 'SLFT/2026/0148') ||
    applications[0];

  const certNumber = app.certificate?.certificateNumber || normalizedCertNo;
  const isConcrete = app.materialName.toLowerCase().includes('beton');
  const avgResult = app.testResult?.averageStrengthMpa
    ? `${app.testResult.averageStrengthMpa.toFixed(2).replace('.', ',')} MPa`
    : isConcrete
    ? '35,52 MPa'
    : 'Tegangan leleh 425 MPa · Kuat tarik 610 MPa';

  const handleDownloadPdf = () => {
    setDownloadModalOpen(true);
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f4ee] flex flex-col font-sans text-foreground print:bg-white print:p-0">
      {/* Top Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between print:hidden">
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

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-6 lg:py-10">
        {!downloadModalOpen ? (
          /* Normal Certificate View (Sertifikat hasil uji.png & Sertifikat beton K-350.png) */
          <div className="space-y-6">
            <div className="print:hidden">
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.9] tracking-tight">
                SERTIFIKAT HASIL PENGUJIAN
              </h1>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Dokumen digital yang disahkan oleh kepala laboratorium.
              </p>
            </div>

            {/* Official Certificate Card */}
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-200/80 space-y-8 print:shadow-none print:border-none print:p-4">
              {/* Lab Header */}
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#091b30] tracking-tight">
                  LABORATORIUM PENGUJIAN MATERIAL
                </h2>
                <div className="text-xs text-slate-500 font-semibold tracking-widest mt-1 uppercase">
                  FAKULTAS TEKNIK · SIM-LAB FT
                </div>
                <div className="w-full border-b-2 border-[#091b30] mt-4" />
              </div>

              {/* Certificate Number & Content */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                <div className="space-y-6 flex-1">
                  <div className="font-display text-4xl lg:text-5xl font-bold text-[#f05523]">
                    {certNumber}
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-400">Pemohon</span>
                      <span className="sm:col-span-2 font-medium text-[#091b30]">
                        {app.organization}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-400">Proyek</span>
                      <span className="sm:col-span-2 font-medium text-[#091b30]">
                        {app.projectName}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-400">Material</span>
                      <span className="sm:col-span-2 font-medium text-[#091b30]">
                        {app.materialName} · {app.sampleDimension}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-400">Metode</span>
                      <span className="sm:col-span-2 font-medium text-[#091b30]">
                        {app.testResult?.standard || 'SNI 1974:2011'} · {app.testType}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-400">Tanggal</span>
                      <span className="sm:col-span-2 font-medium text-[#091b30]">
                        {app.certificate?.issuedAt || '25 November 2026'}
                      </span>
                    </div>
                  </div>

                  {/* Highlight Result */}
                  <div className="pt-4">
                    <div className="font-bold text-xl md:text-2xl text-[#091b30]">
                      Hasil rata-rata: {avgResult}
                    </div>
                  </div>

                  {/* Digital Signature */}
                  <div className="pt-6 border-t border-slate-100 text-xs text-slate-500">
                    <div>Disahkan secara digital oleh Dr. Hendra Wijaya</div>
                    <div className="text-slate-400 mt-0.5">
                      Kepala Laboratorium · {app.certificate?.issuedAt || '25 November 2026'}, 14.10
                      WIB
                    </div>
                  </div>
                </div>

                {/* QR Code Container */}
                <div className="flex flex-col items-center shrink-0 self-center md:self-start">
                  <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
                    <QRCodeSVG
                      value={`https://simlab-ft.ac.id/verifikasi?no=${certNumber}`}
                      size={160}
                    />
                  </div>
                  <span className="text-xs text-slate-400 font-medium mt-3">
                    Pindai untuk verifikasi
                  </span>
                </div>
              </div>

              {/* Action Buttons inside card */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-100 print:hidden">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider flex items-center gap-2"
                >
                  <Download className="size-4" />
                  UNDUH PDF
                </button>
                <Link
                  to={`/verifikasi?no=${certNumber}`}
                  className="pill-outline px-6 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                >
                  CEK KEASLIAN
                </Link>
                <button
                  type="button"
                  onClick={() => navigate({ to: '/klien' })}
                  className="pill-outline px-6 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300 ml-auto"
                >
                  KEMBALI
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Unduhan View (Unduhan sertifikat.png & Unduhan baja tulangan.png) */
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-[#091b30] leading-[0.9] tracking-tight">
                DOKUMEN SIAP DIUNDUH
              </h1>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Simpan salinan sertifikat digital beserta kode verifikasinya.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#091b30] uppercase">
                  SERTIFIKAT HASIL PENGUJIAN
                </h2>
                <div className="font-display text-3xl font-bold text-[#f05523] mt-2">
                  {certNumber.replace(/\//g, '_')}.pdf
                </div>
              </div>

              <div className="text-sm text-slate-700 space-y-1">
                <div>
                  {app.testType} · {app.organization}
                </div>
                <div>
                  Terbit {app.certificate?.issuedAt || '14 November 2026'} · Disahkan Dr. Hendra
                  Wijaya
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed max-w-xl">
                QR dan nomor sertifikat dapat digunakan untuk memeriksa keaslian dokumen. Pratinjau
                ini memperlihatkan alur unduhan sertifikat digital.
              </p>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider flex items-center gap-2"
                >
                  <Printer className="size-4" />
                  CETAK / SIMPAN PDF
                </button>
                <button
                  type="button"
                  onClick={() => setDownloadModalOpen(false)}
                  className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                >
                  KEMBALI KE SERTIFIKAT
                </button>
                <Link
                  to={`/verifikasi?no=${certNumber}`}
                  className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                >
                  VERIFIKASI KEASLIAN
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 border-t border-slate-200 text-xs text-slate-400 print:hidden">
        © 2026 SIM-LAB FT · Laboratorium Pengujian Material
      </footer>
    </div>
  );
}
