import { Marked } from "marked";

const kacir = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Yazılar bize ait; yine de ham HTML işlenmez (metin olarak gösterilir) ve yalnızca güvenli bağlantı şemaları geçer. */
const md = new Marked({
  gfm: true,
  renderer: {
    html({ text }) {
      return kacir(text);
    },
    link({ href, title, tokens }) {
      const metin = this.parser.parseInline(tokens);
      if (!/^(https?:\/\/|\/|#|mailto:)/i.test(href)) return metin;
      const dis = /^https?:\/\//i.test(href);
      return `<a href="${kacir(href)}"${title ? ` title="${kacir(title)}"` : ""}${dis ? ' rel="noopener" target="_blank"' : ""}>${metin}</a>`;
    },
    image({ text }) {
      return kacir(text);
    },
  },
});

export function yaziHtml(govde: string): string {
  return md.parse(govde, { async: false }) as string;
}

export function tarihTr(iso: string): string {
  return new Date(`${iso}T12:00:00+03:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });
}
