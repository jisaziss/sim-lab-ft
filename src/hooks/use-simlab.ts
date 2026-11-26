import { useSyncExternalStore } from 'react';
import { db, USERS } from '@/lib/simlab-db';
import type { Role, LabApplication, UserProfile, NotificationItem } from '@/lib/simlab-types';

export function useSimLab() {
  const state = useSyncExternalStore(
    (onStoreChange) => db.subscribe(onStoreChange),
    () => db.getSnapshot(),
    () => db.getSnapshot()
  );

  return {
    ...state,
    setRole: (role: Role) => db.setActiveRole(role),
    getApplication: (id: string) => db.getApplicationById(id),
    getCertificate: (certNo: string) => db.getCertificateByNumber(certNo),
    createApplication: (data: Parameters<typeof db.createApplication>[0]) =>
      db.createApplication(data),
    verifyDocuments: (id: string, action: 'approve' | 'request_repair', notes?: string) =>
      db.verifyDocuments(id, action, notes),
    scheduleTest: (id: string, schedule: Parameters<typeof db.scheduleTest>[1]) =>
      db.scheduleTest(id, schedule),
    recordTestResults: (id: string, data: Parameters<typeof db.recordTestResults>[1]) =>
      db.recordTestResults(id, data),
    approveCertificate: (id: string, approverName?: string) =>
      db.approveAndIssueCertificate(id, approverName),
    returnResultsToTechnician: (id: string, notes: string) =>
      db.returnResultsToTechnician(id, notes),
    resetDatabase: () => db.resetDatabase(),
  };
}
