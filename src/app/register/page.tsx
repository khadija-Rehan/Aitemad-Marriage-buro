import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import RegisterFormClient from '@/components/RegisterFormClient';

export const metadata: Metadata = {
  title: 'Register Rishta Bio | Aitemad Marriage Consultancy',
  description:
    'Submit your candidate bio and desired matchmaker requirements privately to Aitemad Marriage Consultancy (Mr. Rehan).',
};

export default function RegisterPage() {
  return (
    <div className="dash-page">
      <header className="dash-topbar">
        <div className="container dash-topbar-inner">
          <Link
            href="/"
            className="logo"
            aria-label="Back to Aitemad Marriage Consultancy website"
          >
            <BrandLogo theme="light" subtitle="Marriage Consultancy" />
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="tel:+923224055073" className="dash-badge">
              <PhoneCall size={13} aria-hidden="true" />
              <span>0322 4055073</span>
            </a>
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
              Rishta <em>Bio Registration</em>
            </h1>
            <p>
              Boys &amp; girls of all ages welcome — Main Boulevard
              Nasheman-e-Iqbal (Opp. Wapda Town) &amp; Railway Plaza, Garhi
              Shahu, Lahore.
            </p>
          </div>
        </div>

        <RegisterFormClient />
      </main>
    </div>
  );
}
