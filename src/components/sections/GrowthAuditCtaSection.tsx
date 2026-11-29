'use client';

import Link from 'next/link';
import { EXPANDED_SERVICE_TRACKS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function GrowthAuditCtaSection() {
  const { setActiveModal, navigateTo } = useSite();

  return (
    <section
      id="growth-audit"
      className="home-3-section-8 bg-cover pt-80 pb-80 bg-neutral-900 lg:px-10"
      data-background="/assets/imgs/pages/Luminous_Wave_Landscape.png"
      style={{ backgroundImage: 'url(/assets/imgs/pages/Luminous_Wave_Landscape.png)' }}
    >
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 me-auto">
            <h2 className="reveal-text mb-0 pe-lg-5 text-white">
              Ready to grow your brand with smarter marketing?
            </h2>
            <p className="text-white fz-xl py-3 mb-2">
              Let’s build a strategy that attracts customers, automates operations, and turns digital growth into measurable revenue.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
              {EXPANDED_SERVICE_TRACKS.map((track) => (
                <Link
                  key={track.id}
                  href={`/services#${track.id}`}
                  className="orisa-city-chip text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/services#${track.id}`);
                  }}
                >
                  {track.badge}
                </Link>
              ))}
            </div>
            <div
              className="at-btn-group at-btn-group-transparent at_fade_anim"
              data-delay=".2"
              data-fade-from="bottom"
              data-ease="bounce"
            >
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label="Request a free growth audit"
                onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
              >
                <BtnCircleArrowIcon />
              </button>
              <button
                type="button"
                className="at-btn z-index-1 border-0"
                onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
              >
                Get Your Free Growth Audit
              </button>
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label="Request a free growth audit"
                onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
              >
                <BtnCircleArrowIcon />
              </button>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="p-relative rounded-4 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="img-cover" src="/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png" alt="Growth audit strategy session" />
              <div className="p-absolute bottom-0 start-0 m-4 m-lg-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/imgs/template/logo/favicon-md.webp" alt="Nexa emblem" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
