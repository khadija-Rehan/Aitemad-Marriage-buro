'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';

interface FormValues {
  lookingFor: 'bride' | 'groom';
  fullName: string;
  age: string;
  height: string;
  maritalStatus: 'never_married' | 'divorced' | 'widowed';
  education: string;
  occupation: string;
  city: string;
  sectCaste: string;
  familyDetails: string;
  guardianRelation: 'self' | 'mother' | 'father' | 'brother' | 'sister' | 'other';
  phone: string;
  aboutSelf: string;
  prefAgeRange: string;
  prefHeight: string;
  prefMaritalStatus: 'never_married' | 'any' | 'divorced_widowed';
  prefEducation: string;
  prefProfession: string;
  prefCity: string;
  prefCasteSect: string;
  prefNotes: string;
}

const INITIAL_VALUES: FormValues = {
  lookingFor: 'bride',
  fullName: '',
  age: '',
  height: '',
  maritalStatus: 'never_married',
  education: '',
  occupation: '',
  city: '',
  sectCaste: '',
  familyDetails: '',
  guardianRelation: 'father',
  phone: '',
  aboutSelf: '',
  prefAgeRange: '',
  prefHeight: '',
  prefMaritalStatus: 'never_married',
  prefEducation: '',
  prefProfession: '',
  prefCity: '',
  prefCasteSect: '',
  prefNotes: '',
};

export default function RegisterFormClient() {
  const [form, setForm] = useState<FormValues>(INITIAL_VALUES);
  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [receipt, setReceipt] = useState<{
    refCode: string;
    message: string;
    name: string;
  } | null>(null);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        refCode?: string;
      };

      if (!res.ok || !data.refCode) {
        setErrorText(
          data.error ||
            'Please check required fields (Name, Age 18+, Phone) and try again.'
        );
      } else {
        const submittedName = form.fullName.trim();
        setReceipt({
          refCode: data.refCode,
          message:
            data.message ||
            'Registration received! Mr. Rehan will review your profile shortly.',
          name: submittedName,
        });
        setForm(INITIAL_VALUES);
      }
    } catch {
      setErrorText('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const waFollowUp = `https://wa.me/923224055073?text=${encodeURIComponent(
      `Assalam-o-Alaikum Mr. Rehan, maine Aitemad Marriage Bureau par rishta registration submit ki hai.\nReference Code: ${receipt.refCode}\nName: ${receipt.name}`
    )}`;

    return (
      <section className="dash-panel receipt-panel" aria-live="polite">
        <div className="receipt-icon">
          <CheckCircle2 size={34} aria-hidden="true" />
        </div>
        <h2>Application Submitted Successfully</h2>
        <p className="receipt-ref">
          Reference Code: <strong>{receipt.refCode}</strong>
        </p>
        <p className="dash-panel-sub" style={{ maxWidth: 520, margin: '0 auto 24px' }}>
          {receipt.message} Aap ka data sirf Aitemad Marriage Bureau ke manager
          (Mr. Rehan) ke paas mehfooz hai aur kisi aur ko nazar nahi aata.
        </p>

        <div className="receipt-actions">
          <a
            href={waFollowUp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>Send Ref on WhatsApp</span>
          </a>
          <a href="tel:+923224055073" className="btn btn-outline-maroon">
            <PhoneCall size={16} aria-hidden="true" />
            <span>Call 0322 4055073</span>
          </a>
          <button
            type="button"
            className="btn btn-maroon"
            onClick={() => setReceipt(null)}
          >
            Submit Another Bio
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="dash-panel" aria-labelledby="reg-form-heading">
      <div className="dash-form-head">
        <h2 id="reg-form-heading">
          Candidate Bio &amp; Matchmaker Preference Form
        </h2>
        <p className="dash-panel-sub">
          Apna mukammal bio aur kis tarah ka rishta chahye woh darj karein — boys
          &amp; girls of all ages welcome (no age limit). Aap ki maloomat 100%
          confidential rehti hai aur sirf manager (Mr. Rehan) dekh sakte hain.
        </p>
      </div>

      {errorText && (
        <div className="form-alert error" role="alert" aria-live="polite">
          {errorText}
        </div>
      )}

      <form onSubmit={handleSubmit} className="reg-form" noValidate>
        <fieldset className="reg-fieldset">
          <legend className="reg-legend">
            1. Candidate&apos;s Own Bio (Apna Bio Data)
          </legend>

          <div className="reg-grid-3">
            <div className="form-group">
              <label htmlFor="lookingFor">
                Registering For <span className="req">*</span>
              </label>
              <select
                id="lookingFor"
                value={form.lookingFor}
                onChange={(e) =>
                  updateField('lookingFor', e.target.value as 'bride' | 'groom')
                }
              >
                <option value="bride">Bride (Larki / Beti)</option>
                <option value="groom">Groom (Larka / Beta)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="fullName">
                Full Name <span className="req">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                required
                maxLength={80}
                placeholder="e.g. Ayesha Khan / Hamza Ali"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="age">
                Age (All ages welcome — no limit) <span className="req">*</span>
              </label>
              <input
                id="age"
                type="number"
                min={18}
                required
                placeholder="e.g. 25, 38, 52 (any age)"
                value={form.age}
                onChange={(e) => updateField('age', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="height">Height</label>
              <input
                id="height"
                type="text"
                maxLength={30}
                placeholder={`e.g. 5'5" or 5 feet`}
                value={form.height}
                onChange={(e) => updateField('height', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="maritalStatus">Marital Status</label>
              <select
                id="maritalStatus"
                value={form.maritalStatus}
                onChange={(e) =>
                  updateField(
                    'maritalStatus',
                    e.target.value as FormValues['maritalStatus']
                  )
                }
              >
                <option value="never_married">Never Married</option>
                <option value="divorced">Divorced</option>
                <option value="widowed">Widowed</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="sectCaste">Caste / Sect / Background</label>
              <input
                id="sectCaste"
                type="text"
                maxLength={80}
                placeholder="e.g. Sunni / Arain / Syed"
                value={form.sectCaste}
                onChange={(e) => updateField('sectCaste', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="education">Education</label>
              <input
                id="education"
                type="text"
                maxLength={100}
                placeholder="e.g. BS Computer Science / MBBS"
                value={form.education}
                onChange={(e) => updateField('education', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="occupation">Occupation &amp; Income</label>
              <input
                id="occupation"
                type="text"
                maxLength={100}
                placeholder="e.g. Software Engineer / Business"
                value={form.occupation}
                onChange={(e) => updateField('occupation', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">Current City &amp; Area</label>
              <input
                id="city"
                type="text"
                maxLength={80}
                placeholder="e.g. Lahore (Wapda Town / Garhi Shahu)"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
              />
            </div>
          </div>

          <div className="reg-grid-2">
            <div className="form-group">
              <label htmlFor="guardianRelation">Submitted By</label>
              <select
                id="guardianRelation"
                value={form.guardianRelation}
                onChange={(e) =>
                  updateField(
                    'guardianRelation',
                    e.target.value as FormValues['guardianRelation']
                  )
                }
              >
                <option value="father">Father (Walid)</option>
                <option value="mother">Mother (Walida)</option>
                <option value="brother">Brother (Bhai)</option>
                <option value="sister">Sister (Behan)</option>
                <option value="self">Self</option>
                <option value="other">Other Guardian</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Contact / WhatsApp Number <span className="req">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                required
                maxLength={20}
                placeholder="e.g. 0322 4055073"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
            </div>
          </div>

          <div className="reg-grid-2">
            <div className="form-group">
              <label htmlFor="familyDetails">Family Details</label>
              <textarea
                id="familyDetails"
                rows={3}
                maxLength={500}
                placeholder="Parents' profession, siblings, own house / city residence..."
                value={form.familyDetails}
                onChange={(e) => updateField('familyDetails', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="aboutSelf">About Candidate</label>
              <textarea
                id="aboutSelf"
                rows={3}
                maxLength={600}
                placeholder="Personality, religious & family values, lifestyle..."
                value={form.aboutSelf}
                onChange={(e) => updateField('aboutSelf', e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="reg-fieldset">
          <legend className="reg-legend">
            2. Desired Match &amp; Matchmaker Requirements (Kis Tarah Ka Rishta
            Chahye)
          </legend>

          <div className="reg-grid-3">
            <div className="form-group">
              <label htmlFor="prefAgeRange">Preferred Age Range</label>
              <input
                id="prefAgeRange"
                type="text"
                maxLength={40}
                placeholder="e.g. 24-29, 35-45, or Any Age"
                value={form.prefAgeRange}
                onChange={(e) => updateField('prefAgeRange', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="prefHeight">Preferred Height</label>
              <input
                id="prefHeight"
                type="text"
                maxLength={30}
                placeholder={`e.g. 5'8"+ or Any`}
                value={form.prefHeight}
                onChange={(e) => updateField('prefHeight', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="prefMaritalStatus">
                Preferred Marital Status
              </label>
              <select
                id="prefMaritalStatus"
                value={form.prefMaritalStatus}
                onChange={(e) =>
                  updateField(
                    'prefMaritalStatus',
                    e.target.value as FormValues['prefMaritalStatus']
                  )
                }
              >
                <option value="never_married">Never Married</option>
                <option value="any">Any</option>
                <option value="divorced_widowed">
                  Divorced / Widowed Acceptable
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="prefEducation">Preferred Education</label>
              <input
                id="prefEducation"
                type="text"
                maxLength={100}
                placeholder="e.g. Graduate / Masters / Doctor"
                value={form.prefEducation}
                onChange={(e) => updateField('prefEducation', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="prefProfession">
                Preferred Profession / Settlement
              </label>
              <input
                id="prefProfession"
                type="text"
                maxLength={100}
                placeholder="e.g. Well-settled / Business / Overseas"
                value={form.prefProfession}
                onChange={(e) => updateField('prefProfession', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="prefCity">Preferred City / Country</label>
              <input
                id="prefCity"
                type="text"
                maxLength={100}
                placeholder="e.g. Lahore / Islamabad / UK / Any"
                value={form.prefCity}
                onChange={(e) => updateField('prefCity', e.target.value)}
              />
            </div>
          </div>

          <div className="reg-grid-2">
            <div className="form-group">
              <label htmlFor="prefCasteSect">Caste / Sect Preference</label>
              <input
                id="prefCasteSect"
                type="text"
                maxLength={80}
                placeholder="e.g. Same sect / No caste bar"
                value={form.prefCasteSect}
                onChange={(e) => updateField('prefCasteSect', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="prefNotes">
                Special Requirements for Matchmaker
              </label>
              <textarea
                id="prefNotes"
                rows={2}
                maxLength={600}
                placeholder="Any specific expectations about family environment, separate/joint setup, etc..."
                value={form.prefNotes}
                onChange={(e) => updateField('prefNotes', e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <div className="reg-actions">
          <button
            type="submit"
            className="btn btn-maroon"
            disabled={submitting}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>
              {submitting ? 'Submitting Bio…' : 'Submit Rishta Registration'}
            </span>
          </button>
        </div>
      </form>

      <div className="dash-note">
        <ShieldCheck
          size={15}
          style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: 6 }}
          aria-hidden="true"
        />
        <strong>100% Confidential:</strong> Your application is visible only to
        the Aitemad Marriage Bureau manager (Mr. Rehan) in the private dashboard
        — no other visitor can view your details.
      </div>
    </section>
  );
}
