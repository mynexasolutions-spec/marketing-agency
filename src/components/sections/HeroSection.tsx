'use client';

import Link from 'next/link';
import { HERO_AVATARS, HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { RippleImage } from '@/components/common/RippleImage';
import { OdometerNumber } from '@/components/common/OdometerNumber';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function HeroSection() {
  const { scrollToSection, setActiveModal } = useSite();

  return (
    <div id="hero" className="sec-1-home-3 pt-110 p-relative">
      <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-n1 opacity-10">
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
        <div className="position-relative h-100 border-r border-dark/01 md:border-none">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
          <div className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-white/10" />
        </div>
      </div>

      <div className="container pt-xxl-0 pt-110">
        <div className="row g-xxl-5 g-4 align-items-center">
          <div className="col-lg-3 col-md-6 order-2 order-lg-1 mb-100">
            <div className="testimonial-cart pe-xxl-5">
              <RippleImage
                src="/assets/imgs/home/home_01.png"
                alt="Client growth results"
                className="ripple-image ripples rounded-2 overflow-hidden"
              />
              <div className="testimonial-content p-3">
                <p className="h6 fw-400 reveal-text py-3 mb-0">
                  “Real experiences. Real results. Hear from clients who’ve gained clarity, confidence, and financial growth.”
                </p>
                <div className="testimonial-author d-flex align-items-start mb-0 gap-2">
                  <div className="testimonial-left-img size-30 rounded-2 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/imgs/home/home_02.png" alt="Hannah Lee" />
                  </div>
                  <div className="testimonial-content">
                    <p className="h6 testimonial-content-author-name fw-600 mb-0 fz-font-md">Hannah Lee</p>
                    <p className="testimonial-content-author-position m-0 fz-font-label">Creative Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-4 col-lg-5 align-self-center order-1 order-lg-2">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Performance Marketing Agency</span>
                <span className="text-2">Performance Marketing Agency</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h1 className="fw-900 lh-1 mt-10">
              We Build  Digital Experiences <br /> That Move Business <span className="theme-primary"> Forward</span>
            </h1>
            <p className="fz-font-lg neutral-500 mb-65 mt-25">
              Web, Mobile, Software, Al and Digital Marketing
              solutions that help businesses grow, automate
              and scale in the digital world.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-4">
              <div className="at-btn-group at_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
                <Link
                  className="at-btn-circle"
                  href="/#case-studies"
                  aria-label="View latest projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('case-studies');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
                <Link
                  className="at-btn z-index-1"
                  href="/#case-studies"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('case-studies');
                  }}
                >
                  View latest projects
                </Link>
                <Link
                  className="at-btn-circle"
                  href="/#case-studies"
                  aria-label="View latest projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('case-studies');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
              </div>

              <Link
                href="/#growth-audit"
                className="at-btn common-black border-bottom-900 text-uppercase bg-transparent rounded-0 p-0 pb-2"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveModal({ type: 'audit', source: 'Hero View Pricing Plan' });
                }}
              >
                <span className="text-uppercase">
                  <span className="text-1">View Pricing Plan </span>
                  <span className="text-2">View Pricing Plan </span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </Link>
            </div>
          </div>

          <div className="col-xxl-1 mt-150 order-lg-3 order-5 d-none d-xxl-block align-self-start">
            <svg className="rotate-infinite" xmlns="http://www.w3.org/2000/svg" width="57" height="57" viewBox="0 0 57 57" fill="none" aria-hidden="true">
              <path
                d="M4.4275 53.66C16.0138 44.9195 21.807 40.5492 28.5001 40.5492C35.1932 40.5492 40.9863 44.9195 52.5727 53.66L56.9999 56.9999L53.6601 52.5727C44.9195 40.9863 40.5492 35.1932 40.5492 28.5001C40.5492 21.807 44.9195 16.0138 53.66 4.42751L57 0.000133148L52.5727 3.34004C40.9863 12.0806 35.1932 16.4509 28.5001 16.4509C21.807 16.4509 16.0138 12.0806 4.4275 3.34004L0 0L3.34004 4.42749C12.0806 16.0138 16.4509 21.807 16.4509 28.5001C16.4509 35.1932 12.0806 40.9863 3.34005 52.5726L0.000112182 57L4.4275 53.66Z"
                fill="#CACACA"
              />
            </svg>
          </div>

          <div className="col-lg-4 col-md-6 order-3">
            <div className="p-relative rounded-2 fix cilent-word-wide changeless">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="img-cover" src="/assets/imgs/home/home_02.png" alt="Nexa global marketing clients" />
              <div className="cilent-word-wide-content p-absolute bottom-0 end-0 m-lg-5 m-md-4 m-4">
                <span className="fw-800 fz-font-4xl neutral-900">
                  <OdometerNumber count="16" suffix="K+" />
                </span>
                <p className="h6 fz-font-md mb-0">Clients word-wide</p>
                <div className="position-relative d-flex align-items-center gap-2">
                  {HERO_AVATARS.map((src, index) => (
                    <div key={src} className={`avatar z-index-${index + 1}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="img-cover" src={src} alt={`Client avatar ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 order-5">
            <div
              className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-50 gap-md-5 gap-2 at_fade_anim"
              data-fade-from="bottom"
              data-duration="2"
            >
              {HERO_PILLARS.map((tag) => (
                <p key={tag} className="neutral-900 mb-0">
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
