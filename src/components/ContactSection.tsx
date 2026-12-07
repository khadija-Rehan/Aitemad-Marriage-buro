'use client';

import { useState } from 'react';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
} from 'lucide-react';

interface WhatsAppFormState {
  name: string;
  phone: string;
  rishtaFor: string;
  message: string;
}

const INITIAL_FORM: WhatsAppFormState = {
  name: '',
  phone: '',
  rishtaFor: 'Bride Rishta',
  message: '',
};

const PRIMARY_WA_NUMBER = '923224055073';

export default function ContactSection() {
  const [form, setForm] = useState<WhatsAppFormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentNotice, setSentNotice] = useState('');

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setSentNotice('');

    const cleanName = form.name.trim();
    const cleanPhone = form.phone.trim();
    const cleanMsg = form.message.trim();

    if (!cleanName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/^[+0-9\s\-().]{7,20}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid phone / WhatsApp number.');
      return;
    }

    const composed = [
      `Assalam-o-Alaikum Mr. Rehan (Aitemad Marriage Consultancy),`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Inquiry For: ${form.rishtaFor}`,
      cleanMsg ? `Details: ${cleanMsg}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${PRIMARY_WA_NUMBER}?text=${encodeURIComponent(
      composed
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSentNotice(
      'WhatsApp chat opened! You can also call directly on 0322 4055073 or 0300 4705957.'
    );
  };

  return (
    <section
      id="contact"
      className="contact section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">WhatsApp &amp; Phone Contact</p>
          <h2 id="contact-title">
            Connect Directly With <em>Mr. Rehan</em>
          </h2>
          <p>
            Message directly on WhatsApp or call us anytime for personal rishta
            guidance.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal-left">
            <div className="contact-info-box">
              <div className="ci-item">
                <div className="ci-icon">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div className="ci-text">
                  <h4>Proprietor &bull; Call / WhatsApp</h4>
                  <p className="ci-proprietor">Mr. Rehan</p>

                  <div className="ci-number-row">
                    <a href="tel:+923224055073" className="ci-num-link">
                      0322 4055073
                    </a>
                    <div className="ci-quick-actions">
                      <a
                        href="https://wa.me/923224055073"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-pill wa"
                        aria-label="WhatsApp 0322 4055073"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href="tel:+923224055073"
                        className="ci-pill call"
                        aria-label="Call 0322 4055073"
                      >
                        <PhoneCall size={13} aria-hidden="true" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>

                  <div className="ci-number-row">
                    <a href="tel:+923004705957" className="ci-num-link">
                      0300 4705957
                    </a>
                    <div className="ci-quick-actions">
                      <a
                        href="https://wa.me/923004705957"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-pill wa"
                        aria-label="WhatsApp 0300 4705957"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href="tel:+923004705957"
                        className="ci-pill call"
                        aria-label="Call 0300 4705957"
                      >
                        <PhoneCall size={13} aria-hidden="true" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ci-item">
                <div className="ci-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="ci-text">
                  <h4>Offices</h4>
                  <address>
                    Main Boulevard Nasheman-e-Iqbal,
                    <br />
                    Opposite Wapda Town, Lahore
                    <br />
                    <span style={{ display: 'inline-block', marginTop: 6 }}>
                      Branch: Railway Plaza, Garhi Shahu, Lahore
                    </span>
                  </address>
                </div>
              </div>

              <div className="ci-item">
                <div className="ci-icon">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div className="ci-text">
                  <h4>Timings</h4>
                  <p>Mon–Sat: 9:00 AM – 7:00 PM</p>
                  <p>Sunday: 11:00 AM – 4:00 PM</p>
                </div>
              </div>

              <div className="ci-item">
                <div className="ci-icon">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="ci-text">
                  <h4>Email</h4>
                  <a href="mailto:rehanmultiline@gmail.com">
                    rehanmultiline@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col reveal-right">
            <form
              id="contactForm"
              className="contact-form"
              onSubmit={handleWhatsAppSubmit}
              noValidate
              aria-label="Send WhatsApp inquiry to Aitemad Marriage Consultancy"
            >
              <h3 className="wa-form-title">Send Message on WhatsApp</h3>
              <p className="wa-form-sub">
                Apna naam aur detail likhein — seedha WhatsApp par Mr. Rehan ko
                message jayega ya neeche call button dabain.
              </p>

              {errorMsg && (
                <div className="form-alert error" role="alert">
                  {errorMsg}
                </div>
              )}
              {sentNotice && (
                <div className="form-alert success" role="status">
                  {sentNotice}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="waName">
                    Your Name <span className="req">*</span>
                  </label>
                  <input
                    id="waName"
                    type="text"
                    required
                    maxLength={60}
                    placeholder="e.g. Tariq Mahmood"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="waPhone">
                    Your Phone / WhatsApp <span className="req">*</span>
                  </label>
                  <input
                    id="waPhone"
                    type="tel"
                    required
                    maxLength={20}
                    placeholder="0322 4055073"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="waFor">Rishta Inquiry For</label>
                <select
                  id="waFor"
                  value={form.rishtaFor}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, rishtaFor: e.target.value }))
                  }
                >
                  <option value="Bride Rishta">Bride (Larki ka Rishta)</option>
                  <option value="Groom Rishta">Groom (Larke ka Rishta)</option>
                  <option value="Overseas Rishta">Overseas Proposal</option>
                  <option value="Office Visit / Appointment">
                    Office Visit (Nasheman-e-Iqbal / Railway Plaza, Lahore)
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="waMessage">Message / Requirements</label>
                <textarea
                  id="waMessage"
                  rows={4}
                  maxLength={600}
                  placeholder="Age, education, city aur kis tarah ka rishta chahye likh dein..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </div>

              <div className="wa-action-stack">
                <button type="submit" className="btn btn-whatsapp btn-full">
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Chat on WhatsApp (0322 4055073)</span>
                </button>

                <div className="wa-call-row">
                  <a href="tel:+923224055073" className="btn btn-outline-maroon">
                    <PhoneCall size={15} aria-hidden="true" />
                    <span>Call 0322 4055073</span>
                  </a>
                  <a href="tel:+923004705957" className="btn btn-outline-maroon">
                    <PhoneCall size={15} aria-hidden="true" />
                    <span>Call 0300 4705957</span>
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="map-container reveal-up">
          <iframe
            src="https://www.google.com/maps?q=Railway+Plaza,+Garhi+Shahu,+Lahore,+Pakistan&output=embed"
            width="100%"
            height={300}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Aitemad Marriage Consultancy Railway Plaza office location map"
            aria-label="Google Map showing our office at Railway Plaza, Garhi Shahu, Lahore"
          />
        </div>
      </div>
    </section>
  );
}
