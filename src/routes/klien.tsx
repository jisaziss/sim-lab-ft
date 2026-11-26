import { useState } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { DashboardLayout } from '@/components/simlab/DashboardLayout';
import { useSimLab } from '@/hooks/use-simlab';
import type { LabApplication } from '@/lib/simlab-types';
import { Check, Download, ExternalLink, FileText, Plus, ShieldCheck } from 'lucide-react';

export const Route = createFileRoute('/klien')({
  component: KlienWorkspace,
});

type KlienTab = 'ringkasan' | 'ajukan' | 'status' | 'riwayat' | 'unduhan';

function KlienWorkspace() {
  const { user, applications, notifications, createApplication } = useSimLab();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<KlienTab>('ringkasan');
  const [selectedAppId, setSelectedAppId] = useState<string>('LAB-2026-0148');

  // Form states for "Ajukan Pengujian"
  const [formStep, setFormStep] = useState<'form' | 'review' | 'success'>('form');
  const [formData, setFormData] = useState({
    applicantName: user?.name || 'Andi Pratama',
    organization: user?.organization || 'PT Cipta Karya Konstruksi',
    email: user?.email || 'andi@ciptakarya.co.id',
    phone: user?.phone || '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-350',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik',
    documentFileName: 'Surat_permohonan_PT_Cipta_Karya.pdf',
    documentFileSize: '1,2 MB',
  });
  const [createdApp, setCreatedApp] = useState<LabApplication | null>(null);

  // Stats calculation
  const clientApps = applications.filter(
    (a) => a.email === user?.email || a.applicantName === user?.name || a.id.startsWith('LAB-2026')
  );
  const activeCount = clientApps.filter((a) => a.status !== 'sertifikat_terbit').length;
  const inTestingCount = clientApps.filter(
    (a) => a.status === 'dalam_pengujian' || a.status === 'dijadwalkan'
  ).length;
  const completedCount = clientApps.filter((a) => a.status === 'sertifikat_terbit').length;

  const selectedApp = applications.find((a) => a.id === selectedAppId) || applications[0];

  const navItems = [
    { id: 'ringkasan', label: 'Ringkasan' },
    { id: 'ajukan', label: 'Ajukan pengujian' },
    { id: 'status', label: 'Status pengujian' },
    { id: 'riwayat', label: 'Riwayat layanan' },
  ];

  const handleNavSelect = (id: string) => {
    setActiveTab(id as KlienTab);
    if (id === 'ajukan') setFormStep('form');
  };

  const handleOpenStatus = (appId: string) => {
    setSelectedAppId(appId);
    setActiveTab('status');
  };

  const handleOpenCertificate = (certNo?: string) => {
    if (certNo) {
      navigate({ to: `/sertifikat/${certNo.replace(/\//g, '-')}` });
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStep('review');
  };

  const handleConfirmSubmit = () => {
    const newApp = createApplication(formData);
    setCreatedApp(newApp);
    setSelectedAppId(newApp.id);
    setFormStep('success');
  };

  return (
    <DashboardLayout
      activeRole="klien"
      roleLabel="KLIEN EKSTERNAL"
      navItems={navItems}
      activeNavId={activeTab}
      onSelectNav={handleNavSelect}
      topRightInfo={
        <div className="flex items-center gap-2">
          <span className="pill-outline text-xs px-4 py-1.5 bg-[#eae5d8] border-slate-300 font-medium">
            NOTIFIKASI · {notifications.filter((n) => n.targetRole === 'klien').length}
          </span>
        </div>
      }
    >
      {/* 1. RINGKASAN (Dasbor klien.png) */}
      {activeTab === 'ringkasan' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                SELAMAT DATANG, ANDI.
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                PT Cipta Karya Konstruksi · Selasa, 24 November 2026
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveTab('ajukan');
                setFormStep('form');
              }}
              className="pill-solid px-6 py-3 text-xs md:text-sm font-semibold tracking-wider flex items-center gap-2 self-start sm:self-center"
            >
              <Plus className="size-4" />
              AJUKAN PENGUJIAN
            </button>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#091b30] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-slate-300 font-medium block">
                Permohonan aktif
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(activeCount).padStart(2, '0')}
              </span>
            </div>

            <div className="bg-[#f05523] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-orange-100 font-medium block">
                Dalam pengujian
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(inTestingCount).padStart(2, '0')}
              </span>
            </div>

            <div className="bg-[#2c6781] text-white rounded-2xl p-6 shadow-sm">
              <span className="text-xs uppercase tracking-wider text-cyan-100 font-medium block">
                Sertifikat terbit
              </span>
              <span className="font-display text-6xl font-bold tracking-tight block mt-3">
                {String(completedCount).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Table Permohonan Terbaru */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60">
            <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase mb-6 tracking-tight">
              PERMOHONAN TERBARU
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="pb-3">NOMOR / MATERIAL</th>
                    <th className="pb-3">TANGGAL</th>
                    <th className="pb-3">STATUS</th>
                    <th className="pb-3 text-right">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {clientApps.slice(0, 5).map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="font-bold text-[#091b30]">{app.id}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {app.materialName} · {app.sampleCount} benda uji
                        </div>
                      </td>
                      <td className="py-4 text-slate-600 whitespace-nowrap">{app.formattedDate}</td>
                      <td className="py-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${
                            app.status === 'sertifikat_terbit'
                              ? 'bg-[#1b6e49]'
                              : app.status === 'dalam_pengujian' || app.status === 'dijadwalkan'
                              ? 'bg-[#2c6781]'
                              : 'bg-[#2c6781]'
                          }`}
                        >
                          {app.statusLabel}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenStatus(app.id)}
                          className="pill-outline px-5 py-1.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#091b30]"
                        >
                          LIHAT
                        </button>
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
              NOTIFIKASI TERBARU
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              Pengujian LAB-2026-0142 sedang dikerjakan oleh Budi Santoso. Pembaruan dikirim ke{' '}
              <span className="font-medium text-[#091b30]">{user?.email}</span>.
            </p>
          </div>
        </div>
      )}

      {/* 2. AJUKAN PENGUJIAN (Ajukan pengujian.png, Tinjau permohonan.png, Permohonan terkirim.png) */}
      {activeTab === 'ajukan' && (
        <div className="space-y-6">
          {formStep === 'form' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  AJUKAN PENGUJIAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Lengkapi informasi pemohon, sampel, dan dokumen pendukung.
                </p>
              </div>

              <form onSubmit={handleSubmitForm} className="space-y-6">
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-8">
                  {/* Section 01: Data Pemohon */}
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#091b30] tracking-wide mb-4">
                      01 DATA PEMOHON
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Nama pemohon
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.applicantName}
                          onChange={(e) =>
                            setFormData({ ...formData, applicantName: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Instansi / perusahaan
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({ ...formData, organization: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Email notifikasi
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Nomor telepon
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 02: Informasi Sampel */}
                  <div className="pt-6 border-t border-slate-100">
                    <h2 className="font-display text-xl font-bold text-[#091b30] tracking-wide mb-4">
                      02 INFORMASI SAMPEL
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Jenis pengujian
                        </label>
                        <select
                          value={formData.testType}
                          onChange={(e) => setFormData({ ...formData, testType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        >
                          <option value="Kuat tekan beton">Kuat tekan beton</option>
                          <option value="Uji tarik baja">Uji tarik baja tulangan</option>
                          <option value="Analisis gradasi">Analisis gradasi agregat</option>
                          <option value="Uji kepadatan tanah">Uji kepadatan tanah</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Nama material / mutu
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.materialName}
                          onChange={(e) =>
                            setFormData({ ...formData, materialName: e.target.value })
                          }
                          placeholder="e.g. Beton K-350"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Jumlah dan dimensi sampel
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.sampleDimension}
                          onChange={(e) =>
                            setFormData({ ...formData, sampleDimension: e.target.value })
                          }
                          placeholder="e.g. 3 silinder · Ø150 × 300 mm"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Nama proyek
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.projectName}
                          onChange={(e) =>
                            setFormData({ ...formData, projectName: e.target.value })
                          }
                          placeholder="e.g. Pembangunan Gedung Teknik"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#f6f4ee] border border-slate-200 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#091b30]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 03: Dokumen Pendukung */}
                  <div className="pt-6 border-t border-slate-100">
                    <h2 className="font-display text-xl font-bold text-[#091b30] tracking-wide mb-4">
                      03 DOKUMEN PENDUKUNG
                    </h2>
                    <div className="p-4 rounded-xl bg-[#f6f4ee] border border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="size-5 text-[#091b30]" />
                        <div>
                          <div className="text-sm font-medium text-[#091b30]">
                            {formData.documentFileName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formData.documentFileSize} ·{' '}
                            <span className="text-[#1b6e49] font-medium">Berhasil diunggah</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-slate-400">PDF Terverifikasi</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('ringkasan')}
                    className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    BATAL
                  </button>
                  <button
                    type="submit"
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    TINJAU PERMOHONAN
                  </button>
                </div>
              </form>
            </div>
          )}

          {formStep === 'review' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  TINJAU PERMOHONAN
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Pastikan informasi sudah benar sebelum dikirim.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
                <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
                  PENGUJIAN {formData.materialName.toUpperCase()}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div>
                    <span className="text-slate-400 text-xs block">Pemohon</span>
                    <span className="font-medium text-[#091b30]">
                      {formData.applicantName} · {formData.organization}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Proyek</span>
                    <span className="font-medium text-[#091b30]">{formData.projectName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Material</span>
                    <span className="font-medium text-[#091b30]">{formData.materialName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Benda uji</span>
                    <span className="font-medium text-[#091b30]">{formData.sampleDimension}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Kontak</span>
                    <span className="font-medium text-[#091b30]">
                      {formData.email} · {formData.phone}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Dokumen</span>
                    <span className="font-medium text-[#091b30]">{formData.documentFileName}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center gap-3 text-sm text-[#1b6e49] font-medium">
                  <Check className="size-4 shrink-0" />
                  <span>Saya menyatakan data dan dokumen yang dilampirkan benar.</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setFormStep('form')}
                  className="pill-outline px-7 py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                >
                  UBAH DATA
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                >
                  KIRIM PERMOHONAN
                </button>
              </div>
            </div>
          )}

          {formStep === 'success' && createdApp && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                  PERMOHONAN TERKIRIM
                </h1>
                <p className="text-slate-600 text-sm mt-1">
                  Pengajuanmu sudah diterima oleh admin laboratorium.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200/60 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#1b6e49] text-white">
                    Berhasil dikirim
                  </span>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] mt-3">
                    LANGKAH PERTAMA, SELESAI.
                  </h2>
                  <div className="font-display text-3xl font-bold text-[#f05523] mt-2">
                    {createdApp.id}
                  </div>
                  <p className="text-slate-700 font-medium text-base mt-2">
                    {createdApp.testType} · {createdApp.materialName} · {createdApp.sampleCount}{' '}
                    benda uji
                  </p>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
                  Admin akan memeriksa kelengkapan berkas. Setiap perubahan status akan dikirim ke{' '}
                  <span className="font-medium text-[#091b30]">{createdApp.email}</span> dan tampil
                  di halaman status pengujian.
                </p>

                <div className="text-xs text-slate-400">
                  Dikirim pada {createdApp.formattedDate}, 09.14 WIB
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAppId(createdApp.id);
                      setActiveTab('status');
                    }}
                    className="pill-solid px-8 py-3 text-xs md:text-sm font-semibold tracking-wider"
                  >
                    PANTAU STATUS
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('ringkasan')}
                    className="pill-outline px-8 py-3 text-xs md:text-sm font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    KEMBALI KE DASBOR
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. STATUS PENGUJIAN (Status pengujian.png, Status permohonan baru.png) */}
      {activeTab === 'status' && selectedApp && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
              STATUS PENGUJIAN
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Pantau perjalanan sampelmu dari permohonan hingga sertifikat.
            </p>
          </div>

          {/* Selector if multiple */}
          <div className="flex flex-wrap gap-2 pb-2">
            {clientApps.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedAppId(a.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  a.id === selectedApp.id
                    ? 'bg-[#091b30] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                }`}
              >
                {a.id}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Timeline Card */}
            <div className="lg:col-span-8 bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#091b30] tracking-tight">
                  {selectedApp.id}
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  {selectedApp.testType} · {selectedApp.materialName} · {selectedApp.sampleCount}{' '}
                  benda uji
                </p>
                <div className="mt-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${
                      selectedApp.status === 'sertifikat_terbit'
                        ? 'bg-[#1b6e49]'
                        : 'bg-[#2c6781]'
                    }`}
                  >
                    {selectedApp.statusLabel}
                  </span>
                </div>
              </div>

              {/* Stepper Timeline */}
              <div className="space-y-6 pt-4 border-t border-slate-100">
                {selectedApp.timeline.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-24 shrink-0 text-xs text-slate-400 font-medium pt-1">
                      {step.dateOrTime}
                    </div>
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`size-3 rounded-full mt-1.5 ${
                          step.completed
                            ? 'bg-[#1b6e49]'
                            : step.active
                            ? 'bg-[#f05523]'
                            : 'bg-slate-300'
                        }`}
                      />
                      {idx < selectedApp.timeline.length - 1 && (
                        <div className="w-0.5 h-12 bg-slate-200 mt-1" />
                      )}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="font-bold text-sm text-[#091b30]">{step.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{step.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedApp.certificate && (
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-[#1b6e49] font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="size-4" />
                    Sertifikat resmi telah diterbitkan
                  </span>
                  <Link
                    to={`/sertifikat/${selectedApp.certificate.certificateNumber.replace(/\//g, '-')}`}
                    className="pill-solid px-6 py-2 text-xs font-semibold"
                  >
                    LIHAT SERTIFIKAT
                  </Link>
                </div>
              )}
            </div>

            {/* Right Information Cards */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#091b30] uppercase">
                  INFORMASI LAYANAN
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-slate-400 text-xs block">Pemohon</span>
                    <span className="font-medium text-[#091b30]">{selectedApp.applicantName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Proyek</span>
                    <span className="font-medium text-[#091b30]">{selectedApp.projectName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Estimasi selesai</span>
                    <span className="font-medium text-[#091b30]">
                      {selectedApp.status === 'sertifikat_terbit'
                        ? 'Selesai'
                        : '25 November 2026'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('riwayat')}
                    className="w-full pill-outline py-2.5 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                  >
                    RIWAYAT LAYANAN
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 space-y-3">
                <h3 className="font-display text-base font-bold text-[#091b30] uppercase">
                  PENGAJUAN TERBARU
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedApp.id}
                  <br />
                  {selectedApp.statusLabel}
                  <br />
                  24 November 2026, 09.14 WIB
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('ajukan')}
                  className="w-full pill-outline py-2 text-xs font-semibold bg-[#f4efe6] border-slate-300"
                >
                  LIHAT PERMOHONAN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. RIWAYAT LAYANAN (Riwayat layanan.png) */}
      {activeTab === 'riwayat' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#091b30] tracking-tight">
                RIWAYAT LAYANAN
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Semua pengujian dan dokumen hasilmu tersimpan di sini.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#091b30] uppercase">
              {clientApps.filter((a) => a.certificate).length} LAYANAN SELESAI
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="pb-3">NOMOR / PENGUJIAN</th>
                    <th className="pb-3">SELESAI</th>
                    <th className="pb-3">HASIL</th>
                    <th className="pb-3 text-right">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {clientApps
                    .filter((a) => a.certificate)
                    .map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 pr-4">
                          <div className="font-bold text-[#091b30]">{app.id}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{app.testType}</div>
                        </td>
                        <td className="py-4 text-slate-600 whitespace-nowrap">
                          {app.certificate?.issuedAt || app.formattedDate}
                        </td>
                        <td className="py-4 whitespace-nowrap">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#1b6e49] text-white">
                            Sertifikat terbit
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenCertificate(app.certificate?.certificateNumber)
                            }
                            className="pill-outline px-5 py-1.5 text-xs font-semibold bg-[#f4efe6] border-slate-300 hover:border-[#091b30]"
                          >
                            LIHAT
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Menampilkan seluruh layanan bersertifikat aktif.</span>
              <button
                type="button"
                onClick={() => setActiveTab('ringkasan')}
                className="pill-outline px-6 py-2 text-xs font-semibold bg-[#f4efe6] border-slate-300"
              >
                DASBOR
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
