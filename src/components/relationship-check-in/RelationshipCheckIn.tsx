import React, { useEffect, useMemo, useState } from 'react';
import {
  ANSWER_SCALE,
  AnswerOption,
  DOMAIN_COPY,
  QUESTIONS,
  CheckInQuestion
} from '../../relationship-check-in/questions';
import { getCheckInResults } from '../../relationship-check-in/scoring';

const STORAGE_KEY = 'relationship-check-in:v1';

interface StoredState {
  answers: Record<string, AnswerOption | undefined>;
  persist: boolean;
}

function loadStored(): StoredState {
  if (typeof window === 'undefined') return { answers: {}, persist: false };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: {}, persist: false };
    const parsed = JSON.parse(raw) as StoredState;
    return {
      answers: parsed.answers || {},
      persist: Boolean(parsed.persist)
    };
  } catch {
    return { answers: {}, persist: false };
  }
}

function saveStored(state: StoredState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage failures silently
  }
}

const RelationshipCheckIn: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, AnswerOption | undefined>>({});
  const [persist, setPersist] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalQuestions = QUESTIONS.length;

  useEffect(() => {
    const stored = loadStored();
    setAnswers(stored.answers);
    setPersist(stored.persist);
  }, []);

  useEffect(() => {
    if (persist) {
      saveStored({ answers, persist });
    }
  }, [answers, persist]);

  const currentQuestion = QUESTIONS[currentIndex];

  const results = useMemo(() => getCheckInResults(answers), [answers]);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v && v !== 'skip').length,
    [answers]
  );

  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleAnswer = (questionId: string, value: AnswerOption) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const goNext = () => {
    setCurrentIndex((idx) => Math.min(totalQuestions - 1, idx + 1));
  };

  const goBack = () => {
    setCurrentIndex((idx) => Math.max(0, idx - 1));
  };

  const skipQuestion = () => {
    handleAnswer(currentQuestion.id, 'skip');
    goNext();
  };

  const clearAnswers = () => {
    setAnswers({});
    setCurrentIndex(0);
    saveStored({ answers: {}, persist });
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(results.summaryText);
      alert('Summary copied (no personal responses included).');
    } catch {
      alert('Copy failed. You can highlight and copy the summary instead.');
    }
  };

  const onPrint = () => {
    window.print();
  };

  const domainBadge = (question: CheckInQuestion) => {
    const copy = DOMAIN_COPY[question.domain];
    return (
      <span className={`badge badge-${question.domain}`}>
        {copy.label}
      </span>
    );
  };

  return (
    <section className="checkin">
      <div className="checkin-top">
        <div className="meta-row" aria-live="polite">
          <span className="meta">Question {currentIndex + 1} of {totalQuestions}</span>
          <span className="meta">Estimated time: 3–5 minutes</span>
        </div>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="question-card">
        <div className="question-header">
          {domainBadge(currentQuestion)}
          <p className="helper">You can answer or choose “Prefer not to answer.” Nothing is saved unless you opt in.</p>
        </div>
        <fieldset>
          <legend>{currentQuestion.prompt}</legend>
          {currentQuestion.helperText && <p className="helper-text">{currentQuestion.helperText}</p>}
          <div className="options" role="radiogroup" aria-label={`Options for ${currentQuestion.prompt}`}>
            {ANSWER_SCALE.map((option) => (
              <label key={option.value} className="option">
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option.value}
                  checked={answers[currentQuestion.id] === option.value}
                  onChange={() => handleAnswer(currentQuestion.id, option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
            <label className="option option-skip">
              <input
                type="radio"
                name={currentQuestion.id}
                value="skip"
                checked={answers[currentQuestion.id] === 'skip'}
                onChange={() => handleAnswer(currentQuestion.id, 'skip')}
              />
              <span>Prefer not to answer</span>
            </label>
          </div>
        </fieldset>

        <div className="nav-row">
          <button className="btn btn-secondary" onClick={goBack} disabled={currentIndex === 0}>
            Back
          </button>
          <div className="nav-actions">
            <button className="btn btn-ghost" type="button" onClick={skipQuestion}>
              Skip this question
            </button>
            <button className="btn btn-primary" type="button" onClick={goNext}>
              {currentIndex === totalQuestions - 1 ? 'See results' : 'Next question'}
            </button>
          </div>
        </div>

        <div className="privacy-row">
          <label className="toggle">
            <input
              type="checkbox"
              checked={persist}
              onChange={(e) => setPersist(e.target.checked)}
            />
            <span>
              Save progress on this device (local only). Nothing is sent anywhere. Clear anytime.
            </span>
          </label>
          <button className="btn btn-ghost" type="button" onClick={clearAnswers}>
            Clear my answers
          </button>
        </div>
      </div>

      <div className="results">
        <header className="results-header">
          <div>
            <h3>Results (pattern-based, not a diagnosis)</h3>
            <p className="helper">
              Higher scores mean more strain in that domain. Insights suggest next steps; they do not label anyone.
            </p>
          </div>
          <div className="result-actions no-print">
            <button className="btn btn-secondary" onClick={copySummary}>Copy summary</button>
            <button className="btn btn-secondary" onClick={onPrint}>Print</button>
          </div>
        </header>

        <div className="domain-grid">
          {results.domainScores.map((d) => (
            <div key={d.domain} className="domain-card">
              <div className="domain-top">
                <span className={`badge badge-${d.domain}`}>{d.label}</span>
                <span className="score">{d.score === null ? '—' : `${d.score}/100`}</span>
              </div>
              <p className="domain-desc">{DOMAIN_COPY[d.domain].description}</p>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${d.score ?? 0}%` }} />
              </div>
              <p className="answered">Answered {d.answered} of {d.total}</p>
            </div>
          ))}
        </div>

        <div className="insights">
          <h4>What this might mean</h4>
          <div className="insight-grid">
            {results.insights.map((insight) => (
              <div key={insight.id} className={`insight-card ${insight.severity}`}>
                <div className="insight-top">
                  <span className="dot" aria-hidden="true" />
                  <p className="insight-title">{insight.title}</p>
                </div>
                <p className="insight-copy">{insight.summary}</p>
                {insight.safetyCallout && (
                  <div className="safety-callout" role="note">
                    If you feel unsafe or fear escalation, prioritize safety planning and support.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="next-steps">
          <h4>What you can do next</h4>
          <div className="next-grid">
            <a className="next-card" href="/tools/de-escalation">De-escalation</a>
            <a className="next-card" href="/tools/boundaries">Boundaries</a>
            <a className="next-card" href="/tools/documentation">Documentation</a>
            <a className="next-card" href="/tools/digital-safety">Digital Safety</a>
          </div>
          <p className="helper">These are educational resources, not therapy, legal advice, or crisis intervention.</p>
        </div>
      </div>

      <style jsx>{`
        .checkin {
          display: grid;
          gap: 1.5rem;
          margin-top: 1rem;
          color: #1f2f2a;
          font-size: 1rem;
          line-height: 1.6;
        }

        .checkin p,
        .checkin li,
        .checkin label,
        .checkin span {
          font-size: 1rem;
          line-height: 1.6;
          color: #1f2f2a;
        }

        .checkin-top {
          background: linear-gradient(135deg, #f0f4f2 0%, #e8f0eb 100%);
          border: 1px solid #d9e4dd;
          border-radius: 14px;
          padding: 1rem 1.25rem;
        }

        .meta-row {
          display: flex;
          justify-content: space-between;
          gap: 0.75rem;
          font-weight: 600;
          color: #2d5a47;
          flex-wrap: wrap;
        }

        .meta {
          font-size: 1rem;
          color: #2c3e3a;
        }

        .progress {
          margin-top: 0.75rem;
          height: 10px;
          background: #e3ece6;
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2d5a47 0%, #3d7a5f 100%);
          transition: width 200ms ease;
        }

        .question-card {
          background: #ffffff;
          border: 1px solid #e0ddd8;
          border-radius: 14px;
          padding: 1.25rem;
          box-shadow: 0 8px 18px rgba(0,0,0,0.04);
          line-height: 1.6;
        }

        fieldset {
          border: none;
          padding: 0;
          margin: 0;
        }

        legend {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #1f2f2a;
          line-height: 1.4;
        }

        .helper, .helper-text {
          color: #2c3e3a;
          font-size: 1rem;
          line-height: 1.55;
          margin: 0.25rem 0 0.75rem;
        }

        .question-header {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .options {
          display: grid;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 0.85rem;
          border: 1px solid #d1cbc3;
          border-radius: 10px;
          background: #ffffff;
          color: #0f1720;
          transition: border-color 120ms ease, box-shadow 120ms ease, background 120ms ease;
        }

        .option:hover {
          border-color: #2d5a47;
          background: #f6f9f7;
        }

        .option:focus-within {
          border-color: #2d5a47;
          box-shadow: 0 0 0 3px rgba(45, 90, 71, 0.2);
          background: #f6f9f7;
        }

        .option input {
          accent-color: #2d5a47;
        }

        .option input:checked + span {
          font-weight: 700;
          color: #0b141c;
        }

        .option-skip {
          background: #f5f4f1;
          border-style: dashed;
          color: #1f2f2a;
        }

        .nav-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .nav-actions {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .btn {
          border: none;
          border-radius: 10px;
          padding: 0.65rem 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 150ms ease, color 150ms ease, border 150ms ease, box-shadow 150ms ease;
        }

        .btn-primary {
          background: #2d5a47;
          color: white;
        }
        .btn-primary:hover { background: #1d3a2f; }

        .btn-secondary {
          background: #ffffff;
          border: 1px solid #d9e4dd;
          color: #1f2f2a;
        }

        .btn-secondary:hover { border-color: #2d5a47; }

        .btn-ghost {
          background: transparent;
          color: #2d5a47;
          border: 1px dashed #d9e4dd;
        }

        .btn-primary:focus-visible,
        .btn-secondary:focus-visible,
        .btn-ghost:focus-visible,
        .next-card:focus-visible {
          outline: 2px solid #2d5a47;
          outline-offset: 2px;
          box-shadow: 0 0 0 3px rgba(45, 90, 71, 0.2);
        }

        .privacy-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1rem;
          flex-wrap: wrap;
        }

        .toggle {
          display: flex;
          gap: 0.5rem;
          align-items: center;
          font-size: 1rem;
          color: #2c3e3a;
          line-height: 1.55;
        }

        .results {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 1.25rem;
          display: grid;
          gap: 1rem;
          line-height: 1.6;
          color: #334155;
        }

        :global(.checkin h2),
        :global(.checkin h3),
        :global(.checkin h4) {
          color: #0f1720;
          font-weight: 700;
        }

        .results h3,
        .insights h4,
        .next-steps h4 {
          color: #0f1720;
          font-weight: 700;
        }

        .results p,
        .insight-title,
        .insight-copy,
        .answered,
        .domain-desc,
        .helper,
        .helper-text {
          color: #334155;
        }

        .results a {
          color: #0f1720;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .results-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .result-actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }

        .domain-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 0.75rem;
        }

        .domain-card {
          border: 1px solid #e0ddd8;
          border-radius: 12px;
          padding: 0.75rem 0.9rem;
          background: #fafafa;
          display: grid;
          gap: 0.35rem;
          line-height: 1.55;
          color: #1f2f2a;
        }

        .domain-top { display: flex; justify-content: space-between; align-items: center; }

        .score { font-weight: 700; color: #2d5a47; }

        .bar { height: 8px; background: #e3ece6; border-radius: 999px; overflow: hidden; }
        .bar-fill { height: 100%; background: linear-gradient(90deg, #c17f59 0%, #2d5a47 100%); }

        .answered { font-size: 0.95rem; color: #2c3e3a; margin: 0; }

        .domain-desc { color: #1f2f2a; line-height: 1.55; }

        .insight-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 0.75rem;
        }

        .insight-card {
          border: 1px solid #e0ddd8;
          border-radius: 12px;
          padding: 0.85rem;
          background: #fff;
          display: grid;
          gap: 0.35rem;
          line-height: 1.55;
        }

        .insight-card .insight-top { display: flex; align-items: center; gap: 0.5rem; }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: #2d5a47; }
        .insight-card.elevated .dot { background: #c17f59; }
        .insight-card.high .dot { background: #b8533e; }

        .insight-title { font-weight: 700; margin: 0; color: #1f2f2a; }
        .insight-copy { margin: 0; color: #1f2f2a; }

        .safety-callout {
          background: #e8d5d0;
          border: 1px solid #b8533e;
          border-radius: 10px;
          padding: 0.75rem;
          color: #3a211b;
          font-weight: 600;
        }

        .next-steps { display: grid; gap: 0.5rem; }
        .next-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.5rem; }
        .next-card {
          border: 1px solid #d9e4dd;
          padding: 0.75rem;
          border-radius: 10px;
          background: #f5f4f1;
          text-decoration: none;
          color: #1f2f2a;
          font-weight: 700;
        }
        .next-card:hover { border-color: #2d5a47; text-decoration: underline; }

        .badge {
          display: inline-flex;
          align-items: center;
          padding: 0.3rem 0.6rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #1f2f2a;
          background: #e6f2ec;
        }

        .badge-conflictBehavior { background: #fdf4e6; color: #8c4a12; }
        .badge-controlAutonomy { background: #f9e8e6; color: #8c2312; }
        .badge-accountabilityRepair { background: #eef2ff; color: #3b3c8c; }
        .badge-stressLoad { background: #e8f0f5; color: #2f5b7a; }

        .no-print { display: inline-flex; }

        @media (max-width: 720px) {
          .nav-row { flex-direction: column; align-items: stretch; }
          .nav-actions { width: 100%; }
          .nav-actions .btn { width: 100%; text-align: center; }
          .privacy-row { flex-direction: column; align-items: flex-start; }
          .result-actions { width: 100%; }
          .result-actions .btn { width: 100%; }
          .meta-row { flex-direction: column; align-items: flex-start; }
        }

        :global(.dark .checkin .results) {
          background: #0b1220;
          border-color: #334155;
          color: #cbd5e1;
        }

        :global(.dark .checkin h2),
        :global(.dark .checkin h3),
        :global(.dark .checkin h4),
        :global(.dark .checkin .results h3),
        :global(.dark .checkin .insights h4),
        :global(.dark .checkin .next-steps h4) {
          color: #f8fafc;
        }

        :global(.dark .checkin .helper),
        :global(.dark .checkin .helper-text),
        :global(.dark .checkin .results p),
        :global(.dark .checkin .insight-title),
        :global(.dark .checkin .insight-copy),
        :global(.dark .checkin .answered),
        :global(.dark .checkin .domain-desc) {
          color: #e2e8f0;
        }

        :global(.dark .checkin .results a) {
          color: #e2e8f0;
        }

        :global(.dark .checkin .domain-card) {
          background: #111827;
          border-color: #1f2937;
          color: #e5e7eb;
        }

        :global(.dark .checkin .score) { color: #c7f9cc; }
        :global(.dark .checkin .bar) { background: #1f2937; }
        :global(.dark .checkin .bar-fill) { background: linear-gradient(90deg, #fbbf24 0%, #34d399 100%); }

        :global(.dark .checkin .insight-card) {
          background: #111827;
          border-color: #1f2937;
          color: #e5e7eb;
        }

        :global(.dark .checkin .insight-card .dot) { background: #34d399; }
        :global(.dark .checkin .insight-card.elevated .dot) { background: #fbbf24; }
        :global(.dark .checkin .insight-card.high .dot) { background: #fb7185; }

        :global(.dark .checkin .safety-callout) {
          background: #3f1d1b;
          border-color: #fb7185;
          color: #fee2e2;
        }

        :global(.dark .checkin .next-card) {
          background: #0f1720;
          border-color: #1f2937;
          color: #f8fafc;
        }
        :global(.dark .checkin .next-card:hover) { border-color: #34d399; }

        @media print {
          .no-print, .btn { display: none !important; }
          .checkin-top, .question-card { border: none; box-shadow: none; }
          .results { border: none; }
        }
      `}</style>
    </section>
  );
};

export default RelationshipCheckIn;
