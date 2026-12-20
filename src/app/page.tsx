import React from 'react';
import Link from 'next/link';
import { KIDS_STORIES } from '../data/stories';

export default function KidsHomePage() {
  const featured = KIDS_STORIES[0]; // Mark 10 — Don't Shoo the Kids!
  const christmasStory = KIDS_STORIES.find((s) => s.slug === 'luke-2-the-night-jesus-was-born');
  const otStories = KIDS_STORIES.filter((s) => s.testament === 'Old Testament');
  const ntStories = KIDS_STORIES.filter((s) => s.testament === 'New Testament');

  return (
    <main style={{ paddingTop: '28px' }}>
      <div className="container">
        {/* Hero Welcome with Olive */}
        <section
          className="sketch-card"
          style={{
            padding: '28px 30px',
            marginBottom: '32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#fff3b0',
                border: '1.5px solid #ead982',
                borderRadius: '999px',
                padding: '4px 12px',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#1e293b',
                marginBottom: '12px',
              }}
            >
              🌿 Welcome to the Living Sketchbook · Ages 4–11
            </div>
            <h1 style={{ margin: '0 0 12px 0', fontSize: 'clamp(1.9rem, 4vw, 2.55rem)', color: '#1e293b' }}>
              Big Bible Stories, Warm Hearts &amp; Fun Quizzes!
            </h1>
            <p style={{ margin: '0 0 20px 0', fontSize: '1.04rem', color: '#475569', lineHeight: 1.7 }}>
              Meet <strong>Olive</strong> and explore God’s wonderful stories from Creation to Resurrection — with
              animated sketchbook episodes, easy memory verses, playful quizzes, and printable family sheets.{' '}
              <strong>100% free, no adverts, and safe for kids.</strong>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link href={`/stories/${featured.slug}`} className="btn-primary">
                ▶ Watch Mark 10 Episode
              </Link>
              <a href="#stories" className="btn-secondary">
                Browse All 15 Stories &darr;
              </a>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <img
              src="/images/olive-sheet.jpg"
              alt="Olive the green olive mascot showing five cheerful expressions: HELLO, HM, WHOA, YAY, and REALLY"
              style={{
                width: '100%',
                maxWidth: '420px',
                borderRadius: '14px',
                border: '2px solid #e6dcc8',
                display: 'block',
                margin: '0 auto',
              }}
            />
          </div>
        </section>

        {/* Seasonal Christmas Spotlight */}
        {christmasStory && (
          <section
            aria-label="Christmas story spotlight"
            className="sketch-card"
            style={{
              padding: '18px 24px',
              marginBottom: '26px',
              backgroundColor: '#fffbeb',
              borderColor: '#e9c46a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px',
            }}
          >
            <div style={{ flex: '1 1 320px' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  color: '#b83200',
                  marginBottom: '4px',
                }}
              >
                ⭐ Christmas Video Spotlight · {christmasStory.reference} {christmasStory.videoDuration ? `· ▶ ${christmasStory.videoDuration}` : ''}
              </span>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '1.28rem', color: '#1e293b' }}>
                {christmasStory.title}
              </h2>
              <p style={{ margin: 0, fontSize: '0.94rem', color: '#475569' }}>
                {christmasStory.subtitle}
              </p>
            </div>
            <Link href={`/stories/${christmasStory.slug}`} className="btn-primary">
              ▶ Watch the Nativity Video &rarr;
            </Link>
          </section>
        )}

        {/* Featured Video Episode Spotlight */}
        <section aria-labelledby="featured-episode-heading" style={{ marginBottom: '44px' }}>
          <div
            className="sketch-card"
            style={{
              overflow: 'hidden',
              borderColor: '#b83200',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              alignItems: 'stretch',
            }}
          >
            <Link
              href={`/stories/${featured.slug}`}
              style={{ display: 'block', position: 'relative', backgroundColor: '#faf6ec' }}
            >
              <img
                src={featured.posterImage}
                alt="Mark 10 — Don't Shoo the Kids! Living Sketchbook illustration"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: '220px' }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  backgroundColor: '#b83200',
                  color: '#ffffff',
                  fontFamily: 'var(--font-fredoka), sans-serif',
                  fontSize: '0.84rem',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                }}
              >
                ▶ Animated Video · {featured.videoDuration}
              </span>
            </Link>

            <div style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  color: '#b83200',
                  marginBottom: '6px',
                }}
              >
                Featured Video Episode · {featured.reference}
              </span>
              <h2 id="featured-episode-heading" style={{ margin: '0 0 10px 0', fontSize: '1.7rem', color: '#1e293b' }}>
                {featured.title}
              </h2>
              <p style={{ margin: '0 0 16px 0', color: '#475569', fontSize: '0.98rem' }}>
                {featured.subtitle}
              </p>
              <div className="sticky-note" style={{ marginBottom: '20px', padding: '14px 18px' }}>
                <strong style={{ display: 'block', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#854d0e', marginBottom: '3px' }}>
                  Big Takeaway
                </strong>
                <span style={{ fontFamily: 'var(--font-fredoka), sans-serif', fontSize: '1.02rem', color: '#1e293b' }}>
                  “{featured.bigTakeaway}”
                </span>
              </div>
              <div>
                <Link href={`/stories/${featured.slug}`} className="btn-primary">
                  ▶ Watch Video &amp; Play Quiz &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* All 15 Classic Stories */}
        <section id="stories" style={{ scrollMarginTop: '90px' }}>
          {/* New Testament Stories */}
          <div style={{ marginBottom: '42px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.65rem', color: '#b83200' }}>
                ✨ Stories of Jesus (New Testament)
              </h2>
              <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>
                {ntStories.length} stories · Growing steadily
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
                gap: '20px',
              }}
            >
              {ntStories.map((story) => (
                <Link key={story.slug} href={`/stories/${story.slug}`} className="story-grid-card">
                  {story.posterImage ? (
                    <div style={{ position: 'relative', height: '158px', overflow: 'hidden', backgroundColor: story.paperTint }}>
                      <img
                        src={story.posterImage}
                        alt={story.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      {story.videoUrl && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            backgroundColor: '#b83200',
                            color: '#ffffff',
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            padding: '4px 10px',
                            borderRadius: '999px',
                          }}
                        >
                          ▶ Video Episode
                        </span>
                      )}
                    </div>
                  ) : (
                    <div
                      style={{
                        height: '112px',
                        backgroundColor: story.paperTint,
                        borderBottom: '1.5px dashed #e6dcc8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 20px',
                      }}
                    >
                      <span style={{ fontSize: '2.6rem' }} aria-hidden="true">
                        {story.emoji}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: story.accentColor,
                          backgroundColor: '#ffffff',
                          border: `1.5px solid ${story.accentColor}`,
                          padding: '4px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {story.reference}
                      </span>
                    </div>
                  )}

                  <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: story.accentColor, marginBottom: '4px' }}>
                      {story.reference} · {story.topicTag}
                    </span>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.22rem', color: '#1e293b' }}>
                      {story.title}
                    </h3>
                    <p style={{ margin: '0 0 14px 0', fontSize: '0.9rem', color: '#475569', flexGrow: 1 }}>
                      {story.subtitle}
                    </p>
                    <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#b83200' }}>
                      {story.videoUrl ? 'Watch Video & Read →' : 'Read Story & Quiz →'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Old Testament Stories */}
          <div style={{ marginBottom: '44px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.65rem', color: '#5f7a3d' }}>
                🌿 Great Adventures (Old Testament)
              </h2>
              <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>
                {otStories.length} classic stories
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
                gap: '20px',
              }}
            >
              {otStories.map((story) => (
                <Link key={story.slug} href={`/stories/${story.slug}`} className="story-grid-card">
                  <div
                    style={{
                      height: '112px',
                      backgroundColor: story.paperTint,
                      borderBottom: '1.5px dashed #e6dcc8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                    }}
                  >
                    <span style={{ fontSize: '2.6rem' }} aria-hidden="true">
                      {story.emoji}
                    </span>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: story.accentColor,
                        backgroundColor: '#ffffff',
                        border: `1.5px solid ${story.accentColor}`,
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {story.reference}
                    </span>
                  </div>

                  <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: story.accentColor, marginBottom: '4px' }}>
                      {story.topicTag}
                    </span>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.22rem', color: '#1e293b' }}>
                      {story.title}
                    </h3>
                    <p style={{ margin: '0 0 14px 0', fontSize: '0.9rem', color: '#475569', flexGrow: 1 }}>
                      {story.subtitle}
                    </p>
                    <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#5f7a3d' }}>
                      Read Story &amp; Quiz &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Parent & Sunday School Promise */}
        <section
          className="sketch-card"
          style={{
            padding: '26px 30px',
            backgroundColor: '#f2f7ec',
            borderColor: '#c9dcba',
          }}
        >
          <h2 style={{ margin: '0 0 8px 0', fontSize: '1.35rem', color: '#1e293b' }}>
            💚 Built for Parents, Families &amp; Sunday Schools
          </h2>
          <p style={{ margin: '0 0 16px 0', color: '#334155', fontSize: '0.96rem' }}>
            Every story includes a quiet collapsible <strong>For Grown-Ups &amp; Leaders</strong> drawer with age-appropriate discussion questions, a one-click <strong>A4 Printable Sheet</strong>, and a direct link to the full adult Bible study on <strong>root-to-fruit.faith</strong>.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #d7e6c9', borderRadius: '10px', padding: '12px 14px' }}>
              <strong style={{ display: 'block', color: '#465e29', fontSize: '0.9rem', marginBottom: '3px' }}>
                1. Watch or Read Together
              </strong>
              <span style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
                Play the short Living Sketchbook episode or read the plain-English story aloud (2–3 minutes).
              </span>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #d7e6c9', borderRadius: '10px', padding: '12px 14px' }}>
              <strong style={{ display: 'block', color: '#465e29', fontSize: '0.9rem', marginBottom: '3px' }}>
                2. Chat &amp; Play Olive’s Quiz
              </strong>
              <span style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
                Talk over the taped Big Takeaway, try the 3-question quiz, and peek inside the Grown-Ups drawer for age 4–7 &amp; 8–11 questions.
              </span>
            </div>
            <div style={{ backgroundColor: '#ffffff', border: '1.5px solid #d7e6c9', borderRadius: '10px', padding: '12px 14px' }}>
              <strong style={{ display: 'block', color: '#465e29', fontSize: '0.9rem', marginBottom: '3px' }}>
                3. Pray &amp; Try the Activity
              </strong>
              <span style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
                Finish with the short kids’ prayer and a simple hands-on craft or family action step (or print the A4 sheet).
              </span>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569' }}>
            Zero adverts · Zero comments · Zero user accounts · Zero tracking cookies · Completely free forever.
          </p>
        </section>
      </div>
    </main>
  );
}
