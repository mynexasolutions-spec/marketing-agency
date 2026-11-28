import Link from 'next/link';
import { BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export default function NotFound() {
  return (
    <main className="pt-150 pb-130">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <span className="category-tag mb-4">
              <span className="dot" /> 404 Error
            </span>
            <h1 className="fz-ds-1 fw-900 lh-1 mb-4">Page Not Found</h1>
            <p className="fz-font-xl neutral-500 mb-5">
              The page you are looking for does not exist or has been moved. Return to the Nexa homepage to explore our performance marketing services and case studies.
            </p>
            <div className="d-inline-flex">
              <div className="at-btn-group">
                <Link className="at-btn-circle" href="/" aria-label="Back to home">
                  <BtnCircleArrowIcon />
                </Link>
                <Link className="at-btn z-index-1" href="/">
                  Back to Home
                </Link>
                <Link className="at-btn-circle" href="/" aria-label="Back to home">
                  <BtnCircleArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
