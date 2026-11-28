'use client';

import Link from 'next/link';
import { SERVICES } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import {
  ArrowRightDoubleIcon,
  BtnCircleArrowIcon,
  IsometricShapesIcon,
  ServiceIcon,
} from '@/components/icons/OrisaIcons';

export function ServicesSection() {
  const { scrollToSection } = useSite();

  return (
    <div id="services" className="sec-4-home-3 pt-120 overflow-hidden">
      <div className="container">
        <div className="row g-4 align-items-center justify-between">
          <div className="col-xxl-8 col-12">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">What we do</span>
                <span className="text-2">What we do</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h3 className="reveal-text mb-0">
              We create digital marketing strategies that attract customers, increase conversions, strengthen brands, and drive business growth.
            </h3>
          </div>
          <div className="col-xxl-4 col-12">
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
          </div>
        </div>
      </div>

      <div className="container section-fix pt-100">
        <div className="row g-4">
          <div className="col-xxl-4 col-lg-4 h-100">
            <ul className="list-unstyled navigation-sec4home3 navigation-active-item section-title-pin h-100">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <div className="item">
                    <div className="content d-flex align-items-center">
                      <span className="fz-font-md neutral-500">{service.number}</span>
                      <h4 className="h6 mb-0 hover:text-[#F0460E]">{service.navTitle}</h4>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M12.1716 8.77806L8.55964e-06 8.77806L1.47897e-06 6.77807L12.1716 6.77807L6.80761 1.41412L8.22183 -9.53337e-05L16 7.77806L8.22181 15.5562L6.80759 14.142L12.1716 8.77806Z"
                          fill="#F0460E"
                        />
                      </svg>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="row p-relative z-n1 pt-250 d-none d-lg-block">
              <div className="col-lg-2 offset-lg-7">
                <IsometricShapesIcon />
              </div>
            </div>
          </div>

          <div className="col-lg-7 offset-xxl-1 p-relative">
            <div className="scroll-section vertical-section section">
              <div className="wrapper">
                <div role="list" className="list">
                  {SERVICES.map((service) => (
                    <div key={service.id} className="item">
                      <div className="container bg-[#F0460E] rounded-4">
                        <div className="row align-items-center py-3 g-3 g-md-4">
                          <div className="col-lg-6 col-md-6 col-12 h-100">
                            <div className="d-flex flex-column p-xxl-5 p-4 pb-2 pb-md-4 justify-content-between h-100 service-card-content">
                              <div className="icon pb-20">
                                <ServiceIcon iconKey={service.iconKey} />
                              </div>
                              <span className="fz-font-3xl fw-550 mb-4 text-scale-anim">{service.headline}</span>
                              <ul className="ps-3 neutral-950 mb-0 mb-md-3">
                                {service.bullets.map((bullet) => (
                                  <li key={bullet} className='bulltes_point'>{bullet}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-6 col-12">
                            <div className="px-4 pb-4 p-md-4 ps-md-0 pe-lg-4">
                              <div className="service-card-media rounded-3 overflow-hidden">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img className="service-card-img" src={service.image} alt={service.imageAlt} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
