"use client";

import React, { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import {
  QUESTIONS_PER_ROUND,
  TAJWEED_LEVELS,
  TAJWEED_QUESTIONS,
  type TajweedLevel,
  type TajweedQuestion,
} from "@/lib/tools/tajweedQuizData";

type RoundQuestion = TajweedQuestion & { shuffled: string[]; correctIndex: number };
type Answer = { question: RoundQuestion; picked: number };

const BEST_KEY = "noorpath-tajweed-quiz-best";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRound(level: TajweedLevel): RoundQuestion[] {
  return shuffle(TAJWEED_QUESTIONS.filter((q) => q.level === level))
    .slice(0, QUESTIONS_PER_ROUND)
    .map((q) => {
      const correct = q.options[q.answer];
      const shuffled = shuffle(q.options);
      return { ...q, shuffled, correctIndex: shuffled.indexOf(correct) };
    });
}

const BEST_EVENT = "noorpath-tajweed-quiz-best";

function subscribeBest(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(BEST_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(BEST_EVENT, onChange);
  };
}

function readBestRaw(): string {
  try {
    return window.localStorage.getItem(BEST_KEY) || "{}";
  } catch {
    return "{}";
  }
}

function parseBest(raw: string): Partial<Record<TajweedLevel, number>> {
  try {
    return JSON.parse(raw) as Partial<Record<TajweedLevel, number>>;
  } catch {
    return {};
  }
}

function saveBest(level: TajweedLevel, score: number) {
  const current = parseBest(readBestRaw());
  if ((current[level] ?? -1) >= score) return;
  try {
    window.localStorage.setItem(BEST_KEY, JSON.stringify({ ...current, [level]: score }));
    window.dispatchEvent(new Event(BEST_EVENT));
  } catch {
    // Private mode: the score is simply not remembered.
  }
}

function scoreMessage(score: number, total: number): string {
  const share = score / total;
  if (share === 1) return "Every answer correct. Try the next level.";
  if (share >= 0.8) return "Strong result. Review the ones you missed below.";
  if (share >= 0.5) return "A good start. Read the explanations below and try again.";
  return "These rules take practice. Read the explanations below, then try again.";
}

export default function TajweedQuiz() {
  const [level, setLevel] = useState<TajweedLevel | null>(null);
  const [round, setRound] = useState<RoundQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const bestRaw = useSyncExternalStore(subscribeBest, readBestRaw, () => "{}");
  const best = useMemo(() => parseBest(bestRaw), [bestRaw]);

  const start = useCallback((next: TajweedLevel) => {
    setLevel(next);
    setRound(buildRound(next));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
  }, []);

  const finished = level !== null && round.length > 0 && answers.length === round.length && picked === null;
  const score = useMemo(() => answers.filter((a) => a.picked === a.question.correctIndex).length, [answers]);

  const choose = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    setAnswers((prev) => [...prev, { question: round[index], picked: option }]);
  };

  const next = () => {
    setPicked(null);
    if (index < round.length - 1) setIndex(index + 1);
    else if (level !== null) saveBest(level, score);
  };

  const card = "bg-white border border-[var(--border)] rounded-3xl p-5 sm:p-8 shadow-lg";

  /* ── Level picker ── */
  if (level === null) {
    return (
      <div className={card}>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--charcoal)] mb-1">Choose your level</h2>
        <p className="text-sm text-[var(--slate)] mb-5">
          {QUESTIONS_PER_ROUND} questions each round, picked at random. You see the answer and the reason after every
          question.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TAJWEED_LEVELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => start(item.id)}
              className="text-left p-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--ivory)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
            >
              <span className="block font-bold text-[var(--charcoal)]">{item.label}</span>
              <span className="block text-xs text-[var(--slate)] mt-1 leading-relaxed">{item.blurb}</span>
              {best[item.id] !== undefined && (
                <span className="block text-xs font-semibold text-[var(--emerald)] mt-2">
                  Your best: {best[item.id]}/{QUESTIONS_PER_ROUND}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const levelLabel = TAJWEED_LEVELS.find((item) => item.id === level)?.label ?? "";

  /* ── Result ── */
  if (finished) {
    const missed = answers.filter((a) => a.picked !== a.question.correctIndex);
    const levelPosition = TAJWEED_LEVELS.findIndex((item) => item.id === level);
    const nextLevel = TAJWEED_LEVELS[levelPosition + 1];
    return (
      <div className={card} aria-live="polite">
        <div className="text-center">
          <Trophy size={36} className="mx-auto text-[var(--gold)]" />
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[var(--charcoal)] mt-2">
            You scored {score} out of {round.length}
          </h2>
          <p className="text-sm text-[var(--slate)] mt-2">
            {levelLabel} level. {scoreMessage(score, round.length)}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => start(level)}
              className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-[var(--emerald)] text-white font-bold text-sm cursor-pointer"
            >
              <RotateCcw size={16} />
              <span>Try again</span>
            </button>
            {nextLevel && (
              <button
                type="button"
                onClick={() => start(nextLevel.id)}
                className="py-2.5 px-5 rounded-xl border-2 border-[var(--emerald)] text-[var(--emerald)] font-bold text-sm cursor-pointer"
              >
                {nextLevel.label} level
              </button>
            )}
            <button
              type="button"
              onClick={() => setLevel(null)}
              className="py-2.5 px-5 rounded-xl border border-[var(--border)] text-[var(--slate)] font-semibold text-sm cursor-pointer"
            >
              All levels
            </button>
          </div>
        </div>

        {missed.length > 0 && (
          <div className="mt-8">
            <h3 className="font-serif text-lg font-bold text-[var(--charcoal)] mb-3">Questions to review</h3>
            <ul className="space-y-3">
              {missed.map(({ question, picked: chosen }) => (
                <li key={question.id} className="p-4 rounded-2xl bg-[var(--ivory)] border border-[var(--border)] text-sm">
                  <p className="font-semibold text-[var(--charcoal)]">{question.question}</p>
                  {question.arabic && (
                    <p className="arabic text-2xl text-[var(--emerald)] my-2" lang="ar">
                      {question.arabic}
                    </p>
                  )}
                  <p className="text-[var(--slate)]">
                    Your answer: <span lang="ar">{question.shuffled[chosen]}</span>
                  </p>
                  <p className="text-[var(--emerald)] font-semibold">
                    Correct answer: <span lang="ar">{question.shuffled[question.correctIndex]}</span>
                  </p>
                  <p className="text-[var(--slate)] mt-1 leading-relaxed">{question.explanation}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 p-5 rounded-2xl bg-[var(--ivory)] border border-[var(--border)] text-center">
          <p className="text-sm text-[var(--slate)] leading-relaxed">
            A quiz checks what you know. A teacher hears how you recite and corrects it.
          </p>
          <Link
            href="/free-quran-classes-online"
            className="inline-block mt-3 py-2.5 px-5 rounded-xl bg-[var(--gold)] font-bold text-sm"
            style={{ color: "var(--charcoal)" }}
          >
            Book a free Tajweed trial class
          </Link>
        </div>
      </div>
    );
  }

  /* ── Question ── */
  const question = round[index];
  if (!question) return null;
  const answered = picked !== null;
  const isLast = index === round.length - 1;

  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[var(--slate)]">
        <span>
          {levelLabel} · Question {index + 1} of {round.length}
        </span>
        <span>
          Score: {score}/{answers.length}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--ivory)] mt-2 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[var(--emerald)] transition-all"
          style={{ width: `${((index + (answered ? 1 : 0)) / round.length) * 100}%` }}
        />
      </div>

      <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--emerald)] mt-5">{question.topic}</p>
      <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--charcoal)] mt-1 leading-snug">
        {question.question}
      </h2>
      {question.arabic && (
        <p className="arabic text-4xl sm:text-5xl text-center text-[var(--emerald)] my-5 leading-loose" lang="ar">
          {question.arabic}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
        {question.shuffled.map((option, optionIndex) => {
          const isCorrect = optionIndex === question.correctIndex;
          const isPicked = optionIndex === picked;
          let tone = "border-[var(--border)] bg-[var(--ivory)] hover:border-[var(--emerald)]";
          if (answered && isCorrect) tone = "border-[var(--emerald)] bg-[rgba(10,110,79,.08)]";
          else if (answered && isPicked) tone = "border-red-400 bg-red-50";
          else if (answered) tone = "border-[var(--border)] bg-[var(--ivory)] opacity-60";
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => choose(optionIndex)}
              className={`flex items-center justify-between gap-3 text-left p-3.5 rounded-2xl border-2 text-sm font-semibold text-[var(--charcoal)] transition-colors ${tone} ${answered ? "" : "cursor-pointer"}`}
            >
              <span lang="ar" className="leading-relaxed">
                {option}
              </span>
              {answered && isCorrect && <CheckCircle2 size={18} className="text-[var(--emerald)] shrink-0" />}
              {answered && isPicked && !isCorrect && <XCircle size={18} className="text-red-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {answered && (
          <div className="mt-5 p-4 rounded-2xl bg-[var(--ivory)] border border-[var(--border)]">
            <p className={`text-sm font-bold ${picked === question.correctIndex ? "text-[var(--emerald)]" : "text-red-600"}`}>
              {picked === question.correctIndex ? "Correct" : "Not quite"}
            </p>
            <p className="text-sm text-[var(--slate)] mt-1 leading-relaxed">{question.explanation}</p>
            <button
              type="button"
              onClick={next}
              className="mt-4 py-2.5 px-6 rounded-xl bg-[var(--emerald)] text-white font-bold text-sm cursor-pointer"
            >
              {isLast ? "See my score" : "Next question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
