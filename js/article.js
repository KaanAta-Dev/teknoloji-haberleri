/*===== Haber sayfası: adresteki id'ye göre tek bir haberi gösterir =====*/

import { getNews } from "./news.js";
import { formatDate, createCard } from "./ui.js";

const statusEl = document.querySelector(".status");
const articleEl = document.querySelector(".article");
const relatedSection = document.querySelector(".related");
const relatedGrid = document.querySelector(".related .news-grid");

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const WORDS_PER_MINUTE = 200;

function getReadingTime(paragraphs) {
  const words = paragraphs.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function createArticle(item) {
  const paragraphs = item.content
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  return `
    <header class="article__header">
      <p class="article__meta">
        <span class="tag">${item.categoryName}</span>
        <time datetime="${item.date}">${formatDate(item.date)}</time>
        <span class="article__reading-time">${getReadingTime(item.content)} dk okuma</span>
      </p>
      <h1 class="article__title">${item.title}</h1>
      <p class="article__summary">${item.summary}</p>
    </header>
    <img
      class="article__image"
      src="${item.image}"
      alt="${item.imageAlt}"
      width="1200"
      height="675"
      fetchpriority="high"
    />
    <div class="article__content">${paragraphs}</div>
    <footer class="article__footer">
      <p class="article__source">
        Kaynak: <a href="${item.source.url}">${item.source.name}</a>
      </p>
      <button type="button" class="btn share-btn">Paylaş</button>
    </footer>
  `;
}

function renderRelated(news, current) {
  const sameCategory = news.filter(
    (entry) => entry.category === current.category && entry.id !== current.id,
  );
  const others = news.filter((entry) => entry.category !== current.category);
  const related = [...sameCategory, ...others].slice(0, 3);

  relatedGrid.innerHTML = related.map(createCard).join("");
  relatedSection.hidden = false;
}

async function init() {
  try {
    const news = await getNews();
    const item = news.find((entry) => entry.id === id);

    if (!item) {
      statusEl.textContent = "Aradığınız haber bulunamadı.";
      document.title = "Haber bulunamadı | Teknoloji Haberleri";
      return;
    }

    statusEl.textContent = "";
    articleEl.innerHTML = createArticle(item);

    document.title = `${item.title} | Teknoloji Haberleri`;
    document
      .querySelector('meta[name="description"]')
      .setAttribute("content", item.summary);
    renderRelated(news, item);
  } catch (error) {
    statusEl.textContent =
      "Haber yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.";
    statusEl.classList.add("status--error");
    console.error(error);
  }
}

articleEl.addEventListener("click", async (event) => {
  const button = event.target.closest(".share-btn");
  if (!button) return;

  const shareData = { title: document.title, url: window.location.href };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch {
      // Kullanıcı paylaşım penceresini kapattı, bir şey yapmaya gerek yok.
    }
  } else {
    await navigator.clipboard.writeText(shareData.url);
    button.textContent = "Bağlantı kopyalandı ✓";
    setTimeout(() => {
      button.textContent = "Paylaş";
    }, 2000);
  }
});

init();
