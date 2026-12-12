import type { Metadata } from 'next';
import { isAdminAuthenticated, isAdminConfigured } from '@/lib/admin/auth';
import { getStorageStatus, readProjectsForAdmin } from '@/lib/admin/storage';
import AdminLoginGate from '@/components/admin/AdminLoginGate';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Project Studio',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;

  if (!configured || !authenticated) {
    return <AdminLoginGate isConfigured={configured} />;
  }

  const storage = getStorageStatus();
  const { projects, warning } = await readProjectsForAdmin();

  return (
    <AdminDashboard
      initialProjects={projects}
      storage={storage}
      initialWarning={warning}
    />
  );
}
