export type Role = 'klien' | 'admin' | 'teknisi' | 'kepala' | 'verifikator';

export type ApplicationStatus =
  | 'menunggu_verifikasi'
  | 'perlu_perbaikan_berkas'
  | 'berkas_terverifikasi'
  | 'dijadwalkan'
  | 'dalam_pengujian'
  | 'menunggu_persetujuan'
  | 'perlu_perbaikan_hasil'
  | 'sertifikat_terbit';

export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  roleTitle: string;
  email: string;
  organization?: string;
  phone?: string;
}

export interface SpecimenResult {
  id: string;
  specimenCode: string;
  maxLoadKn: number;
  strengthMpa: number;
}

export interface ScheduleInfo {
  date: string;
  time: string;
  room: string;
  technicianId: string;
  technicianName: string;
  equipment: string;
  savedAt: string;
}

export interface TestResultData {
  standard: string;
  specimenDimensions: string;
  crossSectionArea: string;
  specimens: SpecimenResult[];
  averageStrengthMpa: number;
  concreteAgeDays: number;
  crackPatternNotes: string;
  testedAt: string;
  technicianName: string;
  equipment: string;
}

export interface CertificateData {
  certificateNumber: string; // e.g. "SLFT/2026/0148"
  issuedAt: string;
  approvedBy: string;
  approvedByTitle: string;
  qrCodeUrl: string;
  pdfFileName: string;
  status: 'valid' | 'revoked';
}

export interface TimelineEvent {
  step: string;
  title: string;
  dateOrTime: string;
  description: string;
  completed: boolean;
  active?: boolean;
}

export interface LabApplication {
  id: string; // e.g. "LAB-2026-0148"
  createdAt: string;
  formattedDate: string;
  
  // Data Pemohon
  applicantName: string;
  organization: string;
  email: string;
  phone: string;
  
  // Data Sampel & Pengujian
  testType: string; // e.g. "Kuat tekan beton"
  materialName: string; // e.g. "Beton K-350"
  sampleCount: number;
  sampleDimension: string; // e.g. "3 silinder · Ø150 × 300 mm"
  projectName: string; // e.g. "Pembangunan Gedung Teknik"
  
  // Dokumen
  documentFileName: string;
  documentFileSize: string;
  documentUrl?: string;
  
  // Status & Detail
  status: ApplicationStatus;
  statusLabel: string;
  
  // Admin Notes (jika revisi berkas diminta)
  adminRevisionNotes?: string;
  adminRevisionDate?: string;
  
  // Jadwal
  schedule?: ScheduleInfo;
  
  // Hasil Pengujian Teknisi
  testResult?: TestResultData;
  technicianRevisionNotes?: string;
  
  // Sertifikat Digital
  certificate?: CertificateData;
  
  // Timeline Status
  timeline: TimelineEvent[];
}

export interface NotificationItem {
  id: string;
  targetRole: Role;
  targetEmail?: string;
  title: string;
  message: string;
  applicationId: string;
  timestamp: string;
  read: boolean;
}
