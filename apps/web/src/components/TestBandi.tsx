/**
 * Yalnızca test sitesinde (KF_NOINDEX=1) görünen uyarı şeridi. Canlı sitede hiçbir şey çizmez.
 * Hangi dal ve sürümün yayında olduğunu gösterir; formların kayıt yapmadığını hatırlatır.
 */
export function TestBandi() {
  if (process.env.KF_TEST !== "1") return null;
  const dal = process.env.KF_DAL;
  const surum = process.env.KF_SURUM;
  return (
    <div role="note" className="bg-sari px-4 py-1.5 text-center text-xs font-bold text-lacivert sm:text-sm">
      TEST SİTESİ · Formlar kayıt yapmaz
      {dal ? ` · dal: ${dal}` : ""}
      {surum ? ` @ ${surum}` : ""} ·{" "}
      <a href="https://kodfuture.com" className="underline">
        Gerçek site: kodfuture.com
      </a>
    </div>
  );
}
