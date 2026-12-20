import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'For Grown-Ups, Parents & Sunday Schools | Root to Fruit Kids',
  description:
    'About Root to Fruit Kids: 100% free, ad-free, cookie-free Bible stories, animated Living Sketchbook episodes, and printable Sunday-school sheets for ages 4–11.',
  alternates: { canonical: '/about' },
};

export default function KidsAboutPage() {
  return (
    <main style={{ paddingTop: '32px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <article className="sketch-card" style={{ padding: '32px 36px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#5f7a3d' }}>
            For Parents, Carers &amp; Sunday-School Leaders
          </span>
          <h1 style={{ margin: '6px 0 16px 0', fontSize: '2rem', color: '#1e293b' }}>
            About Root to Fruit Kids
          </h1>
          <p style={{ margin: '0 0 14px 0', fontSize: '1.02rem', color: '#334155', lineHeight: 1.75 }}>
            <strong>Root to Fruit Kids</strong> (<code>kids.root-to-fruit.faith</code>) is a gentle, free space helping
            children aged <strong>4–11</strong> discover the stories of the Bible with warmth, humour, and wonder —
            anchored faithfully in Scripture and the historic Christian faith.
          </p>
          <p style={{ margin: '0 0 18px 0', fontSize: '1.02rem', color: '#334155', lineHeight: 1.75 }}>
            Each story pairs a clear, easy-to-read retelling with a taped <strong>Big Takeaway</strong>, a memory verse,
            a playful three-question quiz with <strong>Olive</strong>, a short prayer, a printable A4 activity sheet,
            and — increasingly — a short animated <strong>Living Sketchbook</strong> video episode.
          </p>

          <div
            style={{
              backgroundColor: '#eef7fa',
              border: '1.5px solid #c5e2ec',
              borderRadius: '12px',
              padding: '18px 22px',
              marginBottom: '22px',
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', color: '#1e293b' }}>
              How to Use These Stories Together (10-Minute Session)
            </h2>
            <ol style={{ margin: 0, paddingLeft: '20px', color: '#334155', lineHeight: 1.75, display: 'grid', gap: '4px', fontSize: '0.95rem' }}>
              <li><strong>Watch or read together:</strong> Play the short Living Sketchbook episode (with captions on or off) or read the story aloud.</li>
              <li><strong>Talk about the Big Takeaway &amp; play Olive’s Quiz:</strong> Reinforce the core truth and use the quiet <em>For Grown-Ups</em> drawer for age 4–7 and 8–11 questions.</li>
              <li><strong>Pray &amp; try the activity:</strong> Close with the short kids’ prayer and the hands-on activity — or tap <em>Print A4 Sheet</em> for Sunday school.</li>
            </ol>
          </div>

          <div
            style={{
              backgroundColor: '#f2f7ec',
              border: '1.5px solid #c9dcba',
              borderRadius: '12px',
              padding: '20px 24px',
              marginBottom: '22px',
            }}
          >
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', color: '#1e293b' }}>
              Our Child Safety &amp; Free-Forever Promise
            </h2>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155', lineHeight: 1.75, display: 'grid', gap: '6px' }}>
              <li><strong>100% free forever:</strong> No subscriptions, no in-app purchases, and no paywalls.</li>
              <li><strong>Zero adverts:</strong> No banner ads, pop-ups, or sponsored links.</li>
              <li><strong>Zero accounts &amp; zero personal data:</strong> Children never sign in, and quiz answers stay strictly in the browser and disappear when the page closes.</li>
              <li><strong>Zero tracking cookies:</strong> Videos are hosted directly on our own media domain with no YouTube tracking embeds, and fonts are self-hosted at build time.</li>
              <li><strong>Child-safe navigation:</strong> Links to the full adult Bible study site sit only in the Grown-Ups areas and footer, never in the children’s top bar.</li>
            </ul>
          </div>

          <div
            style={{
              backgroundColor: '#faf6ec',
              border: '1.5px solid #e6dcc8',
              borderRadius: '12px',
              padding: '18px 22px',
              marginBottom: '22px',
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', color: '#1e293b' }}>
              How Our Stories &amp; Animations Are Made (AI Disclosure)
            </h2>
            <p style={{ margin: 0, fontSize: '0.95rem', color: '#334155', lineHeight: 1.7 }}>
              Every Bible story, quiz question, memory verse, and leader note is written, checked against Scripture,
              and curated under human editorial direction by Root to Fruit. Our Living Sketchbook illustrations,
              animations, and voiceovers are produced with the help of modern AI creative tools, carefully reviewed
              before publishing so they remain warm, accurate, and age-appropriate for children.
            </p>
          </div>

          <p style={{ margin: '0 0 20px 0', fontSize: '0.96rem', color: '#475569', lineHeight: 1.7 }}>
            Root to Fruit Kids is part of the independently self-funded{' '}
            <a href="https://root-to-fruit.faith/about" target="_blank" rel="noopener noreferrer" style={{ color: '#b83200', fontWeight: 700, textDecoration: 'underline' }}>
              Root to Fruit Bible Study
            </a>{' '}
            ministry. For enquiries or feedback, email{' '}
            <a href="mailto:root.to.fruit.social@gmail.com" style={{ color: '#b83200', fontWeight: 700, textDecoration: 'underline' }}>
              root.to.fruit.social@gmail.com
            </a>.
          </p>

          <Link href="/" className="btn-primary">
            &larr; Back to Bible Stories
          </Link>
        </article>
      </div>
    </main>
  );
}
