import type {
  LabApplication,
  Role,
  UserProfile,
  NotificationItem,
  ApplicationStatus,
  ScheduleInfo,
  TestResultData,
  CertificateData,
} from './simlab-types';

export const USERS: Record<Role, UserProfile> = {
  klien: {
    id: 'user-klien-1',
    name: 'Andi Pratama',
    role: 'klien',
    roleTitle: 'Klien eksternal',
    email: 'andi@ciptakarya.co.id',
    organization: 'PT Cipta Karya Konstruksi',
    phone: '0812 3456 7890',
  },
  admin: {
    id: 'user-admin-1',
    name: 'Rina Wulandari',
    role: 'admin',
    roleTitle: 'Admin lab',
    email: 'rina@simlab-ft.ac.id',
    organization: 'Laboratorium Fakultas Teknik',
    phone: '0811 2233 4455',
  },
  teknisi: {
    id: 'user-teknisi-1',
    name: 'Budi Santoso',
    role: 'teknisi',
    roleTitle: 'Teknisi',
    email: 'budi.santoso@simlab-ft.ac.id',
    organization: 'Laboratorium Struktur FT',
    phone: '0813 9988 7766',
  },
  kepala: {
    id: 'user-kepala-1',
    name: 'Dr. Hendra Wijaya',
    role: 'kepala',
    roleTitle: 'Kepala laboratorium',
    email: 'dr.hendra@simlab-ft.ac.id',
    organization: 'Fakultas Teknik',
    phone: '0812 0011 2233',
  },
  verifikator: {
    id: 'user-verifikator-1',
    name: 'Verifikator Eksternal',
    role: 'verifikator',
    roleTitle: 'Verifikator eksternal',
    email: 'verifikator@auditor.id',
    organization: 'Lembaga Audit Konstruksi',
  },
};

const DEFAULT_APPLICATIONS: LabApplication[] = [
  {
    id: 'LAB-2026-0148',
    createdAt: '2026-11-24T09:14:00Z',
    formattedDate: '24 Nov 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-350',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik',
    documentFileName: 'Surat_permohonan_PT_Cipta_Karya.pdf',
    documentFileSize: '1,2 MB',
    status: 'menunggu_verifikasi',
    statusLabel: 'Menunggu verifikasi',
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '24 Nov · 09.14',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Pemeriksaan berkas',
        dateOrTime: 'Tahap berikutnya',
        description: 'Menunggu pemeriksaan admin lab.',
        completed: false,
        active: true,
      },
      {
        step: '03',
        title: 'Jadwal pengujian',
        dateOrTime: 'Setelah verifikasi',
        description: 'Admin menentukan jadwal dan teknisi.',
        completed: false,
      },
      {
        step: '04',
        title: 'Pelaksanaan pengujian',
        dateOrTime: 'Sesuai jadwal',
        description: 'Teknisi akan mencatat hasil pengujian.',
        completed: false,
      },
      {
        step: '05',
        title: 'Persetujuan dan sertifikat',
        dateOrTime: 'Tahap berikutnya',
        description: 'Hasil akan ditinjau kepala laboratorium.',
        completed: false,
      },
    ],
  },
  {
    id: 'LAB-2026-0147',
    createdAt: '2026-11-23T14:30:00Z',
    formattedDate: '23 Nov 2026',
    applicantName: 'Bambang S.',
    organization: 'CV Bangun Persada',
    email: 'bambang@bangunpersada.co.id',
    phone: '0813 5566 7788',
    testType: 'Uji tarik baja',
    materialName: 'Baja tulangan',
    sampleCount: 4,
    sampleDimension: '4 benda uji · D16 mm',
    projectName: 'Jembatan Kali Krasak',
    documentFileName: 'Surat_Uji_Baja_BangunPersada.pdf',
    documentFileSize: '850 KB',
    status: 'menunggu_verifikasi',
    statusLabel: 'Menunggu verifikasi',
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '23 Nov · 14.30',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Pemeriksaan berkas',
        dateOrTime: 'Tahap berikutnya',
        description: 'Menunggu pemeriksaan admin lab.',
        completed: false,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0146',
    createdAt: '2026-11-22T11:00:00Z',
    formattedDate: '22 Nov 2026',
    applicantName: 'Dewi Kartika',
    organization: 'PT Bumi Infrastruktur',
    email: 'dewi@bumiinfra.co.id',
    phone: '0817 4455 6677',
    testType: 'Analisis saringan',
    materialName: 'Agregat kasar',
    sampleCount: 2,
    sampleDimension: '2 sampel · Karung 25 kg',
    projectName: 'Jalan Tol Seksi 2',
    documentFileName: 'Permohonan_Agregat_BumiInfra.pdf',
    documentFileSize: '1,5 MB',
    status: 'menunggu_verifikasi',
    statusLabel: 'Menunggu verifikasi',
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '22 Nov · 11.00',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Pemeriksaan berkas',
        dateOrTime: 'Tahap berikutnya',
        description: 'Menunggu pemeriksaan admin lab.',
        completed: false,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0145',
    createdAt: '2026-11-21T08:00:00Z',
    formattedDate: '21 Nov 2026',
    applicantName: 'Fajar Nugraha',
    organization: 'CV Bangun Persada',
    email: 'fajar@bangunpersada.co.id',
    phone: '0819 1122 3344',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-300',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Ruko Sentra Niaga',
    documentFileName: 'Surat_Permohonan_Beton_K300.pdf',
    documentFileSize: '900 KB',
    status: 'dijadwalkan',
    statusLabel: 'Terjadwal',
    schedule: {
      date: '25 November 2026',
      time: '11.00 – 13.00 WIB',
      room: 'Laboratorium Struktur · Ruang Uji 01',
      technicianId: 'user-teknisi-1',
      technicianName: 'Budi Santoso',
      equipment: 'Compression Testing Machine · CTM-01',
      savedAt: '2026-11-24T10:00:00Z',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '21 Nov · 08.00',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '21 Nov · 13.00',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '25 Nov 2026, 11.00',
        description: 'Lab Struktur · Budi Santoso',
        completed: true,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0143',
    createdAt: '2026-11-20T10:15:00Z',
    formattedDate: '20 Nov 2026',
    applicantName: 'Hendra Gunawan',
    organization: 'PT Megah Perkasa',
    email: 'hendra@megahperkasa.co.id',
    phone: '0821 7788 9900',
    testType: 'Uji tarik baja',
    materialName: 'Baja tulangan',
    sampleCount: 2,
    sampleDimension: '2 batang · D19 mm',
    projectName: 'Flyover Cempaka Mas',
    documentFileName: 'Surat_Uji_Baja_D19.pdf',
    documentFileSize: '1,1 MB',
    status: 'dijadwalkan',
    statusLabel: 'Terjadwal',
    schedule: {
      date: '25 November 2026',
      time: '13.00 – 15.00 WIB',
      room: 'Laboratorium Bahan · Ruang Tarik',
      technicianId: 'user-teknisi-1',
      technicianName: 'Budi Santoso',
      equipment: 'Universal Testing Machine · UTM-02',
      savedAt: '2026-11-24T11:00:00Z',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '20 Nov · 10.15',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '20 Nov · 15.00',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '25 Nov 2026, 13.00',
        description: 'Lab Bahan · Budi Santoso',
        completed: true,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0142',
    createdAt: '2026-11-20T09:14:00Z',
    formattedDate: '20 Nov 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-350',
    sampleCount: 3,
    sampleDimension: '3 benda uji · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik',
    documentFileName: 'Surat_Permohonan_Beton_Tahap1.pdf',
    documentFileSize: '1,2 MB',
    status: 'dalam_pengujian',
    statusLabel: 'Dalam pengujian',
    schedule: {
      date: '24 November 2026',
      time: '09.00 – 11.00 WIB',
      room: 'Laboratorium Struktur · Ruang Uji 01',
      technicianId: 'user-teknisi-1',
      technicianName: 'Budi Santoso',
      equipment: 'Compression Testing Machine · CTM-01',
      savedAt: '2026-11-21T10:00:00Z',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '20 Nov · 09.14',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '20 Nov · 13.20',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '21 Nov · 10.00',
        description: '24 Nov 2026, 09.00 · Lab Struktur',
        completed: true,
      },
      {
        step: '04',
        title: 'Pengujian berlangsung',
        dateOrTime: '24 Nov · 09.00',
        description: 'Budi Santoso sedang menguji 3 benda uji.',
        completed: true,
        active: true,
      },
      {
        step: '05',
        title: 'Persetujuan dan sertifikat',
        dateOrTime: 'Tahap berikutnya',
        description: 'Hasil akan ditinjau kepala laboratorium.',
        completed: false,
      },
    ],
  },
  {
    id: 'LAB-2026-0140',
    createdAt: '2026-11-19T13:00:00Z',
    formattedDate: '19 Nov 2026',
    applicantName: 'Siti Rahmawati',
    organization: 'PT Prima Mandiri',
    email: 'siti@primamandiri.co.id',
    phone: '0812 8899 0011',
    testType: 'Analisis gradasi',
    materialName: 'Agregat kasar',
    sampleCount: 2,
    sampleDimension: '2 sampel agregat pecah',
    projectName: 'Pabrik Precast Cibitung',
    documentFileName: 'Surat_Permohonan_Agregat.pdf',
    documentFileSize: '780 KB',
    status: 'menunggu_persetujuan',
    statusLabel: 'Menunggu tinjauan',
    testResult: {
      standard: 'SNI ASTM C136:2012',
      specimenDimensions: 'Saringan 1/2", 3/8", No.4, No.8',
      crossSectionArea: '-',
      specimens: [
        { id: '1', specimenCode: 'S-01', maxLoadKn: 0, strengthMpa: 2.8 },
        { id: '2', specimenCode: 'S-02', maxLoadKn: 0, strengthMpa: 2.9 },
      ],
      averageStrengthMpa: 2.85,
      concreteAgeDays: 0,
      crackPatternNotes: 'Gradasi lolos ayakan seragam sesuai spesifikasi kelas A.',
      testedAt: '24 November 2026',
      technicianName: 'Siti Rahmawati',
      equipment: 'Sieve Shaker · SS-01',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '19 Nov · 13.00',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '20 Nov · 09.00',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '21 Nov · 10.00',
        description: 'Lab Bahan · Siti Rahmawati',
        completed: true,
      },
      {
        step: '04',
        title: 'Pengujian selesai',
        dateOrTime: '24 Nov · 14.00',
        description: 'Catatan hasil telah dikirim teknisi.',
        completed: true,
      },
      {
        step: '05',
        title: 'Menunggu persetujuan',
        dateOrTime: '24 Nov',
        description: 'Menunggu tanda tangan digital Kepala Lab.',
        completed: false,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0138',
    createdAt: '2026-11-18T10:00:00Z',
    formattedDate: '18 Nov 2026',
    applicantName: 'Budi Santoso',
    organization: 'PT Adhi Beton',
    email: 'proyek@adhibeton.co.id',
    phone: '0813 6677 8899',
    testType: 'Uji tarik',
    materialName: 'Baja tulangan',
    sampleCount: 3,
    sampleDimension: '3 batang · D13 mm',
    projectName: 'Pondasi Bored Pile LRT',
    documentFileName: 'Surat_Uji_Baja_AdhiBeton.pdf',
    documentFileSize: '1,4 MB',
    status: 'menunggu_persetujuan',
    statusLabel: 'Menunggu tinjauan',
    testResult: {
      standard: 'SNI 2052:2017',
      specimenDimensions: 'D13 mm · Panjang 500 mm',
      crossSectionArea: '132,73 mm²',
      specimens: [
        { id: '1', specimenCode: 'BJ-01', maxLoadKn: 68.2, strengthMpa: 513.8 },
        { id: '2', specimenCode: 'BJ-02', maxLoadKn: 69.1, strengthMpa: 520.6 },
        { id: '3', specimenCode: 'BJ-03', maxLoadKn: 68.7, strengthMpa: 517.5 },
      ],
      averageStrengthMpa: 517.3,
      concreteAgeDays: 0,
      crackPatternNotes: 'Patah ulet (cup and cone) di tengah panjang ukur.',
      testedAt: '24 November 2026',
      technicianName: 'Budi Santoso',
      equipment: 'Universal Testing Machine · UTM-02',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '18 Nov · 10.00',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '18 Nov · 14.00',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '19 Nov · 09.00',
        description: 'Lab Bahan · Budi Santoso',
        completed: true,
      },
      {
        step: '04',
        title: 'Pengujian selesai',
        dateOrTime: '24 Nov · 15.30',
        description: 'Catatan hasil telah dikirim teknisi.',
        completed: true,
      },
      {
        step: '05',
        title: 'Menunggu persetujuan',
        dateOrTime: '24 Nov',
        description: 'Menunggu tanda tangan digital Kepala Lab.',
        completed: false,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0130',
    createdAt: '2026-11-12T09:00:00Z',
    formattedDate: '12 Nov 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Uji tarik baja tulangan',
    materialName: 'Baja tulangan',
    sampleCount: 2,
    sampleDimension: '2 benda uji · D16 mm',
    projectName: 'Pembangunan Gedung Teknik',
    documentFileName: 'Surat_Permohonan_Baja_Tulangan.pdf',
    documentFileSize: '1,0 MB',
    status: 'sertifikat_terbit',
    statusLabel: 'Sertifikat terbit',
    schedule: {
      date: '13 November 2026',
      time: '10.00 – 12.00 WIB',
      room: 'Laboratorium Bahan · Ruang Tarik',
      technicianId: 'user-teknisi-1',
      technicianName: 'Budi Santoso',
      equipment: 'Universal Testing Machine · UTM-02',
      savedAt: '2026-11-12T11:00:00Z',
    },
    testResult: {
      standard: 'SNI 2052:2017',
      specimenDimensions: 'D16 mm · Panjang 600 mm',
      crossSectionArea: '201,06 mm²',
      specimens: [
        { id: '1', specimenCode: 'BJ-16-01', maxLoadKn: 122.5, strengthMpa: 609.3 },
        { id: '2', specimenCode: 'BJ-16-02', maxLoadKn: 123.0, strengthMpa: 611.8 },
      ],
      averageStrengthMpa: 610.0,
      concreteAgeDays: 0,
      crackPatternNotes: 'Tegangan leleh 425 MPa · Kuat tarik 610 MPa. Patah ulet.',
      testedAt: '13 November 2026',
      technicianName: 'Budi Santoso',
      equipment: 'Universal Testing Machine · UTM-02',
    },
    certificate: {
      certificateNumber: 'SLFT/2026/0130',
      issuedAt: '14 November 2026',
      approvedBy: 'Dr. Hendra Wijaya',
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: '/verifikasi?no=SLFT/2026/0130',
      pdfFileName: 'SLFT_2026_0130.pdf',
      status: 'valid',
    },
    timeline: [
      {
        step: '01',
        title: 'Permohonan diterima',
        dateOrTime: '12 Nov · 09.00',
        description: 'Data dan dokumen berhasil dikirim.',
        completed: true,
      },
      {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: '12 Nov · 11.30',
        description: 'Diverifikasi oleh Rina Wulandari.',
        completed: true,
      },
      {
        step: '03',
        title: 'Pengujian dijadwalkan',
        dateOrTime: '12 Nov · 14.00',
        description: '13 Nov 2026, 10.00 · Lab Bahan',
        completed: true,
      },
      {
        step: '04',
        title: 'Pengujian selesai',
        dateOrTime: '13 Nov · 11.45',
        description: 'Budi Santoso telah menyelesaikan uji tarik.',
        completed: true,
      },
      {
        step: '05',
        title: 'Sertifikat diterbitkan',
        dateOrTime: '14 Nov 2026',
        description: 'Disahkan oleh Dr. Hendra Wijaya (SLFT/2026/0130).',
        completed: true,
        active: true,
      },
    ],
  },
  {
    id: 'LAB-2026-0124',
    createdAt: '2026-11-06T09:00:00Z',
    formattedDate: '06 Nov 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-350',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik - Lantai 2',
    documentFileName: 'Surat_Permohonan_Lantai2.pdf',
    documentFileSize: '1,1 MB',
    status: 'sertifikat_terbit',
    statusLabel: 'Sertifikat terbit',
    certificate: {
      certificateNumber: 'SLFT/2026/0124',
      issuedAt: '09 November 2026',
      approvedBy: 'Dr. Hendra Wijaya',
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: '/verifikasi?no=SLFT/2026/0124',
      pdfFileName: 'SLFT_2026_0124.pdf',
      status: 'valid',
    },
    timeline: [],
  },
  {
    id: 'LAB-2026-0118',
    createdAt: '2026-10-30T09:00:00Z',
    formattedDate: '30 Okt 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-300',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik - Kolom',
    documentFileName: 'Surat_Permohonan_Kolom.pdf',
    documentFileSize: '1,1 MB',
    status: 'sertifikat_terbit',
    statusLabel: 'Sertifikat terbit',
    certificate: {
      certificateNumber: 'SLFT/2026/0118',
      issuedAt: '02 November 2026',
      approvedBy: 'Dr. Hendra Wijaya',
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: '/verifikasi?no=SLFT/2026/0118',
      pdfFileName: 'SLFT_2026_0118.pdf',
      status: 'valid',
    },
    timeline: [],
  },
  {
    id: 'LAB-2026-0102',
    createdAt: '2026-10-18T09:00:00Z',
    formattedDate: '18 Okt 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Analisis gradasi agregat',
    materialName: 'Agregat kasar',
    sampleCount: 2,
    sampleDimension: '2 sampel karung',
    projectName: 'Pembangunan Gedung Teknik - Pondasi',
    documentFileName: 'Surat_Permohonan_Agregat_Pondasi.pdf',
    documentFileSize: '950 KB',
    status: 'sertifikat_terbit',
    statusLabel: 'Sertifikat terbit',
    certificate: {
      certificateNumber: 'SLFT/2026/0102',
      issuedAt: '21 Oktober 2026',
      approvedBy: 'Dr. Hendra Wijaya',
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: '/verifikasi?no=SLFT/2026/0102',
      pdfFileName: 'SLFT_2026_0102.pdf',
      status: 'valid',
    },
    timeline: [],
  },
  {
    id: 'LAB-2026-0095',
    createdAt: '2026-10-08T09:00:00Z',
    formattedDate: '08 Okt 2026',
    applicantName: 'Andi Pratama',
    organization: 'PT Cipta Karya Konstruksi',
    email: 'andi@ciptakarya.co.id',
    phone: '0812 3456 7890',
    testType: 'Kuat tekan beton',
    materialName: 'Beton K-250',
    sampleCount: 3,
    sampleDimension: '3 silinder · Ø150 × 300 mm',
    projectName: 'Pembangunan Gedung Teknik - Lantai Kerja',
    documentFileName: 'Surat_Permohonan_LantaiKerja.pdf',
    documentFileSize: '1,3 MB',
    status: 'sertifikat_terbit',
    statusLabel: 'Sertifikat terbit',
    certificate: {
      certificateNumber: 'SLFT/2026/0095',
      issuedAt: '12 Oktober 2026',
      approvedBy: 'Dr. Hendra Wijaya',
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: '/verifikasi?no=SLFT/2026/0095',
      pdfFileName: 'SLFT_2026_0095.pdf',
      status: 'valid',
    },
    timeline: [],
  },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    targetRole: 'klien',
    targetEmail: 'andi@ciptakarya.co.id',
    title: 'Pengujian Sedang Berlangsung',
    message: 'Pengujian LAB-2026-0142 sedang dikerjakan oleh Budi Santoso. Pembaruan dikirim ke andi@ciptakarya.co.id.',
    applicationId: 'LAB-2026-0142',
    timestamp: '24 Nov 2026 · 09.00 WIB',
    read: false,
  },
  {
    id: 'notif-2',
    targetRole: 'admin',
    title: 'Permohonan Masuk',
    message: 'LAB-2026-0148 masuk pukul 09.14 WIB. Klien menerima notifikasi bahwa permohonan sedang menunggu verifikasi.',
    applicationId: 'LAB-2026-0148',
    timestamp: '24 Nov 2026 · 09.14 WIB',
    read: false,
  },
  {
    id: 'notif-3',
    targetRole: 'teknisi',
    title: 'Penugasan Baru',
    message: 'LAB-2026-0148 (Kuat tekan beton K-350) dijadwalkan pada 25 November 2026 pukul 09.00 WIB.',
    applicationId: 'LAB-2026-0148',
    timestamp: '24 Nov 2026 · 10.00 WIB',
    read: false,
  },
  {
    id: 'notif-4',
    targetRole: 'kepala',
    title: 'Hasil Uji Siap Ditinjau',
    message: 'Budi Santoso telah mengirim hasil pengujian LAB-2026-0148 untuk ditinjau dan diterbitkan sertifikat.',
    applicationId: 'LAB-2026-0148',
    timestamp: '25 Nov 2026 · 10.45 WIB',
    read: false,
  },
];

const STORAGE_KEYS = {
  APPLICATIONS: 'simlab_applications_v1',
  NOTIFICATIONS: 'simlab_notifications_v1',
  ACTIVE_ROLE: 'simlab_active_role_v1',
};

export interface DbSnapshot {
  role: Role;
  user: UserProfile;
  applications: LabApplication[];
  notifications: NotificationItem[];
}

class SimLabDatabase {
  private listeners: Set<() => void> = new Set();
  private inMemoryApps: LabApplication[] = [...DEFAULT_APPLICATIONS];
  private inMemoryNotifs: NotificationItem[] = [...DEFAULT_NOTIFICATIONS];
  private inMemoryRole: Role = 'klien';
  private snapshot!: DbSnapshot;

  constructor() {
    this.updateSnapshot();
    if (typeof window !== 'undefined') {
      this.initFromStorage();
      this.updateSnapshot();
      window.addEventListener('storage', (e) => {
        if (e.key?.startsWith('simlab_')) {
          this.initFromStorage();
          this.notify();
        }
      });
    }
  }

  private updateSnapshot() {
    this.snapshot = {
      role: this.inMemoryRole,
      user: USERS[this.inMemoryRole] || USERS.klien,
      applications: this.inMemoryApps,
      notifications: this.inMemoryNotifs,
    };
  }

  public getSnapshot(): DbSnapshot {
    if (!this.snapshot) {
      this.updateSnapshot();
    }
    return this.snapshot;
  }

  private initFromStorage() {
    try {
      if (typeof window !== 'undefined' && typeof window.localStorage?.getItem === 'function') {
        const appsStr = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
        if (appsStr) {
          this.inMemoryApps = JSON.parse(appsStr);
        } else {
          localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(DEFAULT_APPLICATIONS));
        }

        const notifsStr = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
        if (notifsStr) {
          this.inMemoryNotifs = JSON.parse(notifsStr);
        } else {
          localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
        }

        const roleStr = localStorage.getItem(STORAGE_KEYS.ACTIVE_ROLE) as Role | null;
        if (roleStr && USERS[roleStr]) {
          this.inMemoryRole = roleStr;
        }
      }
    } catch {
      // Fallback in-memory
    }
  }

  private persist() {
    if (typeof window !== 'undefined' && typeof window.localStorage?.setItem === 'function') {
      try {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(this.inMemoryApps));
        localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(this.inMemoryNotifs));
        localStorage.setItem(STORAGE_KEYS.ACTIVE_ROLE, this.inMemoryRole);
      } catch (err) {
        console.error('Storage write error:', err);
      }
    }
    this.notify();
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.updateSnapshot();
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error('Listener error:', err);
      }
    });
  }

  // --- Auth & Role ---
  public getActiveRole(): Role {
    return this.inMemoryRole;
  }

  public setActiveRole(role: Role) {
    if (USERS[role]) {
      this.inMemoryRole = role;
      this.persist();
    }
  }

  public getCurrentUser(): UserProfile {
    return USERS[this.inMemoryRole];
  }

  // --- Read Operations ---
  public getApplications(): LabApplication[] {
    return [...this.inMemoryApps];
  }

  public getApplicationById(id: string): LabApplication | undefined {
    return this.inMemoryApps.find((app) => app.id.toUpperCase() === id.toUpperCase());
  }

  public getCertificateByNumber(certNumber: string): LabApplication | undefined {
    const cleanNumber = certNumber.trim().toUpperCase().replace(/[-_ ]/g, '/');
    return this.inMemoryApps.find((app) => {
      if (!app.certificate) return false;
      const appCert = app.certificate.certificateNumber.toUpperCase().replace(/[-_ ]/g, '/');
      return appCert === cleanNumber || app.id.toUpperCase() === cleanNumber;
    });
  }

  public getNotifications(role?: Role): NotificationItem[] {
    if (!role) return [...this.inMemoryNotifs];
    return this.inMemoryNotifs.filter((n) => n.targetRole === role);
  }

  // --- Write Operations / Business Workflows ---

  // 1. Klien Ajukan Permohonan (UC-01)
  public createApplication(data: {
    applicantName: string;
    organization: string;
    email: string;
    phone: string;
    testType: string;
    materialName: string;
    sampleCount: number;
    sampleDimension: string;
    projectName: string;
    documentFileName?: string;
    documentFileSize?: string;
  }): LabApplication {
    const nextNumber = 149 + Math.floor(Math.random() * 50);
    const id = `LAB-2026-${String(nextNumber).padStart(4, '0')}`;
    const now = new Date();
    const formattedDate = `${now.getDate()} Nov 2026`;
    const formattedTime = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;

    const newApp: LabApplication = {
      id,
      createdAt: now.toISOString(),
      formattedDate,
      applicantName: data.applicantName || 'Andi Pratama',
      organization: data.organization || 'PT Cipta Karya Konstruksi',
      email: data.email || 'andi@ciptakarya.co.id',
      phone: data.phone || '0812 3456 7890',
      testType: data.testType || 'Kuat tekan beton',
      materialName: data.materialName || 'Beton K-350',
      sampleCount: data.sampleCount || 3,
      sampleDimension: data.sampleDimension || '3 silinder · Ø150 × 300 mm',
      projectName: data.projectName || 'Pembangunan Gedung Teknik',
      documentFileName: data.documentFileName || 'Surat_permohonan_PT_Cipta_Karya.pdf',
      documentFileSize: data.documentFileSize || '1,2 MB',
      status: 'menunggu_verifikasi',
      statusLabel: 'Menunggu verifikasi',
      timeline: [
        {
          step: '01',
          title: 'Permohonan diterima',
          dateOrTime: `${now.getDate()} Nov · ${formattedTime}`,
          description: 'Data dan dokumen berhasil dikirim.',
          completed: true,
        },
        {
          step: '02',
          title: 'Pemeriksaan berkas',
          dateOrTime: 'Tahap berikutnya',
          description: 'Menunggu pemeriksaan admin lab.',
          completed: false,
          active: true,
        },
        {
          step: '03',
          title: 'Jadwal pengujian',
          dateOrTime: 'Setelah verifikasi',
          description: 'Admin menentukan jadwal dan teknisi.',
          completed: false,
        },
        {
          step: '04',
          title: 'Pelaksanaan pengujian',
          dateOrTime: 'Sesuai jadwal',
          description: 'Teknisi akan mencatat hasil pengujian.',
          completed: false,
        },
        {
          step: '05',
          title: 'Persetujuan dan sertifikat',
          dateOrTime: 'Tahap berikutnya',
          description: 'Hasil akan ditinjau kepala laboratorium.',
          completed: false,
        },
      ],
    };

    this.inMemoryApps = [newApp, ...this.inMemoryApps];

    // Notification to admin
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}`,
      targetRole: 'admin',
      title: 'Permohonan Baru Masuk',
      message: `${id} (${data.materialName}) diajukan oleh ${data.organization}. Menunggu verifikasi berkas.`,
      applicationId: id,
      timestamp: `${formattedDate} · ${formattedTime} WIB`,
      read: false,
    });

    this.persist();
    return newApp;
  }

  // 2. Admin Verifikasi Berkas (UC-04)
  public verifyDocuments(
    id: string,
    action: 'approve' | 'request_repair',
    notes?: string
  ): LabApplication | undefined {
    const app = this.inMemoryApps.find((a) => a.id === id);
    if (!app) return undefined;

    if (action === 'approve') {
      app.status = 'berkas_terverifikasi';
      app.statusLabel = 'Berkas terverifikasi';
      app.timeline[1] = {
        step: '02',
        title: 'Berkas terverifikasi',
        dateOrTime: 'Hari ini',
        description: 'Diverifikasi oleh Rina Wulandari. Seluruh dokumen sesuai.',
        completed: true,
      };
      app.timeline[2] = {
        ...app.timeline[2],
        active: true,
      };

      this.inMemoryNotifs.unshift({
        id: `notif-${Date.now()}`,
        targetRole: 'klien',
        targetEmail: app.email,
        title: 'Berkas Terverifikasi',
        message: `Berkas permohonan ${id} telah disetujui admin dan siap dijadwalkan.`,
        applicationId: id,
        timestamp: 'Hari ini · Sesaat lalu',
        read: false,
      });
    } else {
      app.status = 'perlu_perbaikan_berkas';
      app.statusLabel = 'Perlu perbaikan';
      app.adminRevisionNotes =
        notes ||
        'Mohon lengkapi tanda tangan pemohon pada surat permohonan. Data sampel sudah sesuai dan tidak perlu diubah.';
      app.adminRevisionDate = new Date().toLocaleDateString('id-ID');

      this.inMemoryNotifs.unshift({
        id: `notif-${Date.now()}`,
        targetRole: 'klien',
        targetEmail: app.email,
        title: 'Perbaikan Berkas Diminta',
        message: `Admin meminta revisi untuk ${id}: ${app.adminRevisionNotes}`,
        applicationId: id,
        timestamp: 'Hari ini · Sesaat lalu',
        read: false,
      });
    }

    this.persist();
    return app;
  }

  // 3. Admin Jadwalkan Pengujian & Tunjuk Teknisi (UC-05)
  public scheduleTest(
    id: string,
    schedule: {
      date: string;
      time: string;
      room: string;
      technicianId: string;
      technicianName: string;
      equipment: string;
    }
  ): LabApplication | undefined {
    const app = this.inMemoryApps.find((a) => a.id === id);
    if (!app) return undefined;

    app.status = 'dijadwalkan';
    app.statusLabel = 'Terjadwal';
    app.schedule = {
      ...schedule,
      savedAt: new Date().toISOString(),
    };

    app.timeline[2] = {
      step: '03',
      title: 'Pengujian dijadwalkan',
      dateOrTime: `${schedule.date}, ${schedule.time}`,
      description: `${schedule.room} · Teknisi: ${schedule.technicianName}`,
      completed: true,
    };
    app.timeline[3] = {
      ...app.timeline[3],
      active: true,
    };

    // Notify technician & client
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}-1`,
      targetRole: 'teknisi',
      title: 'Jadwal Pengujian Baru',
      message: `${id} (${app.materialName}) telah ditugaskan kepada Anda pada ${schedule.date} pukul ${schedule.time}.`,
      applicationId: id,
      timestamp: 'Hari ini · Sesaat lalu',
      read: false,
    });
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}-2`,
      targetRole: 'klien',
      targetEmail: app.email,
      title: 'Pengujian Dijadwalkan',
      message: `Pengujian ${id} telah dijadwalkan pada ${schedule.date} pukul ${schedule.time} di ${schedule.room}.`,
      applicationId: id,
      timestamp: 'Hari ini · Sesaat lalu',
      read: false,
    });

    this.persist();
    return app;
  }

  // 4. Teknisi Catat Hasil Pengujian (UC-06)
  public recordTestResults(
    id: string,
    data: {
      standard?: string;
      specimens: Array<{ id: string; specimenCode: string; maxLoadKn: number; strengthMpa: number }>;
      notes: string;
      technicianName?: string;
    }
  ): LabApplication | undefined {
    const app = this.inMemoryApps.find((a) => a.id === id);
    if (!app) return undefined;

    const avg =
      data.specimens.reduce((sum, s) => sum + s.strengthMpa, 0) / (data.specimens.length || 1);

    app.status = 'menunggu_persetujuan';
    app.statusLabel = 'Menunggu persetujuan';
    app.testResult = {
      standard: data.standard || 'SNI 1974:2011',
      specimenDimensions: 'Silinder Ø150 × 300 mm',
      crossSectionArea: '17.671,46 mm²',
      specimens: data.specimens,
      averageStrengthMpa: Number(avg.toFixed(2)),
      concreteAgeDays: 28,
      crackPatternNotes: data.notes || 'Pola retak normal. Seluruh sampel diuji pada umur 28 hari.',
      testedAt: '25 November 2026',
      technicianName: data.technicianName || 'Budi Santoso',
      equipment: app.schedule?.equipment || 'Compression Testing Machine · CTM-01',
    };

    app.timeline[3] = {
      step: '04',
      title: 'Pengujian selesai',
      dateOrTime: '25 Nov · 10.42 WIB',
      description: `Diuji oleh ${data.technicianName || 'Budi Santoso'}. Rata-rata ${avg.toFixed(2)} MPa.`,
      completed: true,
    };
    app.timeline[4] = {
      ...app.timeline[4],
      active: true,
    };

    // Notify Kepala Lab & Client
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}-1`,
      targetRole: 'kepala',
      title: 'Hasil Uji Siap Ditinjau',
      message: `Hasil pengujian ${id} (${app.materialName}) telah diserahkan dan menunggu persetujuan Anda.`,
      applicationId: id,
      timestamp: 'Hari ini · Sesaat lalu',
      read: false,
    });
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}-2`,
      targetRole: 'klien',
      targetEmail: app.email,
      title: 'Pengujian Telah Selesai',
      message: `Pengujian ${id} telah selesai dilaksanakan dan sedang menunggu persetujuan Kepala Laboratorium.`,
      applicationId: id,
      timestamp: 'Hari ini · Sesaat lalu',
      read: false,
    });

    this.persist();
    return app;
  }

  // 5. Kepala Lab Kembalikan Hasil ke Teknisi (UC-03 Rejection)
  public returnResultsToTechnician(id: string, notes: string): LabApplication | undefined {
    const app = this.inMemoryApps.find((a) => a.id === id);
    if (!app) return undefined;

    app.status = 'perlu_perbaikan_hasil';
    app.statusLabel = 'Perlu perbaikan teknisi';
    app.technicianRevisionNotes =
      notes ||
      'Mohon pastikan umur beton 28 hari telah tercatat dan tambahkan keterangan pola keretakan untuk setiap benda uji.';

    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}`,
      targetRole: 'teknisi',
      title: 'Hasil Perlu Diperbaiki',
      message: `Kepala Lab mengembalikan hasil ${id}: ${app.technicianRevisionNotes}`,
      applicationId: id,
      timestamp: 'Hari ini · Sesaat lalu',
      read: false,
    });

    this.persist();
    return app;
  }

  // 6. Kepala Lab Setujui & Terbitkan Sertifikat Digital (UC-03 & UC-07)
  public approveAndIssueCertificate(
    id: string,
    approverName: string = 'Dr. Hendra Wijaya'
  ): LabApplication | undefined {
    const app = this.inMemoryApps.find((a) => a.id === id);
    if (!app) return undefined;

    const certNum = id.replace('LAB-', 'SLFT/').replace(/-/g, '/');
    const certPdf = `${id.replace(/-/g, '_')}.pdf`;

    const certData: CertificateData = {
      certificateNumber: certNum,
      issuedAt: '25 November 2026',
      approvedBy: approverName,
      approvedByTitle: 'Kepala Laboratorium',
      qrCodeUrl: `/verifikasi?no=${certNum}`,
      pdfFileName: certPdf,
      status: 'valid',
    };

    app.status = 'sertifikat_terbit';
    app.statusLabel = 'Sertifikat terbit';
    app.certificate = certData;

    app.timeline[4] = {
      step: '05',
      title: 'Sertifikat diterbitkan',
      dateOrTime: '25 Nov · 14.10 WIB',
      description: `Disetujui oleh ${approverName}. Sertifikat digital ${certNum} aktif.`,
      completed: true,
      active: true,
    };

    // Notify client
    this.inMemoryNotifs.unshift({
      id: `notif-${Date.now()}`,
      targetRole: 'klien',
      targetEmail: app.email,
      title: 'Sertifikat Hasil Uji Terbit!',
      message: `Sertifikat ${certNum} untuk ${app.materialName} telah diterbitkan dan dapat diunduh sekarang.`,
      applicationId: id,
      timestamp: '25 Nov 2026 · 14.10 WIB',
      read: false,
    });

    this.persist();
    return app;
  }

  // Reset database back to default seed data
  public resetDatabase() {
    this.inMemoryApps = [...DEFAULT_APPLICATIONS];
    this.inMemoryNotifs = [...DEFAULT_NOTIFICATIONS];
    this.inMemoryRole = 'klien';
    this.persist();
  }
}

export const db = new SimLabDatabase();
