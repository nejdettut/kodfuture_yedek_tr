"use client";

import { useState } from "react";
import type { QuizQuestion } from "@kodfuture/content";

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [secim, setSecim] = useState<Record<number, number>>({});
  const dogru = questions.filter((q, i) => secim[i] === q.answer).length;
  const bitti = Object.keys(secim).length === questions.length;
  return (
    <section data-kf-quiz={JSON.stringify(questions.map((q) => [q.answer, q.explanation]))} className="my-8 rounded-3xl border border-cizgi bg-beyaz p-6" aria-label="Kendini test et">
      <h3 className="text-lg font-bold">✅ Kendini test et</h3>
      <ol className="mt-4 space-y-6">
        {questions.map((q, i) => (
          <li key={q.question}>
            <p className="font-semibold">
              {i + 1}. {q.question}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.options.map((o, j) => {
                const secildi = secim[i] === j;
                const cevaplandi = secim[i] !== undefined;
                const renk = !cevaplandi
                  ? "border-cizgi hover:border-mavi"
                  : j === q.answer
                    ? "border-[#1a9e5c] bg-[#e6f7ee]"
                    : secildi
                      ? "border-[#d9473b] bg-[#fdecea]"
                      : "border-cizgi opacity-60";
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={cevaplandi}
                    onClick={() => setSecim((s) => ({ ...s, [i]: j }))}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold ${renk}`}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
            {secim[i] !== undefined ? (
              <p className="mt-2 text-sm text-soluk" aria-live="polite">
                {secim[i] === q.answer ? "Doğru! " : "Olmadı. "}
                {q.explanation}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
      {bitti ? (
        <p className="mt-6 rounded-2xl bg-zemin p-4 font-bold">
          Sonuç: {dogru} / {questions.length}
          <button type="button" onClick={() => setSecim({})} className="ml-3 text-sm font-semibold text-mavi hover:underline">
            Tekrar dene
          </button>
        </p>
      ) : null}
    </section>
  );
}
