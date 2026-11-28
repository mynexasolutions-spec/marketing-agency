import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import '@/styles/tailwind.css';
import '@/styles/vendors/carouselTicker.css';
import '@/styles/vendors/bootstrap.min.css';
import '@/styles/vendors/swiper-bundle.min.css';
import '@/styles/vendors/nice-select.css';
import '@/styles/vendors/font-awesome-pro.css';
import '@/styles/vendors/magnific-popup.css';
import '@/styles/vendors/odometer.css';
import '@/styles/vendors/spacing.css';
import '@/styles/main.css';
import './globals.css';

import { SiteProvider } from '@/components/common/SiteProvider';
import { MagicCursor } from '@/components/common/MagicCursor';
import { ScrollAnimations } from '@/components/common/ScrollAnimations';
import { Header } from '@/components/layout/Header';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { OffcanvasSidebar } from '@/components/layout/OffcanvasSidebar';
import { OffcanvasFullMenu } from '@/components/layout/OffcanvasFullMenu';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { SiteModals } from '@/components/modals/SiteModals';

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nexa.agency';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nexa — Performance Marketing Agency',
    template: '%s | Nexa',
  },
  description:
    'Nexa — Performance Marketing Agency. We help ambitious brands acquire customers, increase conversions, and scale revenue through data-driven marketing strategies.',
  keywords: [
    'Performance Marketing Agency',
    'Paid Media',
    'SEO Growth',
    'Conversion Rate Optimization',
    'Marketing Automation',
    'Analytics & Attribution',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Nexa',
    title: 'Nexa — Performance Marketing Agency',
    description:
      'Data-driven paid acquisition, SEO, CRO, and revenue attribution for ambitious growth brands.',
    images: [
      {
        url: '/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png',
        width: 1200,
        height: 630,
        alt: 'Nexa Performance Marketing Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexa — Performance Marketing Agency',
    description:
      'Data-driven paid acquisition, SEO, CRO, and revenue attribution for ambitious growth brands.',
    images: ['/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/assets/imgs/template/logo/favicon.svg',
    shortcut: '/assets/imgs/template/logo/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-bs-theme="dark" className={dmSans.variable} suppressHydrationWarning>
      <body className={`${dmSans.className} at-magic-cursor`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{document.documentElement.setAttribute('data-bs-theme','dark');localStorage.setItem('theme','dark');}catch(e){}})();",
          }}
        />
        <SiteProvider>
          <SearchOverlay />
          <Header />
          <OffcanvasSidebar />
          <OffcanvasFullMenu />
          <div className="px-blur-bottom" />
          <MagicCursor />
          <div id="smooth-wrapper">
            <div id="smooth-content">
              {children}
              <Footer />
            </div>
          </div>
          <BackToTop />
          <SiteModals />
          <ScrollAnimations />
        </SiteProvider>
      </body>
    </html>
  );
}
