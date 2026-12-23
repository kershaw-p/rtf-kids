import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Fredoka, Nunito } from 'next/font/google';
import './globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FAF6EC',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://kids.root-to-fruit.faith'),
  title: 'Root to Fruit Kids — Free Bible Stories, Videos & Fun Quizzes (Ages 4–11)',
  description:
    'Warm, ad-free Bible stories, animated Living Sketchbook episodes, fun Olive quizzes, memory verses, and printable Sunday-school sheets for children aged 4–11. 100% free, no accounts, and zero tracking.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Root to Fruit Kids — Free Bible Stories & Animated Episodes',
    description:
      'Safe, ad-free Bible stories, animated videos, fun quizzes with Olive, and printable family activity sheets for ages 4–11.',
    url: 'https://kids.root-to-fruit.faith',
    siteName: 'Root to Fruit Kids',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/mark-10-poster.jpg', width: 1280, height: 720, alt: 'Root to Fruit Kids — Living Sketchbook Bible Stories' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const kidsSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://kids.root-to-fruit.faith/#website',
    name: 'Root to Fruit Kids',
    url: 'https://kids.root-to-fruit.faith/',
    inLanguage: 'en-GB',
    isAccessibleForFree: true,
    isFamilyFriendly: true,
    description:
      'Safe, ad-free Bible stories, animated Living Sketchbook episodes, fun quizzes, memory verses, and printable Sunday-school sheets for children aged 4–11.',
    audience: {
      '@type': 'PeopleAudience',
      audienceType: 'Children and families',
      suggestedMinAge: 4,
      suggestedMaxAge: 11,
    },
    publisher: {
      '@id': 'https://root-to-fruit.faith/#organization',
      '@type': 'Organization',
      name: 'Root to Fruit Bible Study',
      url: 'https://root-to-fruit.faith/',
    },
    isPartOf: {
      '@id': 'https://root-to-fruit.faith/#website',
    },
  };

  return (
    <html lang="en-GB" className={`${fredoka.variable} ${nunito.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(kidsSiteSchema) }}
        />
      </head>
      <body>
        {/* Child-Safe Header */}
        <header
          className="no-print"
          style={{
            backgroundColor: '#fffdf8',
            borderBottom: '2px solid #e6dcc8',
            position: 'sticky',
            top: 0,
            zIndex: 40,
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '12px',
              paddingBottom: '12px',
              flexWrap: 'wrap',
            }}
          >
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
              }}
            >
              <img
                src="/images/olive-hello.jpg"
                alt="Olive the Root to Fruit Kids mascot"
                width={42}
                height={42}
                style={{
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #5f7a3d',
                }}
              />
              <div>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-fredoka), sans-serif',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    color: '#b83200',
                    lineHeight: 1.1,
                  }}
                >
                  Root to Fruit Kids
                </span>
                <span style={{ fontSize: '0.76rem', color: '#5f7a3d', fontWeight: 700 }}>
                  Living Sketchbook · Ages 4–11
                </span>
              </div>
            </Link>

            <nav aria-label="Main navigation" style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/#stories" style={{ textDecoration: 'none', fontWeight: 700, fontSize: '0.94rem', color: '#1e293b' }}>
                Bible Stories
              </Link>
              <Link href="/about" style={{ textDecoration: 'none', fontWeight: 700, fontSize: '0.94rem', color: '#1e293b' }}>
                For Grown-Ups
              </Link>
            </nav>
          </div>
        </header>

        {children}

        {/* Child-Safe Footer */}
        <footer
          className="no-print"
          style={{
            backgroundColor: '#1e293b',
            color: '#e2e8f0',
            padding: '36px 20px',
            marginTop: '64px',
          }}
        >
          <div className="container" style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 10px 0', fontFamily: 'var(--font-fredoka), sans-serif', fontSize: '1.1rem', color: '#fff3b0' }}>
              100% Free · No Adverts · No Accounts · Zero Tracking Cookies
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#cbd5e1', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
              Part of the free, non-commercial <strong>Root to Fruit Bible Study</strong> family — built to help children and families discover God’s love together in a calm, safe space.
            </p>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.8rem', color: '#94a3b8', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
              Stories written and edited by Root to Fruit, with Living Sketchbook illustrations and animations created using AI tools under human editorial oversight.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', fontSize: '0.86rem' }}>
              <Link href="/about" style={{ color: '#fff3b0', textDecoration: 'underline' }}>
                About &amp; Child Safety
              </Link>
              <Link href="/privacy-policy" style={{ color: '#fff3b0', textDecoration: 'underline' }}>
                Privacy Policy
              </Link>
              <a href="https://root-to-fruit.faith" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'underline' }}>
                root-to-fruit.faith
              </a>
              <a href="https://pray.root-to-fruit.faith" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'underline' }}>
                pray.root-to-fruit.faith
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
