'use client';

import { useState } from 'react';

interface QuizOption {
  id: string;
  text: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctId: string;
  explanation?: string;
}

interface QuizContent {
  title?: string;
  questions: QuizQuestion[];
}

function QuestionCard({
  question,
  index,
  total,
  onAnswer,
}: {
  question: QuizQuestion;
  index: number;
  total: number;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const answered = selected !== null;

  function handleSelect(optionId: string) {
    if (answered) return;
    setSelected(optionId);
    onAnswer(optionId === question.correctId);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
 <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-brand/20 text-xs font-bold text-brand ring-1 ring-brand/30">
          {index + 1}
        </span>
 <p className="text-base font-medium leading-relaxed text-ink">{question.question}</p>
      </div>

      <div className="grid gap-2">
        {question.options.map((opt) => {
          const isSelected = selected === opt.id;
          const isCorrect = opt.id === question.correctId;

          let cls =
            'group flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm transition-all duration-200';

          if (!answered) {
            cls +=
              ' border-line bg-ice text-ink hover:border-brand/40 hover:bg-ice hover:text-ink';
          } else if (isCorrect) {
            cls += ' border-mint/40 bg-mint-soft text-[#1f6b24] cursor-default';
          } else if (isSelected && !isCorrect) {
            cls += ' border-danger/30 bg-danger-soft text-danger cursor-default';
          } else {
            cls += ' border-line bg-ice text-ink-soft cursor-default';
          }

          return (
            <button key={opt.id} className={cls} onClick={() => handleSelect(opt.id)}>
              <span
                className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  answered && isCorrect
                    ? 'border-mint/40 bg-mint-soft text-[#1f6b24]'
                    : answered && isSelected && !isCorrect
                      ? 'border-danger/30 bg-danger-soft text-danger'
                      : 'border-current'
                }`}
              >
                {answered && isCorrect ? '✓' : answered && isSelected ? '✗' : opt.id.toUpperCase()}
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>

      {answered && question.explanation && (
 <div className="mt-3 flex items-start gap-2.5 rounded-full border border-brand/40 bg-brand/5 px-4 py-3">
 <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
 <p className="text-sm text-brand leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function QuizContent({ content }: { content: QuizContent }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = content.questions ?? [];

  if (questions.length === 0) {
    return (
 <div className="rounded-3xl border border-line bg-ice py-12 text-center text-ink-soft">
        No quiz questions available.
      </div>
    );
  }

  function handleAnswer(correct: boolean) {
    const next = [...answers, correct];
    setAnswers(next);

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((q) => q + 1);
      } else {
        setFinished(true);
      }
    }, 1200);
  }

  const score = answers.filter(Boolean).length;
  const pct = Math.round((score / questions.length) * 100);

  return (
 <div className="rounded-3xl border border-line bg-ice p-6 md:p-8">
      {content.title && (
 <h3 className="mb-1 text-lg font-semibold text-ink">{content.title}</h3>
      )}

      {!finished ? (
        <>
          {/* Progress bar */}
          <div className="mb-6 flex items-center gap-3">
 <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sky-soft">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky to-brand transition-all duration-500"
                style={{ width: `${((currentQ) / questions.length) * 100}%` }}
              />
            </div>
 <span className="flex-shrink-0 text-xs text-ink-soft">
              {currentQ + 1}/{questions.length}
            </span>
          </div>

          <QuestionCard
            key={currentQ}
            question={questions[currentQ]}
            index={currentQ}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        </>
      ) : (
        /* Results */
        <div className="flex flex-col items-center py-6 text-center">
          <div
            className={`mb-4 flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold ring-4 ${
              pct >= 80
                ? 'bg-mint-soft text-[#1f6b24] ring-current/20'
                : pct >= 60
                  ? 'bg-sun-soft/70 text-[#8a5a00] ring-current/20'
                  : 'bg-danger-soft text-danger ring-current/20'
            }`}
          >
            {pct}%
          </div>
 <h4 className="mb-1 text-xl font-semibold text-ink">
            {pct >= 80 ? '🎉 Excellent work!' : pct >= 60 ? '👍 Good job!' : '💪 Keep practicing!'}
          </h4>
 <p className="mb-6 text-sm text-ink-soft">
            You got {score} out of {questions.length} questions correct.
          </p>
          <button
            onClick={() => {
              setCurrentQ(0);
              setAnswers([]);
              setFinished(false);
            }}
 className="rounded-2xl border border-line px-5 py-2.5 text-sm font-medium text-ink transition-all hover:border-brand/40 hover:text-brand"
          >
            Retry Quiz
          </button>
        </div>
      )}
    </div>
  );
}
