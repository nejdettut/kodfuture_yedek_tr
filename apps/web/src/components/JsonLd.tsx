/** schema.org yapılandırılmış veri (JSON-LD). `<` karakteri kaçırılır; script etiketi kırılmaz. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
