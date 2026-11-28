'use client';

import { useSite } from '@/components/common/SiteProvider';
import { BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function GrowthAuditCtaSection() {
  const { setActiveModal } = useSite();

  return (
    <div
      id="growth-audit"
      className="home-3-section-8 bg-cover pt-120 pb-120 bg-neutral-900"
      data-background="/assets/imgs/pages/Luminous_Wave_Landscape.png"
      style={{ backgroundImage: 'url(/assets/imgs/pages/Luminous_Wave_Landscape.png)' }}
    >
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 me-auto">
            <h2 className="reveal-text mb-0 pe-lg-5 text-white">
               Ready to grow your brand with smarter marketing?
            </h2>
            <p className="text-white fz-xl py-4">
              Let’s build a strategy that attracts customers and <br /> turns your marketing into measurable growth.
            </p>
            <div
              className="at-btn-group at-btn-group-transparent at_fade_anim"
              data-delay=".4"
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
              <div className="p-absolute bottom-0 start-0 m-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/imgs/template/logo/favicon-md.webp" alt="Nexa emblem" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
