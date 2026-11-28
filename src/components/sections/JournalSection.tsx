'use client';

import Link from 'next/link';
import { JOURNAL_ARTICLES, TEAM_MEMBERS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

export function JournalSection() {
  const { setActiveModal, scrollToSection } = useSite();

  return (
    <div id="journal" className="home-3-section-11 overflow-hidden pb-100">
      <div className="container section-fix pt-100">
        <div className="row g-4 section-title-pin">
          <div className="col-xxl-6 col-lg-5 h-100">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Growth Insights</span>
                <span className="text-2">Growth Insights</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h3 className="reveal-text fz-ds-1 mb-30 fw-500 lh-1">Explore our latest growth journal</h3>
            <Link
              className="at-btn"
              href="/#journal"
              onClick={(e) => {
                e.preventDefault();
                setActiveModal({ type: 'article', item: JOURNAL_ARTICLES[0] });
              }}
            >
              <span>
                <span className="text-1">ALL ARTICLES</span>
                <span className="text-2">ALL ARTICLES</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </Link>
          </div>

          <div className="col-xxl-6 col-lg-7 p-relative">
            <div className="scroll-section vertical-section section">
              <div className="wrapper">
                <div role="list" className="list">
                  {JOURNAL_ARTICLES.map((article) => (
                    <div key={article.id} className="item">
                      <article className="blog-card-2 bg-neutral-0 py-5">
                        <div className="blog-card-2__left flex-grow-1">
                          <span className="blog-card-2__category">{article.category}</span>
                          <h4 className="h6 blog-card-2__title">
                            <a
                              href={`#${article.id}`}
                              className="blog-card-2__title-link"
                              onClick={(e) => {
                                e.preventDefault();
                                setActiveModal({ type: 'article', item: article });
                              }}
                            >
                              {article.title}
                            </a>
                          </h4>
                          <p className="blog-card-2__meta">
                            <span className="blog-card-2__meta-text">By </span>
                            <Link
                              href="/#team"
                              className="blog-card-2__author"
                              onClick={(e) => {
                                e.preventDefault();
                                const matched = TEAM_MEMBERS[0];
                                if (matched) {
                                  scrollToSection('team');
                                }
                              }}
                            >
                              {article.author}
                            </Link>
                            <span className="blog-card-2__meta-text"> – {article.date}</span>
                          </p>
                        </div>
                        <div className="blog-card-2__thumb hover-effect-1">
                          <a
                            href={`#${article.id}`}
                            className="blog-card-2__img-link"
                            aria-label={`Read ${article.title}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveModal({ type: 'article', item: article });
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={article.image} className="blog-card-2__img" alt={article.title} />
                          </a>
                        </div>
                      </article>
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
