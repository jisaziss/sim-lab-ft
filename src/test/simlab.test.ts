import { describe, expect, it, beforeEach } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import { createRouter, rootRouteId } from '@tanstack/react-router';
import { routeTree } from '@/routeTree.gen';
import { db } from '@/lib/simlab-db';

describe('SIM-LAB Routing Suite', () => {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
  });

  const routes = [
    '/',
    '/masuk',
    '/klien',
    '/admin',
    '/teknisi',
    '/kepala',
    '/verifikasi',
    '/sertifikat/SLFT-2026-0148',
  ];

  routes.forEach((path) => {
    it(`matches page for ${path} without falling back to root not-found`, () => {
      const matches = router.matchRoutes(path);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  });
});

describe('SIM-LAB Database & End-to-End Workflow', () => {
  beforeEach(() => {
    db.resetDatabase();
  });

  it('provides default seed data matching reference screenshots', () => {
    const apps = db.getApplications();
    expect(apps.length).toBeGreaterThanOrEqual(10);

    const app148 = db.getApplicationById('LAB-2026-0148');
    expect(app148).toBeDefined();
    expect(app148?.materialName).toBe('Beton K-350');
    expect(app148?.applicantName).toBe('Andi Pratama');
    expect(app148?.status).toBe('menunggu_verifikasi');

    const app130 = db.getApplicationById('LAB-2026-0130');
    expect(app130?.certificate?.certificateNumber).toBe('SLFT/2026/0130');
  });

  it('handles client application submission (UC-01)', () => {
    const newApp = db.createApplication({
      applicantName: 'Budi Santoso',
      organization: 'PT Jaya Konstruksi',
      email: 'budi@jayakonstruksi.com',
      phone: '081299887766',
      testType: 'Kuat tekan beton',
      materialName: 'Beton K-400',
      sampleCount: 3,
      sampleDimension: '3 silinder · Ø150 × 300 mm',
      projectName: 'Apartemen Tower B',
    });

    expect(newApp.id).toMatch(/^LAB-2026-\d{4}$/);
    expect(newApp.status).toBe('menunggu_verifikasi');

    const found = db.getApplicationById(newApp.id);
    expect(found).toBeDefined();
    expect(found?.materialName).toBe('Beton K-400');
  });

  it('handles admin document verification (UC-04)', () => {
    // Test request repair
    const repairApp = db.verifyDocuments('LAB-2026-0148', 'request_repair', 'Tanda tangan kurang');
    expect(repairApp?.status).toBe('perlu_perbaikan_berkas');
    expect(repairApp?.adminRevisionNotes).toBe('Tanda tangan kurang');

    // Test approve
    const approvedApp = db.verifyDocuments('LAB-2026-0148', 'approve');
    expect(approvedApp?.status).toBe('berkas_terverifikasi');
  });

  it('handles test scheduling and technician assignment (UC-05)', () => {
    db.verifyDocuments('LAB-2026-0148', 'approve');
    const scheduled = db.scheduleTest('LAB-2026-0148', {
      date: '25 November 2026',
      time: '09.00 – 11.00 WIB',
      room: 'Laboratorium Struktur · Ruang Uji 01',
      technicianId: 'user-teknisi-1',
      technicianName: 'Budi Santoso',
      equipment: 'Compression Testing Machine · CTM-01',
    });

    expect(scheduled?.status).toBe('dijadwalkan');
    expect(scheduled?.schedule?.technicianName).toBe('Budi Santoso');
  });

  it('handles technician recording test results (UC-06)', () => {
    const recorded = db.recordTestResults('LAB-2026-0148', {
      standard: 'SNI 1974:2011',
      specimens: [
        { id: '1', specimenCode: 'B-01', maxLoadKn: 620, strengthMpa: 35.09 },
        { id: '2', specimenCode: 'B-02', maxLoadKn: 635, strengthMpa: 35.93 },
        { id: '3', specimenCode: 'B-03', maxLoadKn: 628, strengthMpa: 35.54 },
      ],
      notes: 'Pola retak normal. Seluruh sampel diuji pada umur 28 hari.',
      technicianName: 'Budi Santoso',
    });

    expect(recorded?.status).toBe('menunggu_persetujuan');
    expect(recorded?.testResult?.averageStrengthMpa).toBe(35.52);
    expect(recorded?.testResult?.specimens.length).toBe(3);
  });

  it('handles lab head approval and certificate issuance (UC-03 & UC-07)', () => {
    const certified = db.approveAndIssueCertificate('LAB-2026-0148', 'Dr. Hendra Wijaya');
    expect(certified?.status).toBe('sertifikat_terbit');
    expect(certified?.certificate?.certificateNumber).toBe('SLFT/2026/0148');
    expect(certified?.certificate?.status).toBe('valid');

    // Certificate is verifiable by public / verifikator
    const verified = db.getCertificateByNumber('SLFT/2026/0148');
    expect(verified).toBeDefined();
    expect(verified?.id).toBe('LAB-2026-0148');
  });

  it('verifies existing certificates by formatting variants', () => {
    expect(db.getCertificateByNumber('SLFT/2026/0130')).toBeDefined();
    expect(db.getCertificateByNumber('SLFT-2026-0130')).toBeDefined();
    expect(db.getCertificateByNumber('slft/2026/0130')).toBeDefined();
    expect(db.getCertificateByNumber('SLFT/2026/9999')).toBeUndefined();
  });
});
