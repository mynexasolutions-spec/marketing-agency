'use client';

import { CASE_STUDIES, HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function CaseStudiesSection() {
  const { setActiveModal } = useSite();

  return (
    <div id="case-studies" className="sec-6-home-3 portfolio-area bg-neutral-50 pt-80">
      <div className="container">
        <div className="row g-4 align-items-end mb-40">
          <div className="col-lg-8">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">OUR WORK</span>
                <span className="text-2">OUR WORK</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h4 className="reveal-text mb-0">Real Campaigns. Proven Results.</h4>
          </div>
          <div className="col-xxl-3 col-lg-4 ms-auto d-flex justify-content-lg-end">
            <div className="at-btn-group at_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label="Explore all case studies"
                onClick={() => setActiveModal({ type: 'case-study', item: CASE_STUDIES[0] })}
              >
                <BtnCircleArrowIcon />
              </button>
              <button
                type="button"
                className="at-btn z-index-1 border-0"
                onClick={() => setActiveModal({ type: 'case-study', item: CASE_STUDIES[0] })}
              >
                Explore all 
              </button>
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label="Explore all case studies"
                onClick={() => setActiveModal({ type: 'case-study', item: CASE_STUDIES[0] })}
              >
                <BtnCircleArrowIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="alt-portfolio-item card-portfolio mb-50 at-hover-item col-lg-6"
              data-category={study.category}
            >
              <a
                href={`#${study.id}`}
                className="alt-portfolio-thumb mb-15 p-relative fix d-block"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveModal({ type: 'case-study', item: study });
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="w-100 alt-portfolio-img" src={study.image} alt={study.title} />
                <div className="alt-portfolio-btn">
                  <div className="content changeless">
                    <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill common-white fz-font-label">
                      {study.category}
                    </span>
                    <h3 className="h4 fw-400 text-white mb-0 mt-15">{study.metric}</h3>
                    <p className="text-white fz-font-md mb-0 mt-10 text-truncate-3 des">
                      {study.description}
                    </p>
                  </div>
                </div>
                {study.featured && (
                  <span className="alt-portfolio-tag bg-theme-primary px-3 py-2 rounded-pill p-absolute top-0 end-0 m-4 fz-10 fw-600 text-white z-index-3">
                    FEATURED CASE
                  </span>
                )}
              </a>
              <div className="alt-portfolio-content d-flex justify-content-between">
                <h2 className="h5 alt-portfolio-title mb-0 fw-600">
                  <a
                    href={`#${study.id}`}
                    className="common-underline"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveModal({ type: 'case-study', item: study });
                    }}
                  >
                    {study.title}
                  </a>
                </h2>
                <a
                  href={`#${study.id}`}
                  className="alt-portfolio-plus neutral-950 d-flex align-items-center gap-2"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveModal({ type: 'case-study', item: study });
                  }}
                >
                  <span className="fz-font-label neutral-900 text-uppercase fw-600">View case</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none" aria-hidden="true">
                    <path d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="row">
          <div className="col-12 order-5">
            <div
              className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-60 pt-40 gap-md-4 gap-2 at_fade_anim"
              data-fade-from="bottom"
              data-duration="2"
            >
              {HERO_PILLARS.map((tag) => (
                <p key={`case-tag-${tag}`} className="neutral-900 mb-0">
                  {tag}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
