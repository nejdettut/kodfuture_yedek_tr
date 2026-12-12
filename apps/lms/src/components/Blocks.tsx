import { marked } from "marked";
import { colabUrl, type LessonBlock } from "@kodfuture/content";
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
              <div key={i} className="kf-kart my-5 overflow-hidden bg-lacivert text-beyaz">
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
              <section key={i} className="kf-kart my-8 bg-mavi-zemin p-6">
                <p className="inline-block rounded-full bg-mavi px-3 py-1 text-sm font-bold text-beyaz">Alıştırma</p>
                <div className="md mt-2" dangerouslySetInnerHTML={md(b.prompt)} />
                <PythonRunner code={b.starter} editable />
                {b.hint ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm font-bold text-mavi-derin">İpucu / çözüm</summary>
                    <pre className="mt-2 overflow-x-auto rounded-2xl bg-beyaz p-4 font-mono text-sm leading-6">{b.hint}</pre>
                  </details>
                ) : null}
              </section>
            );
          case "download":
            return b.locked ? null : (
              <div key={i} className="kf-kart my-6 flex flex-wrap items-center justify-between gap-4 bg-sari p-5">
                <span>
                  <span className="block font-bold">📓 {b.title}</span>
                  {b.note ? <span className="mt-1 block text-sm text-lacivert/75">{b.note}</span> : null}
                </span>
                <span className="flex shrink-0 flex-wrap gap-2">
                  <a href={notebookHref(b.file)} download className="kf-btn kf-btn-lacivert kf-btn-kucuk">
                    İndir
                  </a>
                  {b.file.endsWith(".ipynb") ? (
                    <a href={colabUrl(b.file)} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                      Colab&apos;da aç
                    </a>
                  ) : null}
                </span>
              </div>
            );
          case "reveal":
            return (
              <details key={i} className="kf-kart my-6 bg-beyaz p-5">
                <summary className="cursor-pointer font-bold text-mavi">{b.title}</summary>
                <div className="md mt-3" dangerouslySetInnerHTML={md(b.markdown)} />
              </details>
            );
          case "tip":
            return (
              <aside key={i} className="kf-kart my-6 bg-sari-zemin p-5 text-lacivert">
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
