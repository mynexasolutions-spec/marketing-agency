import { SOLUTION_PILLARS } from '@/data/marketing-data';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

export function SolutionsSection() {
  return (
    <div id="solutions" className="home-3-section-7 pt-120 pb-120 p-relative">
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

      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/imgs/pages/OUR_APPROACH.png" alt="Nexa digital growth solutions" />
          </div>
          <div className="col-lg-5 mx-auto">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">OUR APPROACH</span>
                <span className="text-2">OUR APPROACH</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <span className="h4 d-block reveal-text mb-0 fw-600 pe-lg-5">
            Together, we turn ambitious brands into digital success stories that grow, connect, and perform.
            </span>

            <div className="row pt-30 pb-80">
              <div className="col-md-6">
                {SOLUTION_PILLARS.slice(0, 2).map((pillar) => (
                  <div key={pillar} className="d-flex align-items-start gap-2 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path
                        d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mb-0 fz-font-md neutral-750">{pillar}</p>
                  </div>
                ))}
              </div>
              <div className="col-md-6">
                {SOLUTION_PILLARS.slice(2, 4).map((pillar) => (
                  <div key={pillar} className="d-flex align-items-start gap-2 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path
                        d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mb-0 fz-font-md neutral-750">{pillar}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="testimonial-author d-flex align-items-start mb-0 gap-4">
              <div>
                <div className="testimonial-left-img size-50 rounded-3 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/imgs/pages/OUR_APPROACH.png" alt="Hannah Lee" />
                </div>
              </div>
              <div className="testimonial-content">
                <p className="fz-xl neutral-900 fw-400">
                  “Nexa completely transformed how we present our brand online. Their strategic mindset and attention to detail resulted in a digital experience that feels both refined and high-performing.”
                </p>
                <span className="h6 testimonial-content-author-name fw-600 mb-0 fz-font-md">Hannah Lee</span>
                <p className="testimonial-content-author-position m-0 fz-font-label">Creative Director</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
