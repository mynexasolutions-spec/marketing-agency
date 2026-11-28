'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useSite } from '@/components/common/SiteProvider';

const LEGAL_COPY: Record<
  'Term & Conditions' | 'Privacy Policy' | 'Terms of Use' | 'Refund Policy',
  string[]
> = {
  'Term & Conditions': [
    'By subscribing to Nexa briefings or requesting a growth audit, you agree to receive relevant strategy insights and project communications from Nexa Performance Marketing Agency.',
    'All campaign projections and historical benchmarks displayed on this site reflect past client outcomes and are scoped individually during discovery.',
  ],
  'Privacy Policy': [
    'Nexa collects only the contact details you voluntarily submit via our newsletter or growth audit forms to respond to your inquiry and share requested resources.',
    'We never sell your data to third parties. Contact hello@nexa.agency anytime to review or delete your submission data.',
  ],
  'Terms of Use': [
    'All case study metrics, creative frameworks, and editorial resources on Nexa are provided for informational and client evaluation purposes.',
    'Unauthorized automated scraping or redistribution of proprietary campaign materials is prohibited.',
  ],
  'Refund Policy': [
    'Retainer and performance marketing engagements follow the milestone terms agreed in your signed statement of work.',
    'For billing questions or adjustments, reach our client operations team at hello@nexa.agency or +212-555-7398.',
  ],
};

export function SiteModals() {
  const { activeModal, setActiveModal } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('$10k - $25k / mo');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeModal]);

  if (!activeModal) return null;

  const closeModal = () => {
    setActiveModal(null);
    setFeedback(null);
  };

  const handleAuditSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          budget,
          message,
          source: activeModal.type === 'audit' ? activeModal.source : 'growth-audit',
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setFeedback({ ok: res.ok && data.ok, text: data.message });
      if (res.ok && data.ok) {
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setFeedback({ ok: false, text: 'Network error while submitting. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="orisa-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="orisa-modal-panel">
        <button
          type="button"
          className="orisa-modal-close"
          aria-label="Close modal"
          onClick={closeModal}
        >
          <i className="fa-light fa-xmark" />
        </button>

        {activeModal.type === 'audit' && (
          <div>
            <span className="category-tag mb-3">
              <span className="dot" /> Free Growth Audit
            </span>
            <h3 className="h4 fw-700 mb-2">Turn marketing into a growth engine</h3>
            <p className="fz-font-md mb-4">
              Share your goals and our performance team will prepare a tailored channel, creative, and conversion audit.
            </p>
            <form onSubmit={handleAuditSubmit} className="d-flex flex-column gap-3">
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="audit-name" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                    Full Name
                  </label>
                  <input
                    id="audit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Hannah Lee"
                    className="form-control py-2 px-3 rounded-3"
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="audit-email" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                    Work Email
                  </label>
                  <input
                    id="audit-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="form-control py-2 px-3 rounded-3"
                  />
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="audit-company" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                    Brand / Website
                  </label>
                  <input
                    id="audit-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="nexa.agency"
                    className="form-control py-2 px-3 rounded-3"
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="audit-budget" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                    Monthly Growth Budget
                  </label>
                  <select
                    id="audit-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="form-select py-2 px-3 rounded-3"
                  >
                    <option value="$5k - $10k / mo">$5k - $10k / mo</option>
                    <option value="$10k - $25k / mo">$10k - $25k / mo</option>
                    <option value="$25k - $75k / mo">$25k - $75k / mo</option>
                    <option value="$75k+ / mo">$75k+ / mo</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="audit-message" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                  Primary Growth Goal
                </label>
                <textarea
                  id="audit-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your current acquisition channels, ROAS targets, or funnel bottlenecks..."
                  className="form-control py-2 px-3 rounded-3"
                />
              </div>

              {feedback && (
                <div
                  className={`p-3 rounded-3 fz-font-md ${
                    feedback.ok ? 'bg-neutral-50 border border-success text-success' : 'bg-neutral-50 border border-danger text-danger'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="d-flex align-items-center justify-content-between pt-2">
                <span className="fz-font-label opacity-75">Or email hello@nexa.agency</span>
                <button type="submit" disabled={submitting} className="at-btn border-0">
                  <span>
                    <span className="text-1">{submitting ? 'Submitting...' : 'Request Growth Audit'}</span>
                    <span className="text-2">{submitting ? 'Submitting...' : 'Request Growth Audit'}</span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {activeModal.type === 'case-study' && (
          <div>
            <span className="category-tag mb-3">{activeModal.item.category}</span>
            <h3 className="h4 fw-700 mb-1">{activeModal.item.title}</h3>
            <p className="theme-primary fw-700 fz-font-xl mb-3">{activeModal.item.metric}</p>
            <div className="rounded-4 overflow-hidden mb-4" style={{ maxHeight: '260px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeModal.item.image}
                alt={activeModal.item.title}
                className="w-100 img-cover"
                style={{ maxHeight: '260px', objectFit: 'cover' }}
              />
            </div>
            <p className="fz-font-lg mb-4">{activeModal.item.description}</p>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <p className="fz-font-label text-uppercase fw-700 mb-2">Verified Outcomes</p>
                <ul className="ps-3 mb-0">
                  {activeModal.item.outcomes.map((o) => (
                    <li key={o} className="mb-1">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-md-6">
                <p className="fz-font-label text-uppercase fw-700 mb-2">Channels Activated</p>
                <div className="d-flex flex-wrap gap-2">
                  {activeModal.item.channels.map((ch) => (
                    <span key={ch} className="category-tag">
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="at-btn border-0"
              onClick={() => setActiveModal({ type: 'audit', source: `Case Study: ${activeModal.item.title}` })}
            >
              <span>
                <span className="text-1">Request Similar Results</span>
                <span className="text-2">Request Similar Results</span>
              </span>
            </button>
          </div>
        )}

        {activeModal.type === 'article' && (
          <div>
            <span className="category-tag mb-3">{activeModal.item.category}</span>
            <h3 className="h4 fw-700 mb-2">{activeModal.item.title}</h3>
            <p className="fz-font-md opacity-75 mb-4">
              By {activeModal.item.author} — {activeModal.item.date}
            </p>
            <div className="rounded-4 overflow-hidden mb-4" style={{ maxHeight: '260px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeModal.item.image}
                alt={activeModal.item.title}
                className="w-100 img-cover"
                style={{ maxHeight: '260px', objectFit: 'cover' }}
              />
            </div>
            <p className="fz-font-lg mb-3">{activeModal.item.excerpt}</p>
            <p className="fz-font-label text-uppercase fw-700 mb-2">Key Takeaways</p>
            <ul className="ps-3 mb-4">
              {activeModal.item.keyTakeaways.map((point) => (
                <li key={point} className="mb-2">
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="at-btn border-0"
              onClick={() => setActiveModal({ type: 'audit', source: `Article: ${activeModal.item.title}` })}
            >
              <span>
                <span className="text-1">Discuss This Strategy</span>
                <span className="text-2">Discuss This Strategy</span>
              </span>
            </button>
          </div>
        )}

        {activeModal.type === 'team' && (
          <div className="row g-4 align-items-center">
            <div className="col-md-5">
              <div className="rounded-4 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={activeModal.item.image} alt={activeModal.item.name} className="w-100 img-cover" />
              </div>
            </div>
            <div className="col-md-7">
              <span className="category-tag mb-2">{activeModal.item.role}</span>
              <h3 className="h4 fw-700 mb-3">{activeModal.item.name}</h3>
              <p className="fz-font-lg mb-3">{activeModal.item.bio}</p>
              <p className="fz-font-label text-uppercase fw-700 mb-2">Core Specialties</p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {activeModal.item.specialties.map((spec) => (
                  <span key={spec} className="category-tag">
                    {spec}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="at-btn border-0"
                onClick={() => setActiveModal({ type: 'audit', source: `Team: ${activeModal.item.name}` })}
              >
                <span>
                  <span className="text-1">Work With Our Team</span>
                  <span className="text-2">Work With Our Team</span>
                </span>
              </button>
            </div>
          </div>
        )}

        {activeModal.type === 'legal' && (
          <div>
            <span className="category-tag mb-3">Nexa Legal</span>
            <h3 className="h4 fw-700 mb-3">{activeModal.title}</h3>
            {LEGAL_COPY[activeModal.title].map((para) => (
              <p key={para} className="fz-font-lg mb-3">
                {para}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
