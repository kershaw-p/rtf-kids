'use client';

import React, { useState } from 'react';
import type { QuizQuestion } from '../data/stories';

interface OliveQuizProps {
  questions: QuizQuestion[];
}

export default function OliveQuiz({ questions }: OliveQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const correctCount = questions.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.correctIndex ? 1 : 0),
    0
  );
  const allAnsweredCorrectly = correctCount === questions.length;

  return (
    <section
      aria-labelledby="olive-quiz-heading"
      className="sketch-card no-print"
      style={{ padding: '26px 28px', marginBottom: '28px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <img
          src={allAnsweredCorrectly ? '/images/olive-yay.jpg' : '/images/olive-hm.jpg'}
          alt={allAnsweredCorrectly ? 'Olive cheering YAY!' : 'Olive thinking HM?'}
          width={64}
          height={64}
          style={{
            borderRadius: '14px',
            objectFit: 'cover',
            border: '2px solid #5f7a3d',
            backgroundColor: '#faf6ec',
          }}
        />
        <div>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
              color: '#5f7a3d',
            }}
          >
            Fun Check-In · Zero Scores Stored
          </span>
          <h2 id="olive-quiz-heading" style={{ margin: '2px 0 0 0', fontSize: '1.45rem', color: '#1e293b' }}>
            Olive’s Quick Quiz ({correctCount}/{questions.length})
          </h2>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '18px' }}>
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const isCorrect = picked === q.correctIndex;
          const hasPicked = picked !== undefined;

          return (
            <div
              key={qIdx}
              style={{
                backgroundColor: '#faf6ec',
                border: '1.5px solid #e6dcc8',
                borderRadius: '14px',
                padding: '16px 18px',
              }}
            >
              <p style={{ margin: '0 0 12px 0', fontWeight: 800, fontSize: '1rem', color: '#1e293b' }}>
                {qIdx + 1}. {q.question}
              </p>

              <div style={{ display: 'grid', gap: '8px' }}>
                {q.options.map((opt, oIdx) => {
                  const selected = picked === oIdx;
                  const rightOption = selected && isCorrect;
                  const wrongOption = selected && !isCorrect;

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      style={{
                        textAlign: 'left',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        border: rightOption
                          ? '2px solid #15803d'
                          : wrongOption
                          ? '2px solid #b83200'
                          : '1.5px solid #d6cbb5',
                        backgroundColor: rightOption
                          ? '#ecfdf5'
                          : wrongOption
                          ? '#fff4e6'
                          : '#ffffff',
                        color: '#1e293b',
                        fontWeight: selected ? 800 : 600,
                        fontSize: '0.94rem',
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  style={{
                    marginTop: '10px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    backgroundColor: isCorrect ? '#ecfdf5' : '#fff7ed',
                    color: isCorrect ? '#166534' : '#9a3412',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                  }}
                >
                  {isCorrect
                    ? q.oliveReply
                    : 'HM? Not quite that one — have another friendly go!'}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allAnsweredCorrectly && (
        <div
          style={{
            marginTop: '18px',
            padding: '14px 18px',
            borderRadius: '12px',
            backgroundColor: '#fff3b0',
            border: '1.5px solid #ead982',
            fontFamily: 'var(--font-fredoka), sans-serif',
            fontSize: '1.1rem',
            color: '#1e293b',
            textAlign: 'center',
          }}
        >
          🎉 Brilliant job! Olive says: YAY! You nailed every single question!
        </div>
      )}
    </section>
  );
}
