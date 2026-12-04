/*===== Haber verileri: news.json dosyasını okur =====*/

const NEWS_URL = "data/news.json";

export async function getNews() {
  const response = await fetch(NEWS_URL);

  if (!response.ok) {
    throw new Error(`Haberler yüklenemedi (${response.status})`);
  }

  const news = await response.json();

  return news.toSorted((a, b) => b.date.localeCompare(a.date));
}
