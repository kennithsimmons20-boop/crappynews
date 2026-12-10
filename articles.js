async function loadArticles() {
  const res = await fetch('articles.xml');
  if (!res.ok) throw new Error('Could not load articles.xml');

  const xml = new DOMParser().parseFromString(await res.text(), 'application/xml');
  if (xml.querySelector('parsererror')) throw new Error('articles.xml is not valid XML');

  const text = (el, tag) => el.querySelector(tag)?.textContent.trim() ?? '';

  return [...xml.querySelectorAll('article')]
    .map(a => ({
      id: a.getAttribute('id'),
      title: text(a, 'title'),
      date: text(a, 'date'),
      summary: text(a, 'summary'),
      content: text(a, 'content'),
    }))
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first
}
