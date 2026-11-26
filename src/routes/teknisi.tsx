import { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { DashboardLayout } from '@/components/simlab/DashboardLayout';
import { useSimLab } from '@/hooks/use-simlab';

export const Route = createFileRoute('/teknisi')({
  component: TeknisiWorkspace,
});

type TeknisiTab = 'tugas' | 'catat';

function TeknisiWorkspace() {
  const { user, applications, recordTestResults, setRole } = useSimLab();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<TeknisiTab>('tugas');
  const [selectedAppId, setSelectedAppId] = useState<string>('LAB-2026-0148');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  // Form states for Catat Hasil Pengujian
  const [specimens, setSpecimens] = useState([
    { id: '1', specimenCode: 'B-01', maxLoadKn: 620, strengthMpa: 35.09 },
    { id: '2', specimenCode: 'B-02', maxLoadKn: 635, strengthMpa: 35.93 },
    { id: '3', specimenCode: 'B-03', maxLoadKn: 628, strengthMpa: 35.54 },
  ]);
  const [notes, setNotes] = useState(
    'Pola retak normal. Seluruh sampel diuji pada umur 28 hari.'
  );

  const app = applications.find((a) => a.id === selectedAppId) || applications[0];

  // Recalculate average
  const avgMpa =
    specimens.reduce((acc, s) => acc + s.strengthMpa, 0) / (specimens.length || 1);

  const handleUpdateKn = (index: number, kn: number) => {
    // Area = 17671.46 mm2 -> MPa = (kn * 1000) / 17671.46
    const calculatedMpa = Number(((kn * 1000) / 17671.46).toFixed(2));
    const next = [...specimens];
    next[index] = { ...next[index], maxLoadKn: kn, strengthMpa: calculatedMpa };
    setSpecimens(next);
  };

  const navItems = [
    { id: 'tugas', label: 'Tugas pengujian' },
    { id: 'catat', label: 'Catat hasil' },
  ];

  const handleSelectNav = (id: string) => {
    setActiveTab(id as TeknisiTab);
    setSubmittedSuccess(false);
  };

  const handleStartCatat = (id: string) => {
    setSelectedAppId(id);
    setActiveTab('catat');
    setSubmittedSuccess(false);
  };

  const handleSubmitResults = (e: React.FormEvent) => {
    e.preventDefault();
    recordTestResults(selectedAppId, {
      standard: 'SNI 1974:2011',
      specimens,
      notes,
      technicianName: user?.name || 'Budi Santoso',
    });
    setSubmittedSuccess(true);
  };

  return (
    <DashboardLayout
      activeRole="teknisi"
      roleLabel="TEKNISI"
      navItems={navItems}
      activeNavId={activeTab}
      onSelectNav={handleSelectNav}
      topRightInfo={
        <div className="text-xs font-semibold text-slate-700">
          {user?.name} / <span className="text-slate-500">{user?.roleTitle}</span>
        </div>
      }
    >
      {/* 1. TUGAS PENGUJIAN (Tugas teknisi.png) */}
      {activeTab === 'tugas' && (
        <div className="space-y-8">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
              TUGAS PENGUJIAN
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Budi Santoso · Rabu, 25 November 2026 · Laboratorium Struktur
            </p>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#091b30] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-slate-300 font-medium block">
                Tugas hari ini
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">04</span>
            </div>

            <div className="bg-[#f05523] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-orange-100 font-medium block">
                Dalam pengerjaan
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">01</span>
            </div>

            <div className="bg-[#2c6781] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-cyan-100 font-medium block">
                Hasil terkirim
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">03</span>
            </div>
          </div>

          {/* Table Jadwal Hari Ini */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60">
            <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase mb-6 tracking-tight">
              JADWAL HARI INI
            </h2>

            <div className="space-y-6">
              {/* Row 1 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-slate-100">
                <div className="flex items-start sm:items-center gap-6">
                  <div className="font-display text-3xl font-bold text-[#f05523] w-20">09.00</div>
                  <div>
                    <div className="font-bold text-base text-[#091b30]">LAB-2026-0148</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Beton K-350 · 3 silinder · CTM-01
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleStartCatat('LAB-2026-0148')}
                  className="pill-solid px-7 py-2.5 text-xs font-semibold self-start sm:self-center"
                >
                  CATAT HASIL
                </button>
              </div>

              {/* Row 2 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-slate-100">
                <div className="flex items-start sm:items-center gap-6">
                  <div className="font-display text-3xl font-bold text-[#f05523] w-20">11.00</div>
                  <div>
                    <div className="font-bold text-base text-[#091b30]">LAB-2026-0145</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Beton K-300 · 3 silinder · CTM-01
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-medium">Terdaftar</span>
              </div>

              {/* Row 3 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4">
                <div className="flex items-start sm:items-center gap-6">
                  <div className="font-display text-3xl font-bold text-[#f05523] w-20">13.00</div>
                  <div>
                    <div className="font-bold text-base text-[#091b30]">LAB-2026-0143</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Baja tulangan · 2 batang · UTM-02
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-medium">Terdaftar</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CATAT HASIL PENGUJIAN (Catat hasil pengujian.png & Hasil terkirim.png) */}
      {activeTab === 'catat' && (
        <div className="space-y-6">
          {!submittedSuccess ? (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  CATAT HASIL PENGUJIAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · {app.testType} {app.materialName} · 25 November 2026
                </p>
              </div>

              <form onSubmit={handleSubmitResults} className="space-y-6">
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
                      DATA PENGUJIAN
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      SNI 1974:2011 · Silinder Ø150 × 300 mm · Luas penampang 17.671,46 mm²
                    </p>
                  </div>

                  {/* Specimen Rows */}
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                          <th className="pb-3 w-1/4">BENDA UJI</th>
                          <th className="pb-3 w-1/3">BEBAN MAKSIMUM</th>
                          <th className="pb-3 w-1/3">KUAT TEKAN</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {specimens.map((s, idx) => (
                          <tr key={s.id} className="py-3">
                            <td className="py-4 font-bold text-[#091b30]">{s.specimenCode}</td>
                            <td className="py-4 pr-4">
                              <div className="relative">
                                <input
                                  type="number"
                                  step="1"
                                  required
                                  value={s.maxLoadKn}
                                  onChange={(e) =>
                                    handleUpdateKn(idx, parseFloat(e.target.value) || 0)
                                  }
                                  className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                                />
                                <span className="absolute right-4 top-2.5 text-xs text-slate-400">
                                  kN
                                </span>
                              </div>
                            </td>
                            <td className="py-4">
                              <div className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-semibold text-[#091b30]">
                                {s.strengthMpa.toFixed(2).replace('.', ',')} MPa
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Yellow Highlight Banner */}
                  <div className="bg-[#fdb813] text-[#091b30] rounded-xl p-5 flex items-center justify-between shadow-sm">
                    <span className="font-display text-base font-bold tracking-wider uppercase">
                      KUAT TEKAN RATA-RATA
                    </span>
                    <span className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
                      {avgMpa.toFixed(2).replace('.', ',')} MPa
                    </span>
                  </div>

                  {/* Catatan Pengujian */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">
                      Catatan pengujian
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('tugas')}
                    className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    KEMBALI
                  </button>
                  <button
                    type="submit"
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    KIRIM UNTUK PERSETUJUAN
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Hasil Berhasil Dikirim (Hasil terkirim.png) */
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  HASIL BERHASIL DIKIRIM
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Catatan pengujian sudah diteruskan kepada kepala laboratorium.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#2c6781] text-white">
                    Menunggu persetujuan
                  </span>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-3">
                    PENGUJIAN SELESAI.
                  </h2>
                  <div className="text-lg font-bold text-[#091b30] mt-2">
                    {app.id} · {app.materialName}
                  </div>
                </div>

                <div className="text-sm text-slate-700 space-y-1">
                  <div>
                    3 benda uji · Rata-rata kuat tekan {avgMpa.toFixed(2).replace('.', ',')} MPa
                  </div>
                  <div>Diuji oleh Budi Santoso pada 25 November 2026, 10.42 WIB</div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
                  Notifikasi terkirim kepada Dr. Hendra Wijaya dan Andi Pratama. Sertifikat tersedia
                  setelah hasil disetujui oleh kepala laboratorium.
                </p>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('tugas')}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    KEMBALI KE TUGAS
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRole('kepala');
                      navigate({ to: '/kepala' });
                    }}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    LIHAT PERSETUJUAN
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
