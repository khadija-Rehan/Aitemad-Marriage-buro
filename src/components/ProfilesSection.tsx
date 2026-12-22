'use client';

import { useState } from 'react';
import {
  Briefcase,
  Cpu,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  PROFILE_CATEGORIES,
  RISHTA_PROFILES,
  type ProfileCategoryId,
  type RishtaProfile,
} from '@/data/profilesData';

const CATEGORY_ICONS: Record<ProfileCategoryId, React.ReactNode> = {
  engineer: <Cpu size={18} aria-hidden="true" />,
  doctor: <Stethoscope size={18} aria-hidden="true" />,
  business_finance: <Briefcase size={18} aria-hidden="true" />,
  graduates: <GraduationCap size={18} aria-hidden="true" />,
};

function getCasteBadge(profile: RishtaProfile): string {
  if (profile.caste) return profile.caste;
  const parts = profile.sectCaste.split('•').map((s) => s.trim());
  return parts.length > 1 ? parts[parts.length - 1] : profile.sectCaste;
}

function buildWhatsAppLink(profile: RishtaProfile): string {
  const msg = `Assalam-o-Alaikum Mr. Rehan (Aitemad Marriage Consultancy), mujhe Profile ${profile.code} (${profile.gender} - ${profile.categoryLabel}, Age ${profile.age}) ke baare mein maloomat aur family contact chahye.`;
  return `https://wa.me/923224055073?text=${encodeURIComponent(msg)}`;
}

export default function ProfilesSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | ProfileCategoryId
  >('all');
  const [selectedGender, setSelectedGender] = useState<
    'all' | 'Groom' | 'Bride'
  >('all');

  const visibleCategories = PROFILE_CATEGORIES.filter(
    (cat) => selectedCategory === 'all' || selectedCategory === cat.id
  );

  return (
    <section
      id="profiles"
      className="profiles-section section section-bg"
      aria-labelledby="profiles-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Verified Rishta Directory</p>
          <h2 id="profiles-title">
            Selected <em>Rishta Profiles</em> by Profession
          </h2>
          <p>
            Browse verified proposals organized separately by profession —
            Engineers, Doctors, Finance &amp; Business, and Graduates.
          </p>
        </div>

        <div className="profiles-privacy-banner">
          <ShieldCheck size={17} aria-hidden="true" />
          <span>
            <strong>Privacy Protected:</strong> Family contact numbers are kept
            strictly confidential. Select any <strong>Profile Code</strong> and
            contact <strong>Mr. Rehan</strong> on WhatsApp or Phone to request
            direct family details.
          </span>
        </div>

        <div
          className="profiles-controls"
          role="region"
          aria-label="Filter rishta profiles"
        >
          <div className="profiles-cat-pills">
            <button
              type="button"
              className={`profile-filter-pill${selectedCategory === 'all' ? ' active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Categories ({RISHTA_PROFILES.length})
            </button>
            {PROFILE_CATEGORIES.map((cat) => {
              const count = RISHTA_PROFILES.filter(
                (p) => p.category === cat.id
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`profile-filter-pill${selectedCategory === cat.id ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {CATEGORY_ICONS[cat.id]}
                  <span>
                    {cat.title} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="profiles-gender-pills">
            {(['all', 'Groom', 'Bride'] as const).map((g) => (
              <button
                key={g}
                type="button"
                className={`gender-pill${selectedGender === g ? ' active' : ''}`}
                onClick={() => setSelectedGender(g)}
              >
                {g === 'all' ? 'All' : `${g}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="profiles-groups-stack">
          {visibleCategories.map((cat) => {
            const items = RISHTA_PROFILES.filter(
              (p) =>
                p.category === cat.id &&
                (selectedGender === 'all' || p.gender === selectedGender)
            );
            if (items.length === 0) return null;

            return (
              <div key={cat.id} className="profile-category-block">
                <div className="profile-category-head">
                  <div className="profile-cat-title-wrap">
                    <span className="profile-cat-icon">
                      {CATEGORY_ICONS[cat.id]}
                    </span>
                    <div>
                      <h3>{cat.title}</h3>
                      <p>{cat.subtitle}</p>
                    </div>
                  </div>
                  <span className="profile-cat-count">
                    {items.length} {items.length === 1 ? 'Profile' : 'Profiles'}
                  </span>
                </div>

                <div className="profiles-grid">
                  {items.map((profile) => (
                    <article key={profile.code} className="profile-card">
                      <div className="profile-card-top">
                        <div className="profile-badges">
                          <span className="profile-code-badge">
                            {profile.code}
                          </span>
                          <span
                            className={`profile-gender-badge ${profile.gender.toLowerCase()}`}
                          >
                            {profile.gender}
                          </span>
                          <span className="profile-caste-badge">
                            Caste: {getCasteBadge(profile)}
                          </span>
                        </div>
                        <span className="profile-cat-tag">
                          {profile.categoryLabel}
                        </span>
                      </div>

                      <div className="profile-identity">
                        <h4>{profile.displayName}</h4>
                        <p className="profile-meta-line">
                          {profile.age} &bull; Height {profile.height} &bull;{' '}
                          {profile.maritalStatus}
                        </p>
                      </div>

                      <dl className="profile-details-list">
                        <div>
                          <dt>Education</dt>
                          <dd>{profile.education}</dd>
                        </div>
                        <div>
                          <dt>Profession</dt>
                          <dd>{profile.profession}</dd>
                        </div>
                        <div>
                          <dt>Sect &amp; Caste</dt>
                          <dd>{profile.sectCaste}</dd>
                        </div>
                        <div>
                          <dt>
                            <MapPin size={12} aria-hidden="true" /> Residence
                          </dt>
                          <dd>{profile.residence}</dd>
                        </div>
                        <div>
                          <dt>
                            <Users size={12} aria-hidden="true" /> Family
                          </dt>
                          <dd>{profile.familyDetails}</dd>
                        </div>
                        <div>
                          <dt>
                            <HeartHandshake size={12} aria-hidden="true" />{' '}
                            Requirements
                          </dt>
                          <dd>{profile.requirements}</dd>
                        </div>
                      </dl>

                      <div className="profile-card-actions">
                        <a
                          href={buildWhatsAppLink(profile)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp profile-wa-btn"
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>WhatsApp for Contact</span>
                        </a>
                        <a
                          href="tel:+923224055073"
                          className="btn btn-outline-maroon profile-call-btn"
                          aria-label={`Call Mr. Rehan about ${profile.code}`}
                        >
                          <PhoneCall size={14} aria-hidden="true" />
                          <span>Call</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
