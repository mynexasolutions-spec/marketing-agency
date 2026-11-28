'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HEADER_MENU_ITEMS, OFFCANVAS_AVATARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { SocialIconsList } from '@/components/icons/OrisaIcons';

export function OffcanvasSidebar() {
  const { isSidebarOpen, setSidebarOpen, scrollToSection, handleNavAction } = useSite();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleSubmenu = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <div className="at-offcanvas-area">
        <div className={`at-offcanvas${isSidebarOpen ? ' opened' : ''}`}>
          <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
            <div className="at-offcanvas-logo">
              <Link
                href="/#hero"
                onClick={(e) => {
                  e.preventDefault();
                  setSidebarOpen(false);
                  scrollToSection('hero');
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  style={{ width: '30px' }}
                  src="/assets/imgs/template/logo/favicon.svg"
                  alt="Nexa"
                />
                <p className="h6 fw-700 fz-24 mb-0">Nexa</p>
              </Link>
            </div>
            <div className="at-offcanvas-close-btn">
              <button
                type="button"
                className="close-btn"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
              >
                <svg width="37" height="38" viewBox="0 0 37 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M9.19141 9.80762L27.5762 28.1924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.19141 28.1924L27.5762 9.80761" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="at-offcanvas-content d-none d-xl-block">
            <h3 className="at-offcanvas-title">Howdy!</h3>
            <p className="fz-font-lg">
              We blend strategy, creativity, and technology to help brands grow, connect, and stand out in an ever-evolving digital world.
            </p>
          </div>

          <div className="at-offcanvas-menu d-xl-none pb-50">
            <nav>
              <ul>
                {HEADER_MENU_ITEMS.map((menu) => {
                  const isActive = openMenu === menu.label;
                  const flatItems = menu.columns
                    ? menu.columns.flatMap((col) => col.items)
                    : (menu.items ?? []);
                  const hasChildren = flatItems.length > 0;
                  return (
                    <li key={menu.label} className={`${hasChildren ? 'has-dropdown' : ''}${isActive ? ' active' : ''}`}>
                      <a
                        href={menu.href}
                        onClick={(e) => {
                          e.preventDefault();
                          if (hasChildren) {
                            toggleSubmenu(menu.label);
                          } else {
                            setSidebarOpen(false);
                            scrollToSection(menu.href.replace('/#', ''));
                          }
                        }}
                      >
                        {menu.label}
                      </a>
                      {hasChildren && (
                        <>
                          <ul
                            className="at-submenu submenu"
                            style={{ display: isActive ? 'block' : 'none' }}
                          >
                            {flatItems.map((item, idx) => (
                              <li key={`${menu.label}-${item.label}-${idx}`}>
                                <a
                                  href={item.href}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavAction(item);
                                  }}
                                >
                                  {item.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            className="at-menu-close"
                            aria-label={`Toggle ${menu.label} submenu`}
                            onClick={() => toggleSubmenu(menu.label)}
                          >
                            <i className="fa-solid fa-plus" />
                          </button>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="at-offcanvas-gallery d-none d-xl-block">
            <div className="sec-2-home-5__avatars-row d-flex gap-2">
              {OFFCANVAS_AVATARS.map((avatarSrc, index) => (
                <div key={avatarSrc} className="sec-2-home-5__avatar-sm at-offcanvas-gallery-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="img-cover" src={avatarSrc} alt={`Nexa team ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="at-offcanvas-contact">
            <h4 className="h5 at-offcanvas-title sm">Get in touch</h4>
            <ul>
              <li>
                <a className="fz-font-lg" href="tel:2125557398">
                  (212) 555-7398
                </a>
              </li>
              <li>
                <a className="fz-font-lg" href="mailto:hello@nexa.agency">
                  hello@nexa.agency
                </a>
              </li>
              <li>
                <Link
                  className="fz-font-lg"
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setSidebarOpen(false);
                    scrollToSection('contact');
                  }}
                >
                  245 Fifth Avenue, Suite 1800 <br />
                  New York, NY 10016, USA
                </Link>
              </li>
            </ul>
          </div>

          <div className="at-offcanvas-social">
            <h3 className="at-offcanvas-title sm">Follow Us</h3>
            <SocialIconsList variant="offcanvas" />
          </div>
        </div>
      </div>
      <div
        className={`body-overlay${isSidebarOpen ? ' apply' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
    </>
  );
}
