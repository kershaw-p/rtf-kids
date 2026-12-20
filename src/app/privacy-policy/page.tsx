import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Child-Safe Privacy Policy | Root to Fruit Kids',
  description: 'Root to Fruit Kids collects zero personal data from children or adults — no accounts, no adverts, no forms, and no tracking cookies.',
  alternates: { canonical: '/privacy-policy' },
};

export default function KidsPrivacyPage() {
  return (
    <main style={{ paddingTop: '32px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <article className="sketch-card" style={{ padding: '32px 36px' }}>
          <h1 style={{ margin: '0 0 14px 0', fontSize: '1.9rem', color: '#1e293b' }}>
            Privacy Policy (Child-Safe &amp; Cookie-Free)
          </h1>
          <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '20px' }}>
            Last updated: 20 December 2026
          </p>
          <p style={{ lineHeight: 1.75, color: '#334155', marginBottom: '14px' }}>
            <strong>Root to Fruit Kids</strong> (<code>https://kids.root-to-fruit.faith</code>) is designed from the
            ground up to be completely safe for children, parents, and schools under UK GDPR, the UK Age-Appropriate
            Design Code, and COPPA principles.
          </p>
          <ul style={{ lineHeight: 1.8, color: '#334155', paddingLeft: '20px', marginBottom: '20px', display: 'grid', gap: '8px' }}>
            <li><strong>No personal data collected:</strong> We do not ask for names, email addresses, ages, locations, or accounts.</li>
            <li><strong>No cookies or advertising trackers:</strong> This website sets zero tracking cookies, uses no advertising or analytics scripts, self-hosts its web fonts at build time (zero requests to third-party font servers), and embeds no third-party tracking video players.</li>
            <li><strong>Local-only quizzes:</strong> Olive’s Quick Quiz runs purely inside your browser while the page is open — no answers or scores are ever sent to or stored on any server.</li>
            <li><strong>External links:</strong> Links to the main adult study site (<code>root-to-fruit.faith</code>) are kept out of the children’s top header and appear only inside the Grown-Ups drawer, the About page, and the footer.</li>
          </ul>
          <p style={{ lineHeight: 1.75, color: '#334155', marginBottom: '22px' }}>
            If a parent or guardian has any question about this policy, please email{' '}
            <a href="mailto:root.to.fruit.social@gmail.com" style={{ color: '#b83200', fontWeight: 700, textDecoration: 'underline' }}>
              root.to.fruit.social@gmail.com
            </a>.
          </p>
          <Link href="/" className="btn-secondary">
            &larr; Back to Root to Fruit Kids
          </Link>
        </article>
      </div>
    </main>
  );
}
