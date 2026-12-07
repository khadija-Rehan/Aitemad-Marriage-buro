import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import ManagerDashboardClient from '@/components/ManagerDashboardClient';
import { getAuthenticatedManager } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Manager Dashboard | Aitemad Marriage Consultancy',
  description:
    'Private manager portal for Aitemad Marriage Consultancy (Mr. Rehan) to review incoming rishta applications.',
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const manager = await getAuthenticatedManager();

  return (
    <div className="dash-page">
      <header className="dash-topbar">
        <div className="container dash-topbar-inner">
          <Link
            href="/"
            className="logo"
            aria-label="Back to Aitemad Marriage Consultancy website"
          >
            <BrandLogo theme="light" subtitle="Manager Portal" />
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="dash-badge">
              <Lock size={13} aria-hidden="true" />
              <span>Manager Only</span>
            </span>
            <Link
              href="/"
              className="btn btn-outline-maroon"
              style={{ padding: '9px 16px', fontSize: '0.84rem' }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Website</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container dash-main">
        <div className="dash-header">
          <div>
            <h1>
              Manager <em>Applications Dashboard</em>
            </h1>
            <p>
              Private portal for Mr. Rehan to review submitted rishta bios,
              counts, and match preferences.
            </p>
          </div>
        </div>

        <ManagerDashboardClient
          initialAuthenticated={Boolean(manager)}
          initialUsername={manager?.sub ?? ''}
        />
      </main>
    </div>
  );
}
