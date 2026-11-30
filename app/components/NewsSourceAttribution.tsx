/** Per-item credit for future licensed news displays. No feed or subscription activation. */
export default function NewsSourceAttribution({publisher, originalUrl}: {publisher: string; originalUrl: string}) {
  let source: URL;
  try { source = new URL(originalUrl); } catch { return null; }
  if (!publisher.trim() || !["https:", "http:"].includes(source.protocol) || source.username || source.password) return null;
  return <small className="news-source-attribution">
    <a href={source.href} target="_blank" rel="noopener noreferrer">{publisher} · Original story</a>
    {" · "}
    <a href="https://marketnewsapi.com/" target="_blank" rel="noopener noreferrer">News data from MarketNewsAPI</a>
  </small>;
}
