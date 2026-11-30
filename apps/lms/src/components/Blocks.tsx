import { marked } from "marked";
import type { LessonBlock } from "@kodfuture/content";
import { PythonRunner } from "./PythonRunner";
import { Quiz } from "./Quiz";

// İçerik bizim depomuzdan gelir (Git'te, PR ile incelenir); markdown HTML'e sunucuda çevrilir.
const md = (s: string) => ({ __html: marked.parse(s, { async: false, gfm: true }) as string });
const inline = (s: string) => ({ __html: marked.parseInline(s, { async: false }) as string });

export function Blocks({ blocks, notebookHref }: { blocks: LessonBlock[]; notebookHref: (file: string) => string }) {
  return (
    <div className="ders">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "text":
            return <p key={i} dangerouslySetInnerHTML={inline(b.text)} />;
          case "heading":
            return <h2 key={i} dangerouslySetInnerHTML={inline(b.text)} />;
          case "markdown":
            return <div key={i} className="md" dangerouslySetInnerHTML={md(b.markdown)} />;
          case "code":
            return b.static ? (
              <div key={i} className="my-5 overflow-hidden rounded-2xl bg-lacivert text-beyaz">
                <pre className="overflow-x-auto p-4 font-mono text-sm leading-6">
                  <code>{b.code}</code>
                </pre>
                {b.note ? <p className="border-t border-beyaz/10 px-4 py-3 text-sm text-beyaz/70">{b.note}</p> : null}
              </div>
            ) : (
              <PythonRunner key={i} code={b.code} note={b.note} />
            );
          case "exercise":
            return (
              <section key={i} className="my-8 rounded-3xl border-2 border-dashed border-mavi/40 bg-beyaz p-6">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-mavi">✍️ Alıştırma</p>
                <div className="md mt-2" dangerouslySetInnerHTML={md(b.prompt)} />
                <PythonRunner code={b.starter} editable />
                {b.hint ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm font-bold text-mavi">İpucu / çözüm</summary>
                    <pre className="mt-2 overflow-x-auto rounded-2xl bg-zemin p-4 font-mono text-sm leading-6">{b.hint}</pre>
                  </details>
                ) : null}
              </section>
            );
          case "download":
            return b.locked ? null : (
              <a key={i} href={notebookHref(b.file)} download className="my-6 flex items-center justify-between gap-4 rounded-3xl border border-cizgi bg-beyaz p-5 hover:border-mavi">
                <span>
                  <span className="block font-bold">📓 {b.title}</span>
                  {b.note ? <span className="mt-1 block text-sm text-soluk">{b.note}</span> : null}
                </span>
                <span className="shrink-0 rounded-full bg-lacivert px-4 py-2 text-sm font-bold text-beyaz">İndir ↓</span>
              </a>
            );
          case "reveal":
            return (
              <details key={i} className="my-6 rounded-3xl border border-cizgi bg-beyaz p-5">
                <summary className="cursor-pointer font-bold text-mavi">{b.title}</summary>
                <div className="md mt-3" dangerouslySetInnerHTML={md(b.markdown)} />
              </details>
            );
          case "tip":
            return (
              <aside key={i} className="my-6 rounded-3xl bg-sari-zemin p-5 text-lacivert">
                <p className="font-bold">💡 {b.title}</p>
                <p className="mt-1 leading-7" dangerouslySetInnerHTML={inline(b.text)} />
              </aside>
            );
          case "quiz":
            return <Quiz key={i} questions={b.questions} />;
        }
      })}
    </div>
  );
}
