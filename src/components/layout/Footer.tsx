'use client';

import Link from 'next/link';
import { useSite } from '@/components/common/SiteProvider';
import { IsometricShapesIcon, SocialIconsList } from '@/components/icons/OrisaIcons';

export function Footer() {
  const { scrollToSection, setActiveModal } = useSite();

  return (
    <footer id="contact" className="orisa-footer-root">
      <div className="at-footer-area mp-footer-style pt-120 pb-0 bg-neutral-950 changeless">
        <div className="container">
          <div className="row g-4 g-lg-5 pb-45 align-items-start">
            <div className="col-lg-3 col-md-7 col-12">
              <div className="footer-3-logo orisa-footer-logo-wrap">
                <h2 className="orisa-footer-brand mb-0 text-white fw-500">
                  <Link
                    href="/#hero"
                    className="orisa-footer-brand-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('hero');
                    }}
                  >
                    Nexa<sup className="orisa-footer-reg fw-400">®</sup>
                  </Link>
                </h2>
              </div>
              <div className="alt-footer-social-item pt-4 pt-lg-5">
                <SocialIconsList variant="footer" />
              </div>
            </div>

            <div className="col-lg-2 col-md-5 col-12 align-self-lg-end">
              <div className="d-flex flex-wrap align-items-end gap-3 gap-md-4 mb-lg-5 mb-2">
                <div className="footer-3-hours text-white">
                  <span className="d-block fz-font-md opacity-50">Mo - Sa</span>
                  <p className="h5 fw-400 common-white mb-0">9am - 5pm</p>
                </div>
                <button
                  type="button"
                  className="sale-off border-0"
                  onClick={() => setActiveModal({ type: 'audit', source: 'GET 20% OFF Badge' })}
                >
                  GET 20% OFF
                </button>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12 me-auto">
              <div className="d-flex flex-column gap-3">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase">GET IN TOUCH</span>
                <p className="h6 text-white mb-2 fw-medium">
                  <a href="tel:+2125557398" className="text-white text-decoration-none">
                    +212-555-7398
                  </a>
                </p>
                <p className="h6 text-white mb-2">
                  <a href="mailto:hello@nexa.agency" className="text-white text-decoration-none">
                    hello@nexa.agency
                  </a>
                </p>
              </div>
              <div className="d-flex flex-column gap-3 mt-4 mt-lg-5">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase">OFFICE</span>
                <p className="h6 text-white mb-2">
                  <Link
                    href="/#growth-audit"
                    className="text-white text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveModal({ type: 'audit', source: 'Footer Office Address' });
                    }}
                  >
                    245 Fifth Avenue, Suite 1800 <br />
                    New York, NY 10016, USA
                  </Link>
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12 d-flex flex-column justify-content-between">
              <div className="at-footer-widget alt-footer-link-item-wrap row">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase mb-3">QUICK LINKS</span>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link
                        href="/#hero"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('hero');
                        }}
                      >
                        Home
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#services"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('services');
                        }}
                      >
                        Services
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#case-studies"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('case-studies');
                        }}
                      >
                        Work
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#solutions"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('solutions');
                        }}
                      >
                        About
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModal({ type: 'audit', source: 'Footer Contact' });
                        }}
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link
                        href="/#process"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('process');
                        }}
                      >
                        Process
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#team"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('team');
                        }}
                      >
                        Team
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#journal"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('journal');
                        }}
                      >
                        Journal
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#newsletter"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('newsletter');
                        }}
                      >
                        Newsletter
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/#growth-audit"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModal({ type: 'audit', source: 'Footer Growth Audit' });
                        }}
                      >
                        Growth Audit
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="row p-relative d-none d-lg-flex">
                <div className="col-4 ms-auto">
                  <IsometricShapesIcon />
                </div>
              </div>
            </div>
          </div>

          <div className="footer-3-border pt-40 pb-40">
            <div className="row align-items-end">
              <div className="col-12">
                <div className="at-footer-widget alt-footer-link-item-wrap border-top-opacity pt-4">
                  <div className="alt-footer-link-item">
                    <ul className="orisa-footer-legal-list d-flex flex-wrap align-items-center justify-content-between text-center gap-2 gap-md-3">
                      <li>
                        <span className="fz-font-md neutral-0 opacity-50">Nexa © {new Date().getFullYear()}</span>
                      </li>
                      <li>
                        <Link
                          href="/#contact"
                          className="fz-font-md neutral-0 opacity-50"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Privacy Policy' });
                          }}
                        >
                          Privacy Policy
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#contact"
                          className="fz-font-md neutral-0 opacity-50"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Terms of Use' });
                          }}
                        >
                          Terms of Use
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#contact"
                          className="fz-font-md neutral-0 opacity-50"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Refund Policy' });
                          }}
                        >
                          Refund Policy
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <h2 className="footer-3-connect-title orisa-footer-connect-title fw-900 text-white mb-0 text-scale-anim text-center py-4">
                    {/* PURE PERFORMANCE */} NEXA SOLUTIONS
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
