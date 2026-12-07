'use client';

import { useState } from 'react';

interface VocabCard {
  word: string;
  phonetic?: string;
  partOfSpeech?: string;
  definition: string;
  example?: string;
  translation?: string;
}

interface VocabularyContent {
  title?: string;
  cards: VocabCard[];
}

function FlipCard({ card, index }: { card: VocabCard; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative h-52 w-full cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className="relative h-full w-full transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front — Word */}
        <div
 className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-brand/40 bg-gradient-to-br from-sky-soft to-white p-5 text-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
 <span className="mb-2 text-xs text-ink-soft">Card {index + 1} · Tap to reveal</span>
 <p className="mb-1 text-2xl font-bold text-ink">{card.word}</p>
          {card.phonetic && (
 <p className="mb-2 text-sm text-brand">{card.phonetic}</p>
          )}
          {card.partOfSpeech && (
 <span className="rounded-full bg-brand/10 px-3 py-0.5 text-xs font-medium text-brand ring-1 ring-brand/30">
              {card.partOfSpeech}
            </span>
          )}
        </div>

        {/* Back — Definition */}
        <div
 className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-mint/40 bg-gradient-to-br from-mint-soft to-white p-5 text-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
 <p className="text-sm leading-relaxed text-ink">{card.definition}</p>
          {card.example && (
 <div className="rounded-2xl border border-line bg-white px-4 py-2.5">
 <p className="text-xs italic text-ink-soft">"{card.example}"</p>
            </div>
          )}
          {card.translation && (
 <p className="text-xs text-[#1f6b24]">{card.translation}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function VocabularyContent({ content }: { content: VocabularyContent }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cards = content.cards ?? [];

  if (cards.length === 0) {
    return (
 <div className="rounded-3xl border border-line bg-ice py-12 text-center text-ink-soft">
        No vocabulary cards available.
      </div>
    );
  }

  const current = cards[currentIndex];

  return (
 <div className="rounded-3xl border border-line bg-ice p-6 md:p-8">
      {content.title && (
 <h3 className="mb-5 text-lg font-semibold text-ink">{content.title}</h3>
      )}

      {/* Progress dots */}
      <div className="mb-5 flex items-center justify-center gap-1.5">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentIndex ? 'w-6 bg-brand' : 'w-1.5 bg-sky-soft hover:bg-brand/40'
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <FlipCard key={currentIndex} card={current} index={currentIndex} />

      {/* Navigation */}
      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
 className="flex items-center gap-1.5 rounded-2xl border border-line px-4 py-2 text-sm text-ink-soft transition-all hover:border-line hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>

 <span className="text-xs text-ink-soft">
          {currentIndex + 1} / {cards.length}
        </span>

        <button
          onClick={() => setCurrentIndex((i) => Math.min(cards.length - 1, i + 1))}
          disabled={currentIndex === cards.length - 1}
 className="flex items-center gap-1.5 rounded-2xl border border-line px-4 py-2 text-sm text-ink-soft transition-all hover:border-line hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
