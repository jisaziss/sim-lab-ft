import { useState } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { DashboardLayout } from '@/components/simlab/DashboardLayout';
import { useSimLab } from '@/hooks/use-simlab';
import { Check, Clock, FileText, Send } from 'lucide-react';

export const Route = createFileRoute('/admin')({
  component: AdminWorkspace,
});

type AdminTab = 'ringkasan' | 'verifikasi' | 'jadwal';

function AdminWorkspace() {
  const { user, applications, verifyDocuments, scheduleTest, setRole } = useSimLab();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>('ringkasan');
  const [selectedAppId, setSelectedAppId] = useState<string>('LAB-2026-0148');

  // Modal / substate for Verifikasi
  const [repairNotes, setRepairNotes] = useState<string>('');
  const [showRepairView, setShowRepairView] = useState<boolean>(false);

  // Form states for Jadwal
  const [scheduleData, setScheduleData] = useState({
    date: '25 November 2026',
    time: '09.00 – 11.00 WIB',
    room: 'Laboratorium Struktur · Ruang Uji 01',
    technicianId: 'user-teknisi-1',
    technicianName: 'Budi Santoso',
    equipment: 'Compression Testing Machine · CTM-01',
  });
  const [scheduleSaved, setScheduleSaved] = useState<boolean>(false);

  // Selected application
  const app = applications.find((a) => a.id === selectedAppId) || applications[0];

  // Counts
  const needVerificationCount = applications.filter((a) => a.status === 'menunggu_verifikasi').length;
  const waitingScheduleCount = applications.filter((a) => a.status === 'berkas_terverifikasi').length;
  const testingTodayCount = applications.filter(
    (a) => a.status === 'dalam_pengujian' || a.status === 'dijadwalkan'
  ).length;

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan' },
    { id: 'verifikasi', label: 'Verifikasi berkas', count: needVerificationCount },
    { id: 'jadwal', label: 'Jadwal pengujian', count: waitingScheduleCount },
  ];

  const handleNavSelect = (id: string) => {
    setActiveTab(id as AdminTab);
    setShowRepairView(false);
    setScheduleSaved(false);
  };

  const handleSelectAppToVerify = (id: string) => {
    setSelectedAppId(id);
    setActiveTab('verifikasi');
    setShowRepairView(false);
  };

  const handleApproveDocs = () => {
    verifyDocuments(selectedAppId, 'approve');
    // Langsung arahkan ke jadwalkan pengujian
    setActiveTab('jadwal');
    setScheduleSaved(false);
  };

  const handleRequestRepair = () => {
    verifyDocuments(
      selectedAppId,
      'request_repair',
      repairNotes ||
        'Mohon lengkapi tanda tangan pemohon pada surat permohonan. Data sampel sudah sesuai dan tidak perlu diubah.'
    );
    setShowRepairView(true);
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    scheduleTest(selectedAppId, scheduleData);
    setScheduleSaved(true);
  };

  return (
    <DashboardLayout
      activeRole="admin"
      roleLabel="ADMIN LAB"
      navItems={navItems}
      activeNavId={activeTab}
      onSelectNav={handleNavSelect}
      topRightInfo={
        <div className="text-xs font-semibold text-slate-700">
          {user?.name} / <span className="text-slate-500">{user?.roleTitle}</span>
        </div>
      }
    >
      {/* 1. RINGKASAN (Dasbor admin.png) */}
      {activeTab === 'ringkasan' && (
        <div className="space-y-8">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
              RUANG KERJA ADMIN
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Selasa, 24 November 2026 · Kelola layanan laboratorium dari satu tempat.
            </p>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#f05523] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-orange-100 font-medium block">
                Berkas perlu diperiksa
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(needVerificationCount || 6).padStart(2, '0')}
              </span>
            </div>

            <div className="bg-[#091b30] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-slate-300 font-medium block">
                Menunggu jadwal
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(waitingScheduleCount || 4).padStart(2, '0')}
              </span>
            </div>

            <div className="bg-[#2c6781] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-cyan-100 font-medium block">
                Pengujian hari ini
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(testingTodayCount || 8).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Table Antrean Verifikasi Berkas */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60">
            <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase mb-6 tracking-tight">
              ANTREAN VERIFIKASI BERKAS
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="pb-3">PERMOHONAN</th>
                    <th className="pb-3">PEMOHON</th>
                    <th className="pb-3 text-right">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {applications.slice(0, 4).map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="font-bold text-[#091b30]">{item.id}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.materialName} · {item.sampleCount} benda uji
                        </div>
                      </td>
                      <td className="py-4 text-slate-700 font-medium">{item.organization}</td>
                      <td className="py-4 text-right">
                        {item.status === 'menunggu_verifikasi' ? (
                          <button
                            type="button"
                            onClick={() => handleSelectAppToVerify(item.id)}
                            className="pill-outline px-6 py-1.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#091b30]"
                          >
                            PERIKSA
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400 font-medium">Terdaftar</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Notifikasi Terbaru Box */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60">
            <h3 className="font-display text-base font-bold text-[#091b30] uppercase tracking-wide">
              TERBARU
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              LAB-2026-0148 masuk pukul 09.14 WIB. Klien menerima notifikasi bahwa permohonan sedang
              menunggu verifikasi.
            </p>
          </div>
        </div>
      )}

      {/* 2. VERIFIKASI BERKAS (Verifikasi berkas.png & Berkas perlu diperbaiki.png) */}
      {activeTab === 'verifikasi' && (
        <div className="space-y-6">
          {!showRepairView ? (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  VERIFIKASI BERKAS
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · Periksa kelengkapan permohonan sebelum dijadwalkan.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Card: Rincian Permohonan */}
                <div className="lg:col-span-7 bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
                  <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
                    RINCIAN PERMOHONAN
                  </h2>

                  <div className="space-y-4 text-sm">
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Pemohon</span>
                      <span className="col-span-2 font-medium text-[#091b30]">
                        {app.applicantName}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Perusahaan</span>
                      <span className="col-span-2 font-medium text-[#091b30]">
                        {app.organization}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Proyek</span>
                      <span className="col-span-2 font-medium text-[#091b30]">{app.projectName}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Pengujian</span>
                      <span className="col-span-2 font-medium text-[#091b30]">
                        {app.testType} {app.materialName}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Benda uji</span>
                      <span className="col-span-2 font-medium text-[#091b30]">
                        {app.sampleDimension}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-slate-400">Email</span>
                      <span className="col-span-2 font-medium text-[#091b30]">{app.email}</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 text-xs text-slate-400">
                    Diterima {app.formattedDate}, 09.14 WIB
                  </div>
                </div>

                {/* Right Card: Cek Kelengkapan */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 flex flex-col justify-between">
                  <div className="space-y-5">
                    <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
                      CEK KELENGKAPAN
                    </h2>

                    <div className="space-y-3.5 text-xs">
                      <div>
                        <span className="text-[#1b6e49] font-bold block">LENGKAP</span>
                        <span className="text-slate-700 font-medium">
                          Surat permohonan pengujian
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1b6e49] font-bold block">LENGKAP</span>
                        <span className="text-slate-700 font-medium">
                          Identitas pemohon dan perusahaan
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1b6e49] font-bold block">LENGKAP</span>
                        <span className="text-slate-700 font-medium">
                          Data material dan jumlah sampel
                        </span>
                      </div>
                      <div>
                        <span className="text-[#1b6e49] font-bold block">LENGKAP</span>
                        <span className="text-slate-700 font-medium">
                          Kontak penerima notifikasi
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                      <span className="block font-medium text-slate-700">
                        {app.documentFileName}
                      </span>
                      <span>{app.documentFileSize} · PDF</span>
                    </div>

                    <div className="text-xs text-slate-600 leading-relaxed pt-2">
                      Seluruh dokumen sesuai. Permohonan siap dijadwalkan.
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('ringkasan')}
                  className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                >
                  KEMBALI
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRequestRepair}
                    className="pill-outline px-6 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#f05523]"
                  >
                    MINTA PERBAIKAN
                  </button>
                  <button
                    type="button"
                    onClick={handleApproveDocs}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    SETUJUI BERKAS
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Berkas perlu diperbaiki view */
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  PERBAIKAN BERKAS DIMINTA
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · Catatan admin telah dikirim kepada pemohon.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#f05523] uppercase">
                    PERMOHONAN PERLU DILENGKAPI
                  </h2>
                  <div className="font-bold text-sm text-[#091b30] mt-4">Catatan Rina Wulandari</div>
                  <p className="text-slate-700 text-sm mt-2 leading-relaxed max-w-xl">
                    Mohon lengkapi tanda tangan pemohon pada surat permohonan. Data sampel sudah
                    sesuai dan tidak perlu diubah.
                  </p>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed">
                  Notifikasi dikirim ke {app.email}.<br />
                  Pemohon dapat memperbaiki dokumen lalu mengirimkan permohonan kembali.
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('ringkasan')}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    KEMBALI KE ADMIN
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRepairView(false)}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    PERBAIKI PERMOHONAN
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. JADWALKAN PENGUJIAN (Jadwalkan pengujian.png & Jadwal tersimpan.png) */}
      {activeTab === 'jadwal' && (
        <div className="space-y-6">
          {!scheduleSaved ? (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  JADWALKAN PENGUJIAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  {app.id} · Berkas telah diverifikasi oleh Rina Wulandari.
                </p>
              </div>

              <form onSubmit={handleSaveSchedule} className="space-y-6">
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#1b6e49] text-white">
                      Berkas terverifikasi
                    </span>
                    <h2 className="font-display text-3xl font-bold text-[#091b30] mt-3 uppercase">
                      {app.testType} {app.materialName}
                    </h2>
                    <p className="text-slate-600 text-sm mt-1">
                      {app.organization} · {app.sampleDimension}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Tanggal pengujian
                      </label>
                      <input
                        type="text"
                        required
                        value={scheduleData.date}
                        onChange={(e) =>
                          setScheduleData({ ...scheduleData, date: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Waktu pengujian
                      </label>
                      <input
                        type="text"
                        required
                        value={scheduleData.time}
                        onChange={(e) =>
                          setScheduleData({ ...scheduleData, time: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Laboratorium / ruangan
                      </label>
                      <input
                        type="text"
                        required
                        value={scheduleData.room}
                        onChange={(e) =>
                          setScheduleData({ ...scheduleData, room: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Teknisi penanggung jawab
                      </label>
                      <select
                        value={scheduleData.technicianName}
                        onChange={(e) =>
                          setScheduleData({ ...scheduleData, technicianName: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                      >
                        <option value="Budi Santoso">Budi Santoso</option>
                        <option value="Siti Rahmawati">Siti Rahmawati</option>
                        <option value="Ahmad Zaki">Ahmad Zaki</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Peralatan
                      </label>
                      <input
                        type="text"
                        required
                        value={scheduleData.equipment}
                        onChange={(e) =>
                          setScheduleData({ ...scheduleData, equipment: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-[#1b6e49] font-medium pt-2">
                    Jadwal tersedia. Teknisi dan klien akan menerima notifikasi penugasan.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('ringkasan')}
                    className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    KEMBALI
                  </button>
                  <button
                    type="submit"
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    SIMPAN & KIRIM NOTIFIKASI
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Jadwal Berhasil Disimpan (Jadwal tersimpan.png) */
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  JADWAL BERHASIL DISIMPAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Penugasan sudah tercatat dan notifikasi telah dikirim.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#1b6e49] text-white">
                    Terjadwal
                  </span>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-3">
                    SAMPEL SIAP DIUJI.
                  </h2>
                  <div className="text-base font-bold text-[#091b30] mt-2">
                    {app.id} · {app.testType} {app.materialName}
                  </div>
                </div>

                <div className="text-sm text-slate-700 space-y-1">
                  <div>
                    {scheduleData.date} · {scheduleData.time}
                  </div>
                  <div>{scheduleData.room}</div>
                  <div>
                    Teknisi: {scheduleData.technicianName} · {scheduleData.equipment}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1 text-xs">
                  <span className="font-bold uppercase text-[#091b30] block">
                    NOTIFIKASI TERKIRIM
                  </span>
                  <div className="text-slate-600">
                    Klien <span className="text-[#091b30] font-medium">{app.email}</span>
                  </div>
                  <div className="text-slate-600">
                    Teknisi{' '}
                    <span className="text-[#091b30] font-medium">
                      {scheduleData.technicianName} · Pengujian baru telah ditugaskan
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('ringkasan')}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    KEMBALI KE DASBOR
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRole('teknisi');
                      navigate({ to: '/teknisi' });
                    }}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    LIHAT TUGAS TEKNISI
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
