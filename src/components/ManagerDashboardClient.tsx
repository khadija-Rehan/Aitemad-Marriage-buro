'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Lock,
  LogOut,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

type ApplicationStatus = 'new' | 'reviewed' | 'matched' | 'archived';

interface SummaryData {
  total: number;
  newCount: number;
  reviewedCount: number;
  matchedCount: number;
  archivedCount: number;
}

interface ManagerApplication {
  refCode: string;
  status: ApplicationStatus;
  lookingFor: 'bride' | 'groom';
  fullName: string;
  age: number;
  height: string;
  maritalStatus: string;
  education: string;
  occupation: string;
  city: string;
  sectCaste: string;
  familyDetails: string;
  guardianRelation: string;
  maskedPhone: string;
  telUri: string;
  waUri: string;
  aboutSelf: string;
  prefAgeRange: string;
  prefHeight: string;
  prefMaritalStatus: string;
  prefEducation: string;
  prefProfession: string;
  prefCity: string;
  prefCasteSect: string;
  prefNotes: string;
  submittedAt: string;
}

const MARITAL_LABELS: Record<string, string> = {
  never_married: 'Never Married',
  divorced: 'Divorced',
  widowed: 'Widowed',
  any: 'Any',
  divorced_widowed: 'Divorced / Widowed Acceptable',
};

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'New',
  reviewed: 'Under Review',
  matched: 'Matched',
  archived: 'Archived',
};

interface ManagerDashboardClientProps {
  initialAuthenticated: boolean;
  initialUsername: string;
}

export default function ManagerDashboardClient({
  initialAuthenticated,
  initialUsername,
}: ManagerDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [managerName, setManagerName] = useState(initialUsername);
  const [csrfToken, setCsrfToken] = useState('');

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Applications state
  const [summary, setSummary] = useState<SummaryData>({
    total: 0,
    newCount: 0,
    reviewedCount: 0,
    matchedCount: 0,
    archivedCount: 0,
  });
  const [applications, setApplications] = useState<ManagerApplication[]>([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [appsError, setAppsError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGender, setFilterGender] = useState<'all' | 'bride' | 'groom'>(
    'all'
  );
  const [filterStatus, setFilterStatus] = useState<'all' | ApplicationStatus>(
    'all'
  );

  const ensureCsrfToken = useCallback(async (): Promise<string> => {
    if (csrfToken) return csrfToken;
    const res = await fetch('/api/auth/csrf', { cache: 'no-store' });
    const data = (await res.json()) as { csrfToken?: string };
    const token = data.csrfToken || '';
    setCsrfToken(token);
    return token;
  }, [csrfToken]);

  const loadApplications = useCallback(async () => {
    setLoadingApps(true);
    setAppsError('');
    try {
      const res = await fetch('/api/registrations', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        setApplications([]);
        return;
      }
      const data = (await res.json()) as {
        summary?: SummaryData;
        applications?: ManagerApplication[];
        error?: string;
      };
      if (!res.ok) {
        setAppsError(data.error || 'Could not load applications.');
        return;
      }
      if (data.summary) setSummary(data.summary);
      if (data.applications) setApplications(data.applications);
    } catch {
      setAppsError('Network error while loading applications.');
    } finally {
      setLoadingApps(false);
    }
  }, []);

  useEffect(() => {
    ensureCsrfToken();
  }, [ensureCsrfToken]);

  useEffect(() => {
    if (authenticated) {
      loadApplications();
    }
  }, [authenticated, loadApplications]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);

    try {
      const token = await ensureCsrfToken();
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        username?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Invalid username or password.');
        return;
      }

      setPassword('');
      setManagerName(data.username || username);
      setAuthenticated(true);
    } catch {
      setLoginError('Unable to sign in right now. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      const token = await ensureCsrfToken();
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'X-CSRF-Token': token },
      });
    } finally {
      setApplications([]);
      setAuthenticated(false);
      window.location.href = '/dashboard';
    }
  };

  const handleStatusChange = async (
    refCode: string,
    newStatus: ApplicationStatus
  ) => {
    try {
      const token = await ensureCsrfToken();
      const res = await fetch('/api/registrations', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify({ refCode, status: newStatus }),
      });
      if (res.ok) {
        await loadApplications();
      }
    } catch {
      setAppsError('Could not update status right now.');
    }
  };

  const filteredApps = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return applications.filter((item) => {
      if (filterGender !== 'all' && item.lookingFor !== filterGender) {
        return false;
      }
      if (filterStatus !== 'all' && item.status !== filterStatus) {
        return false;
      }
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.education.toLowerCase().includes(q) ||
        item.refCode.toLowerCase().includes(q)
      );
    });
  }, [applications, filterGender, filterStatus, searchTerm]);

  if (!authenticated) {
    return (
      <section className="mgr-login-wrap" aria-labelledby="mgr-login-title">
        <div className="dash-panel mgr-login-card">
          <div className="mgr-lock-badge">
            <Lock size={22} aria-hidden="true" />
          </div>
          <h2 id="mgr-login-title">Manager Sign In</h2>
          <p className="dash-panel-sub">
            Sirf Aitemad Marriage Consultancy ke manager (Mr. Rehan) hi submitted
            applications aur bio data dekh sakte hain.
          </p>

          {loginError && (
            <div className="form-alert error" role="alert">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} noValidate>
            <div className="form-group">
              <label htmlFor="mgrUser">Manager Username</label>
              <input
                id="mgrUser"
                type="text"
                required
                autoComplete="username"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="mgrPass">Password</label>
              <input
                id="mgrPass"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-maroon btn-full"
              disabled={loggingIn}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{loggingIn ? 'Signing In…' : 'Sign In to Dashboard'}</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="dash-workspace">
      {/* Manager Bar */}
      <div className="mgr-toolbar-strip">
        <div className="mgr-welcome">
          <ShieldCheck size={17} aria-hidden="true" />
          <span>
            Signed in as <strong>{managerName || 'Manager'}</strong>
          </span>
        </div>
        <div className="mgr-toolbar-actions">
          <button
            type="button"
            className="btn btn-outline-maroon"
            style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            onClick={loadApplications}
            disabled={loadingApps}
          >
            <RefreshCw size={14} aria-hidden="true" />
            <span>{loadingApps ? 'Refreshing…' : 'Refresh'}</span>
          </button>
          <button
            type="button"
            className="btn btn-maroon"
            style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            onClick={handleLogout}
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Real Application Counts */}
      <section className="dash-kpi-grid" aria-label="Application counts">
        <div className="dash-kpi">
          <div className="dash-kpi-top">
            <span>Total Applications</span>
            <Users size={18} aria-hidden="true" />
          </div>
          <div className="dash-kpi-val">{summary.total}</div>
          <div className="dash-kpi-label">All received rishta forms</div>
        </div>

        <div className="dash-kpi">
          <div className="dash-kpi-top">
            <span>New</span>
            <ClipboardList size={18} aria-hidden="true" />
          </div>
          <div className="dash-kpi-val">{summary.newCount}</div>
          <div className="dash-kpi-label">Awaiting initial review</div>
        </div>

        <div className="dash-kpi">
          <div className="dash-kpi-top">
            <span>Under Review</span>
            <Clock size={18} aria-hidden="true" />
          </div>
          <div className="dash-kpi-val">{summary.reviewedCount}</div>
          <div className="dash-kpi-label">Shortlisting matches</div>
        </div>

        <div className="dash-kpi">
          <div className="dash-kpi-top">
            <span>Matched</span>
            <CheckCircle2 size={18} aria-hidden="true" />
          </div>
          <div className="dash-kpi-val">{summary.matchedCount}</div>
          <div className="dash-kpi-label">Connected with families</div>
        </div>
      </section>

      <section className="dash-panel" aria-labelledby="entries-heading">
        <div className="entries-toolbar">
          <div>
            <h2 id="entries-heading">
              Incoming Applications ({filteredApps.length})
            </h2>
            <p className="dash-panel-sub">
              Review candidate bios, matchmaker preferences, update status, or
              contact families directly via WhatsApp or Call.
            </p>
          </div>

          <div className="entries-filters">
            <div className="entries-search-wrap">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search name, city, ref..."
                aria-label="Search applications"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              aria-label="Filter by bride or groom"
              value={filterGender}
              onChange={(e) =>
                setFilterGender(e.target.value as 'all' | 'bride' | 'groom')
              }
            >
              <option value="all">Bride &amp; Groom</option>
              <option value="bride">Bride Only</option>
              <option value="groom">Groom Only</option>
            </select>

            <select
              aria-label="Filter by status"
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(e.target.value as 'all' | ApplicationStatus)
              }
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Under Review</option>
              <option value="matched">Matched</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {appsError && (
          <div className="form-alert error" role="alert">
            {appsError}
          </div>
        )}

        {filteredApps.length === 0 ? (
          <div className="entries-empty">
            <p>
              {applications.length === 0
                ? 'Abhi tak koi rishta application submit nahi hui. Jab users /register par form bharain ge toh yahan count aur details aa jayengi.'
                : 'Selected filter ke mutabiq koi application nahi mili.'}
            </p>
          </div>
        ) : (
          <div className="entries-list">
            {filteredApps.map((item) => (
              <article key={item.refCode} className="entry-card">
                <div className="entry-card-top">
                  <div>
                    <div className="entry-badges">
                      <span className="dash-pill">
                        {item.lookingFor === 'bride' ? 'Bride' : 'Groom'} &bull;{' '}
                        {item.refCode}
                      </span>
                      <span className={`status-pill status-${item.status}`}>
                        {STATUS_LABELS[item.status]}
                      </span>
                    </div>
                    <h3>
                      {item.fullName}, {item.age} yrs
                    </h3>
                  </div>

                  <div className="entry-card-controls">
                    <span className="entry-date">{item.submittedAt}</span>
                    <select
                      aria-label={`Status for ${item.fullName}`}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(
                          item.refCode,
                          e.target.value as ApplicationStatus
                        )
                      }
                      className="status-select"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Under Review</option>
                      <option value="matched">Matched</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="entry-columns">
                  <div className="entry-box">
                    <h4>Personal &amp; Family Bio</h4>
                    <p>
                      <strong>Height / Status:</strong> {item.height || '—'}{' '}
                      &bull;{' '}
                      {MARITAL_LABELS[item.maritalStatus] || item.maritalStatus}
                    </p>
                    <p>
                      <strong>Education:</strong> {item.education || '—'}
                    </p>
                    <p>
                      <strong>Occupation:</strong> {item.occupation || '—'}
                    </p>
                    <p>
                      <strong>City:</strong> {item.city || '—'}
                      {item.sectCaste ? ` (${item.sectCaste})` : ''}
                    </p>
                    <p>
                      <strong>Family:</strong> {item.familyDetails || '—'}
                    </p>
                    <p>
                      <strong>About:</strong> {item.aboutSelf || '—'}
                    </p>
                    <p>
                      <strong>Contact ({item.guardianRelation}):</strong>{' '}
                      {item.maskedPhone}
                    </p>
                  </div>

                  <div className="entry-box">
                    <h4>Desired Match Preferences</h4>
                    <p>
                      <strong>Age Range:</strong> {item.prefAgeRange || 'Any'}
                    </p>
                    {item.prefHeight && (
                      <p>
                        <strong>Height:</strong> {item.prefHeight}
                      </p>
                    )}
                    <p>
                      <strong>Marital Status:</strong>{' '}
                      {MARITAL_LABELS[item.prefMaritalStatus] ||
                        item.prefMaritalStatus}
                    </p>
                    <p>
                      <strong>Education:</strong> {item.prefEducation || 'Any'}
                    </p>
                    <p>
                      <strong>Profession:</strong>{' '}
                      {item.prefProfession || 'Any'}
                    </p>
                    <p>
                      <strong>Preferred City:</strong> {item.prefCity || 'Any'}
                    </p>
                    {item.prefCasteSect && (
                      <p>
                        <strong>Caste / Sect:</strong> {item.prefCasteSect}
                      </p>
                    )}
                    {item.prefNotes && (
                      <p>
                        <strong>Notes:</strong> {item.prefNotes}
                      </p>
                    )}
                  </div>
                </div>

                {(item.waUri || item.telUri) && (
                  <div className="entry-contact-actions">
                    {item.waUri && (
                      <a
                        href={item.waUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-pill wa"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        <span>WhatsApp Family</span>
                      </a>
                    )}
                    {item.telUri && (
                      <a href={item.telUri} className="ci-pill call">
                        <PhoneCall size={13} aria-hidden="true" />
                        <span>Call Family</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
