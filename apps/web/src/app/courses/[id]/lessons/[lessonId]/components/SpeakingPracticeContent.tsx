'use client';

import { useState } from 'react';
import { useAudioRecorder } from '@/hooks/useAudioRecorder';
import { AudioWaveform } from '@/components/AudioWaveform';
import { submitAudioAssessment, type SpeakingAssessmentResponse } from '@/lib/assessments';
import { AssessmentResultCard } from './AssessmentResultCard';

interface SpeakingPracticeContentProps {
  content: {
    prompt?: string;
    sentence?: string;
    topic?: string;
    hint?: string;
    expectedText?: string;
    [key: string]: any;
  };
  lessonId: string;
  onPassed?: () => void;
}

export function SpeakingPracticeContent({
  content,
  lessonId,
  onPassed,
}: SpeakingPracticeContentProps) {
  const {
    status,
    duration,
    audioBlob,
    audioUrl,
    error: recorderError,
    startRecording,
    stopRecording,
    resetRecording,
    analyserNode,
  } = useAudioRecorder();

  const [submitting, setSubmitting] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<SpeakingAssessmentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const targetText = content.expectedText || content.sentence || content.prompt || 'Practice speaking clearly and at a natural pace.';
  const topic = content.topic || 'Speaking Practice';
  const hint = content.hint;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (!audioBlob) return;

    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');
      if (targetText) {
        formData.append('expectedText', targetText);
      }
      if (lessonId) {
        formData.append('lessonId', lessonId);
      }

      const result = await submitAudioAssessment(formData);
      setAssessmentResult(result);

      if (result.overallScore >= 60) {
        onPassed?.();
      }
    } catch (err: any) {
      setError(err.message || 'Could not analyze speaking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setAssessmentResult(null);
    resetRecording();
    setError(null);
  };

  // If assessment result is available, render the result card
  if (assessmentResult) {
    return (
      <AssessmentResultCard
        assessment={assessmentResult}
        onRetry={handleRetry}
      />
    );
  }

  return (
 <div className="w-full space-y-6 rounded-3xl border border-line bg-white p-6 shadow-xl ">
      {/* Speaking Exercise Header */}
      <div>
        <div className="flex items-center gap-2">
 <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            🎙️ {topic}
          </span>
 <span className="text-xs text-ink-soft">Phase 4 AI Assessment Engine</span>
        </div>
 <h2 className="mt-3 text-lg font-bold text-ink">Read Aloud or Answer the Prompt:</h2>
 <div className="mt-3 rounded-2xl border border-brand/40 bg-sky-soft p-5">
 <p className="text-base font-medium leading-relaxed text-brand sm:text-lg">
            &ldquo;{targetText}&rdquo;
          </p>
          {hint && (
 <p className="mt-2 text-xs italic text-ink-soft">
              💡 Tip: {hint}
            </p>
          )}
        </div>
      </div>

      {/* Errors display */}
      {(error || recorderError) && (
 <div className="flex items-center gap-3 rounded-2xl border border-danger/30 bg-danger-soft p-4 text-xs text-danger">
 <svg className="h-5 w-5 flex-shrink-0 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>{error || recorderError}</p>
        </div>
      )}

      {/* Recording Studio Panel */}
 <div className="flex flex-col items-center justify-center gap-6 rounded-3xl border border-line bg-white py-8 px-4 text-center">
        {/* Animated Waveform Visualizer */}
        <AudioWaveform
          analyserNode={analyserNode}
          isRecording={status === 'recording'}
          className="w-full max-w-md"
        />

        {/* Timer display */}
        <div className="flex items-center gap-2 text-sm font-mono font-semibold">
          {status === 'recording' && (
            <span className="flex h-2.5 w-2.5 animate-pulse rounded-full bg-coral" />
          )}
 <span className={status === 'recording' ? 'text-danger font-bold' : 'text-ink-soft'}>
            {formatTime(duration)}
          </span>
          {status === 'recording' && (
 <span className="text-xs font-sans text-danger uppercase tracking-widest font-bold">
              Recording...
            </span>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {status === 'idle' && (
            <button
              onClick={startRecording}
 className="flex items-center gap-2.5 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand hover:scale-105 active:scale-95"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Start Recording
            </button>
          )}

          {status === 'recording' && (
            <button
              onClick={stopRecording}
              className="flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/30 transition hover:bg-coral hover:scale-105 active:scale-95"
            >
              <span className="h-3 w-3 rounded-sm bg-white" />
              Stop Recording
            </button>
          )}

          {status === 'stopped' && (
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              {audioUrl && (
                <audio controls src={audioUrl} className="h-10 rounded-lg max-w-xs" />
              )}
              <div className="flex items-center gap-2">
                <button
                  onClick={resetRecording}
                  disabled={submitting}
 className="rounded-2xl border border-line bg-ice px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-sky-soft hover:text-ink disabled:opacity-50"
                >
                  Re-record
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
 className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky to-brand px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-brand/20 transition hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
 <svg className="h-4 w-4 animate-spin text-ink" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <span>Submit for Assessment</span>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {submitting && (
 <div className="flex items-center gap-2 text-xs text-brand animate-pulse">
            <span>Evaluating Pronunciation, Fluency, Grammar, Vocabulary & Coherence...</span>
          </div>
        )}
      </div>
    </div>
  );
}
