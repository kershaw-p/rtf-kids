import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { KIDS_STORIES, getStoryBySlug } from '../../../data/stories';
import OliveQuiz from '../../../components/OliveQuiz';
import PrintSheetButton from '../../../components/PrintSheetButton';

export function generateStaticParams() {
  return KIDS_STORIES.map((story) => ({ slug: story.slug }));
}

function toIsoDuration(mmss?: string): string {
  if (!mmss) return 'PT1M';
  const parts = mmss.split(':').map((n) => Number(n));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    const [mins, secs] = parts;
    return `PT${mins > 0 ? `${mins}M` : ''}${secs > 0 || mins === 0 ? `${secs}S` : ''}`;
  }
  return 'PT1M';
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: 'Story Not Found | Root to Fruit Kids' };

  const mediaFormat = story.videoUrl ? 'Free Video, Quiz & Activity' : 'Free Story, Quiz & Activity';
  const seoTitle = `${story.reference} Bible Story for Kids: ${story.title} (${mediaFormat}) | Root to Fruit Kids`;

  return {
    title: seoTitle,
    description: `${story.subtitle} Free, ad-free Bible story for ages 4–11 with memory verse, Olive’s fun quiz, kids’ prayer, and printable Sunday-school sheet.`,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: {
      title: `${story.reference} Bible Story for Kids: ${story.title} | Root to Fruit Kids`,
      description: story.subtitle,
      url: `https://kids.root-to-fruit.faith/stories/${story.slug}`,
      ...(story.posterImage
        ? {
            images: [
              {
                url: story.posterImage,
                width: 1280,
                height: 720,
                alt: `${story.reference} Bible story for kids: ${story.title} — Living Sketchbook illustration`,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const currentIdx = KIDS_STORIES.findIndex((s) => s.slug === story.slug);
  const prevStory = currentIdx > 0 ? KIDS_STORIES[currentIdx - 1] : null;
  const nextStory = currentIdx < KIDS_STORIES.length - 1 ? KIDS_STORIES[currentIdx + 1] : null;
  const adultStudyUrl = `https://root-to-fruit.faith/bible/${story.bookSlug}/${story.chapter}`;
  const pageUrl = `https://kids.root-to-fruit.faith/stories/${story.slug}`;
  const fullTranscript = [
    ...story.storyParagraphs,
    `Big Takeaway: ${story.bigTakeaway}`,
  ].join(' ');

  const structuredData: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Root to Fruit Kids',
          item: 'https://kids.root-to-fruit.faith',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: `${story.reference}: ${story.title}`,
          item: pageUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: `${story.reference} Bible Story for Kids: ${story.title}`,
      description: story.subtitle,
      url: pageUrl,
      inLanguage: 'en-GB',
      isAccessibleForFree: true,
      isFamilyFriendly: true,
      educationalLevel: 'Ages 4–11',
      learningResourceType: story.videoUrl
        ? ['Animated Video', 'Bible Story', 'Quiz', 'Printable Activity']
        : ['Bible Story', 'Quiz', 'Printable Activity'],
      teaches: story.bigTakeaway,
      about: [story.reference, story.topicTag, 'Children’s Bible Study'],
      publisher: {
        '@type': 'Organization',
        name: 'Root to Fruit Bible Study',
        url: 'https://root-to-fruit.faith',
      },
      isBasedOn: adultStudyUrl,
      hasPart: {
        '@type': 'Quiz',
        name: `Olive’s Quick Quiz: ${story.title}`,
        about: story.reference,
        hasPart: story.quiz.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: q.options[q.correctIndex],
          },
        })),
      },
    },
  ];

  if (story.videoUrl) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: `${story.reference} Bible Story for Kids: ${story.title}`,
      description: `${story.subtitle} Big Takeaway: ${story.bigTakeaway}`,
      thumbnailUrl: story.posterImage
        ? [`https://kids.root-to-fruit.faith${story.posterImage}`]
        : ['https://kids.root-to-fruit.faith/images/mark-10-poster.jpg'],
      uploadDate: story.uploadDate || '2026-12-20',
      duration: toIsoDuration(story.videoDuration),
      contentUrl: story.videoUrl,
      embedUrl: pageUrl,
      inLanguage: 'en-GB',
      isFamilyFriendly: true,
      transcript: fullTranscript,
      publisher: {
        '@type': 'Organization',
        name: 'Root to Fruit Kids',
        url: 'https://kids.root-to-fruit.faith',
      },
    });
  }

  return (
    <main style={{ paddingTop: '24px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container" style={{ maxWidth: '840px' }}>
        {/* Back Breadcrumb */}
        <div className="no-print" style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <Link href="/#stories" style={{ fontSize: '0.9rem', fontWeight: 700, color: '#3d7a8a', textDecoration: 'none' }}>
            &larr; All 15 Bible Stories
          </Link>
          <PrintSheetButton />
        </div>

        {/* Story Title Header */}
        <header className="sketch-card" style={{ padding: '26px 28px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
            <span
              style={{
                backgroundColor: story.paperTint,
                color: story.accentColor,
                border: `1.5px solid ${story.accentColor}`,
                borderRadius: '999px',
                padding: '3px 12px',
                fontSize: '0.8rem',
                fontWeight: 800,
              }}
            >
              {story.emoji} {story.reference}
            </span>
            <span
              style={{
                backgroundColor: '#f1f5f9',
                color: '#475569',
                borderRadius: '999px',
                padding: '3px 12px',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              {story.topicTag}
            </span>
          </div>
          <h1 style={{ margin: '0 0 10px 0', fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', color: '#1e293b' }}>
            {story.title}
          </h1>
          <p style={{ margin: 0, fontSize: '1.05rem', color: '#475569' }}>{story.subtitle}</p>
        </header>

        {/* Cookie-Free HD Video Player (when episode video is ready) */}
        {story.videoUrl ? (
          <section className="sketch-card no-print" style={{ padding: '18px', marginBottom: '26px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#b83200', marginBottom: '10px' }}>
              🎬 Watch the Living Sketchbook Episode ({story.videoDuration}) — Ad-Free &amp; Cookie-Free
            </div>
            <video
              controls
              preload="metadata"
              playsInline
              poster={story.posterImage}
              aria-label={`${story.reference} animated Bible story for kids: ${story.title}`}
              style={{
                width: '100%',
                borderRadius: '12px',
                backgroundColor: '#1e293b',
                display: 'block',
              }}
            >
              <source src={story.videoUrl} type="video/mp4" />
              {story.captionsUrl && (
                <track
                  kind="captions"
                  src={story.captionsUrl}
                  srcLang="en-GB"
                  label="English captions"
                  default
                />
              )}
              Your browser does not support video playback.
            </video>
            <details style={{ marginTop: '12px', fontSize: '0.9rem', color: '#334155' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#3d7a8a', userSelect: 'none' }}>
                📄 Read Video Transcript (for muted viewing &amp; accessibility)
              </summary>
              <div style={{ marginTop: '10px', padding: '12px 14px', backgroundColor: '#faf6ec', borderRadius: '8px', lineHeight: 1.7, display: 'grid', gap: '8px' }}>
                {story.storyParagraphs.map((para, idx) => (
                  <p key={idx} style={{ margin: 0 }}>{para}</p>
                ))}
                <p style={{ margin: 0, fontWeight: 700 }}>Big Takeaway: {story.bigTakeaway}</p>
              </div>
            </details>
          </section>
        ) : story.posterImage ? (
          <section className="sketch-card" style={{ padding: '14px', marginBottom: '26px' }}>
            <img
              src={story.posterImage}
              alt={`${story.reference} Bible story for kids: ${story.title} — Living Sketchbook illustration`}
              style={{ width: '100%', borderRadius: '12px', display: 'block' }}
            />
          </section>
        ) : null}

        {/* Big Takeaway Sticky Note */}
        <section className="sticky-note" style={{ marginBottom: '28px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.9px', color: '#854d0e', marginBottom: '4px' }}>
            📌 Big Takeaway
          </div>
          <p style={{ margin: 0, fontFamily: 'var(--font-fredoka), sans-serif', fontSize: '1.3rem', color: '#1e293b' }}>
            “{story.bigTakeaway}”
          </p>
        </section>

        {/* Story Retelling */}
        <article className="sketch-card" style={{ padding: '28px 30px', marginBottom: '28px' }}>
          <h2 style={{ margin: '0 0 16px 0', fontSize: '1.45rem', color: story.accentColor }}>
            The Story
          </h2>
          <div style={{ display: 'grid', gap: '14px', fontSize: '1.08rem', color: '#1e293b', lineHeight: 1.8 }}>
            {story.storyParagraphs.map((para, idx) => (
              <p key={idx} style={{ margin: 0 }}>
                {para}
              </p>
            ))}
          </div>
        </article>

        {/* Memory Verse */}
        <section
          className="sketch-card"
          style={{
            padding: '24px 28px',
            marginBottom: '28px',
            backgroundColor: story.paperTint,
            borderColor: story.accentColor,
          }}
        >
          <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: story.accentColor, marginBottom: '6px' }}>
            ⭐ Memory Verse · {story.memoryVerse.reference}
          </div>
          <p style={{ margin: '0 0 8px 0', fontFamily: 'var(--font-fredoka), sans-serif', fontSize: '1.22rem', color: '#1e293b' }}>
            “{story.memoryVerse.kidFriendly}”
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', fontStyle: 'italic' }}>
            KJV: “{story.memoryVerse.kjv}” — {story.memoryVerse.reference}
          </p>
        </section>

        {/* Interactive Olive Quiz */}
        <OliveQuiz questions={story.quiz} />

        {/* Short Prayer + Fun Activity */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
            marginBottom: '28px',
          }}
        >
          <section className="sketch-card" style={{ padding: '22px 24px' }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', color: '#3d7a8a' }}>
              🙏 A Short Prayer
            </h2>
            <p style={{ margin: 0, fontSize: '0.98rem', color: '#1e293b', lineHeight: 1.7 }}>
              {story.kidsPrayer}
            </p>
          </section>

          <section className="sketch-card" style={{ padding: '22px 24px' }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', color: '#5f7a3d' }}>
              🎨 Try This Activity!
            </h2>
            <p style={{ margin: 0, fontSize: '0.98rem', color: '#1e293b', lineHeight: 1.7 }}>
              {story.activityIdea}
            </p>
          </section>
        </div>

        {/* Quiet Collapsible Drawer for Grown-Ups & Sunday-School Leaders */}
        <details
          className="sketch-card"
          style={{
            padding: '20px 24px',
            marginBottom: '32px',
            backgroundColor: '#f8fafc',
            borderColor: '#cbd5e1',
          }}
        >
          <summary
            style={{
              cursor: 'pointer',
              fontFamily: 'var(--font-fredoka), sans-serif',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#334155',
              userSelect: 'none',
            }}
          >
            👨‍👩‍👧‍👦 For Grown-Ups &amp; Sunday-School Leaders (Context &amp; Discussion Questions)
          </summary>
          <div style={{ marginTop: '16px', display: 'grid', gap: '12px', fontSize: '0.94rem', color: '#334155', lineHeight: 1.7 }}>
            <p style={{ margin: 0 }}>
              <strong>Quick Context:</strong> {story.leaderDrawer.quickContext}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Question for Ages 4–7:</strong> {story.leaderDrawer.questionYounger}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Question for Ages 8–11:</strong> {story.leaderDrawer.questionOlder}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Family Action Step:</strong> {story.leaderDrawer.actionStep}
            </p>
            <p className="no-print" style={{ margin: '6px 0 0 0' }}>
              <a
                href={adultStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#b83200', fontWeight: 800, textDecoration: 'underline' }}
              >
                Read the full adult KJV &amp; plain-English study of {story.reference.split(':')[0]} on root-to-fruit.faith &rarr;
              </a>
            </p>
          </div>
        </details>

        {/* Next / Previous Story Navigation */}
        <nav
          className="no-print"
          aria-label="Story navigation"
          style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}
        >
          {prevStory ? (
            <Link href={`/stories/${prevStory.slug}`} className="btn-secondary">
              &larr; {prevStory.title}
            </Link>
          ) : (
            <span />
          )}
          {nextStory && (
            <Link href={`/stories/${nextStory.slug}`} className="btn-primary">
              Next: {nextStory.title} &rarr;
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
