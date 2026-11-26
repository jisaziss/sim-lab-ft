import { useState } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { DashboardLayout } from '@/components/simlab/DashboardLayout';
import { useSimLab } from '@/hooks/use-simlab';

export const Route = createFileRoute('/kepala')({
  component: KepalaWorkspace,
});

type KepalaTab = 'persetujuan' | 'tinjau' | 'sertifikat';

function KepalaWorkspace() {
  const {
    user,
    applications,
    approveCertificate,
    returnResultsToTechnician,
  } = useSimLab();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<KepalaTab>('persetujuan');
  const [selectedAppId, setSelectedAppId] = useState<string>('LAB-2026-0148');
  const [issuedSuccess, setIssuedSuccess] = useState<boolean>(false);
  const [returnedToTech, setReturnedToTech] = useState<boolean>(false);
  const [rejectionNotes, setRejectionNotes] = useState<string>(
    'Mohon pastikan umur beton 28 hari telah tercatat dan tambahkan keterangan pola keretakan untuk setiap benda uji.'
  );

  const app = applications.find((a) => a.id === selectedAppId) || applications[0];

  const pendingApprovalCount = applications.filter(
    (a) => a.status === 'menunggu_persetujuan' || a.id === 'LAB-2026-0148'
  ).length;
  const approvedMonthCount = applications.filter((a) => a.certificate).length + 20;
  const totalCertificatesCount = approvedMonthCount;

  const navItems = [
    { id: 'persetujuan', label: 'Persetujuan hasil', count: pendingApprovalCount },
    { id: 'sertifikat', label: 'Sertifikat digital' },
  ];

  const handleSelectNav = (id: string) => {
    setActiveTab(id as KepalaTab);
    setIssuedSuccess(false);
    setReturnedToTech(false);
  };

  const handleStartReview = (id: string) => {
    setSelectedAppId(id);
    setActiveTab('tinjau');
    setIssuedSuccess(false);
    setReturnedToTech(false);
  };

  const handleApprove = () => {
    approveCertificate(selectedAppId, user?.name || 'Dr. Hendra Wijaya');
    setIssuedSuccess(true);
  };

  const handleReturnToTech = () => {
    returnResultsToTechnician(selectedAppId, rejectionNotes);
    setReturnedToTech(true);
  };

  return (
    <DashboardLayout
      activeRole="kepala"
      roleLabel="KEPALA LABORATORIUM"
      navItems={navItems}
      activeNavId={activeTab === 'tinjau' ? 'persetujuan' : activeTab}
      onSelectNav={handleSelectNav}
      topRightInfo={
        <div className="text-xs font-semibold text-slate-700">
          {user?.name} / <span className="text-slate-500">{user?.roleTitle}</span>
        </div>
      }
    >
      {/* 1. PERSETUJUAN HASIL (Persetujuan hasil.png) */}
      {activeTab === 'persetujuan' && (
        <div className="space-y-8">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
              PERSETUJUAN HASIL
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Tinjau validitas hasil pengujian sebelum sertifikat diterbitkan.
            </p>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#f05523] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-orange-100 font-medium block">
                Menunggu persetujuan
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(pendingApprovalCount || 5).padStart(2, '0')}
              </span>
            </div>

            <div className="bg-[#091b30] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-slate-300 font-medium block">
                Disetujui bulan ini
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {approvedMonthCount}
              </span>
            </div>

            <div className="bg-[#2c6781] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-cyan-100 font-medium block">
                Sertifikat diterbitkan
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {totalCertificatesCount}
              </span>
            </div>
          </div>

          {/* Table Hasil Siap Ditinjau */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60">
            <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase mb-6 tracking-tight">
              HASIL SIAP DITINJAU
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-slate-100 text-sm">
                  {/* Row 1 */}
                  <tr className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-bold text-[#091b30]">LAB-2026-0148</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Beton K-350 · Rata-rata 35,52 MPa
                      </div>
                    </td>
                    <td className="py-4 text-slate-700 font-medium">Budi Santoso</td>
                    <td className="py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleStartReview('LAB-2026-0148')}
                        className="pill-solid px-6 py-2 text-xs font-semibold"
                      >
                        TINJAU HASIL
                      </button>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-bold text-[#091b30]">LAB-2026-0140</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Agregat kasar · Analisis gradasi
                      </div>
                    </td>
                    <td className="py-4 text-slate-700 font-medium">Siti Rahmawati</td>
                    <td className="py-4 text-right">
                      <span className="text-xs text-slate-400 font-medium">Menunggu tinjauan</span>
                    </td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-bold text-[#091b30]">LAB-2026-0138</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Baja tulangan · Uji tarik
                      </div>
                    </td>
                    <td className="py-4 text-slate-700 font-medium">Budi Santoso</td>
                    <td className="py-4 text-right">
                      <span className="text-xs text-slate-400 font-medium">Menunggu tinjauan</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. TINJAU HASIL PENGUJIAN (Tinjau hasil uji.png, Sertifikat diterbitkan.png, Hasil perlu diperbaiki.png) */}
      {activeTab === 'tinjau' && (
        <div className="space-y-6">
          {!issuedSuccess && !returnedToTech ? (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  TINJAU HASIL PENGUJIAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · {app.organization} · 25 November 2026
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Card: Detail Data Hasil Uji */}
                <div className="lg:col-span-8 bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-[#091b30] uppercase">
                      KUAT TEKAN BETON K-350
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Metode SNI 1974:2011 · Diuji oleh Budi Santoso · CTM-01
                      <br />3 silinder Ø150 × 300 mm · Umur beton 28 hari
                    </p>
                  </div>

                  <div className="overflow-x-auto pt-2">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                          <th className="pb-3">BENDA UJI</th>
                          <th className="pb-3">BEBAN MAKSIMUM</th>
                          <th className="pb-3">KUAT TEKAN</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="py-3 font-bold text-[#091b30]">B-01</td>
                          <td className="py-3 text-slate-700">620 kN</td>
                          <td className="py-3 font-semibold text-[#091b30]">35,09 MPa</td>
                        </tr>
                        <tr>
                          <td className="py-3 font-bold text-[#091b30]">B-02</td>
                          <td className="py-3 text-slate-700">635 kN</td>
                          <td className="py-3 font-semibold text-[#091b30]">35,93 MPa</td>
                        </tr>
                        <tr>
                          <td className="py-3 font-bold text-[#091b30]">B-03</td>
                          <td className="py-3 text-slate-700">628 kN</td>
                          <td className="py-3 font-semibold text-[#091b30]">35,54 MPa</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Yellow Highlight Banner */}
                  <div className="bg-[#fdb813] text-[#091b30] rounded-xl p-5 flex items-center justify-between shadow-sm">
                    <span className="font-display text-base font-bold tracking-wider uppercase">
                      RATA-RATA
                    </span>
                    <span className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
                      35,52 MPa
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Catatan teknisi: Pola retak normal. Seluruh sampel diuji pada umur 28 hari.
                  </p>
                </div>

                {/* Right Card: Validasi Hasil */}
                <div className="lg:col-span-4 bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 flex flex-col justify-between">
                  <div className="space-y-5">
                    <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
                      VALIDASI HASIL
                    </h2>

                    <div className="space-y-4 text-xs">
                      <div>
                        <span className="text-[#1b6e49] font-bold block">TERVERIFIKASI</span>
                        <span className="text-slate-700 font-medium">
                          Metode dan dimensi benda uji
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1b6e49] font-bold block">TERVERIFIKASI</span>
                        <span className="text-slate-700 font-medium">
                          Perhitungan hasil pengujian
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1b6e49] font-bold block">TERVERIFIKASI</span>
                        <span className="text-slate-700 font-medium">
                          Identitas teknisi dan peralatan
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-2">
                      Persetujuan akan menerbitkan sertifikat digital dengan QR dan mengirim
                      notifikasi kepada klien.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={handleReturnToTech}
                      className="w-full pill-outline py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#f05523]"
                    >
                      KEMBALIKAN KE TEKNISI
                    </button>
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="w-full pill-solid py-3 text-xs md:text-sm font-semibold tracking-wider"
                    >
                      SETUJUI & TERBITKAN
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('persetujuan')}
                  className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                >
                  KEMBALI
                </button>
              </div>
            </div>
          ) : returnedToTech ? (
            /* Hasil Dikembalikan ke Teknisi (Hasil perlu diperbaiki.png) */
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  HASIL DIKEMBALIKAN KE TEKNISI
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · Hasil belum disetujui dan sertifikat belum diterbitkan.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#f05523] uppercase">
                    LENGKAPI CATATAN PENGUJIAN
                  </h2>
                  <div className="font-bold text-sm text-[#091b30] mt-4">
                    Catatan Dr. Hendra Wijaya
                  </div>
                  <p className="text-slate-700 text-sm mt-2 leading-relaxed max-w-xl">
                    {rejectionNotes}
                  </p>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed">
                  Budi Santoso menerima notifikasi perbaikan.
                  <br />
                  Hasil yang diperbaiki akan kembali masuk ke antrean persetujuan.
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('persetujuan')}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    KEMBALI KE PERSETUJUAN
                  </button>
                  <button
                    type="button"
                    onClick={() => setReturnedToTech(false)}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    PERBAIKI HASIL
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Sertifikat Diterbitkan (Sertifikat diterbitkan.png) */
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  SERTIFIKAT DITERBITKAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Hasil pengujian telah disetujui dan dokumen digital tersedia.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#1b6e49] text-white">
                    Sertifikat aktif
                  </span>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-3">
                    TERUJI. DISETUJUI. TERVERIFIKASI.
                  </h2>
                  <div className="font-display text-3xl font-bold text-[#f05523] mt-2">
                    SLFT/2026/0148
                  </div>
                </div>

                <div className="text-sm text-slate-700 space-y-1">
                  <div>
                    {app.id} · {app.organization}
                  </div>
                  <div>
                    Kuat tekan beton K-350 · Rata-rata 35,52 MPa
                  </div>
                  <div>Disetujui Dr. Hendra Wijaya · 25 November 2026, 14.10 WIB</div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1 text-xs">
                  <span className="font-bold uppercase text-[#091b30] block">
                    NOTIFIKASI TERKIRIM
                  </span>
                  <div className="text-slate-600">
                    Andi Pratama · <span className="font-medium text-[#091b30]">{app.email}</span>
                  </div>
                  <div className="text-slate-500">
                    Sertifikat dapat dilihat dan diunduh melalui akun klien.
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                  <Link
                    to="/sertifikat/SLFT-2026-0148"
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    LIHAT SERTIFIKAT
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveTab('persetujuan')}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    KEMBALI KE PERSETUJUAN
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. SERTIFIKAT DIGITAL LIST */}
      {activeTab === 'sertifikat' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
              SERTIFIKAT DIGITAL
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Daftar seluruh sertifikat resmi hasil uji yang telah disahkan.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="pb-3">NOMOR SERTIFIKAT</th>
                    <th className="pb-3">PERMOHONAN / MATERIAL</th>
                    <th className="pb-3">TANGGAL DISAHKAN</th>
                    <th className="pb-3 text-right">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {applications
                    .filter((a) => a.certificate)
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 pr-4">
                          <span className="font-bold text-[#f05523]">
                            {item.certificate?.certificateNumber}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="font-medium text-[#091b30]">{item.organization}</div>
                          <div className="text-xs text-slate-500">
                            {item.testType} · {item.materialName}
                          </div>
                        </td>
                        <td className="py-4 text-slate-600 whitespace-nowrap">
                          {item.certificate?.issuedAt}
                        </td>
                        <td className="py-4 text-right">
                          <Link
                            to={`/sertifikat/${item.certificate?.certificateNumber.replace(/\//g, '-')}`}
                            className="pill-outline px-5 py-1.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#091b30]"
                          >
                            LIHAT
                          </Link>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
