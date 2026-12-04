/*===== Ana sayfa: haberleri listeler =====*/

import { getNews } from "./news.js";

const statusEl = document.querySelector(".status");
const gridEl = document.querySelector(".news-grid");
const featuredEl = document.querySelector(".featured .container");

const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00`));
}

function createCard(item) {
  return `
    <article class="news-card">
      <img
        class="news-card__image"
        src="${item.image}"
        alt="${item.imageAlt}"
        width="1200"
        height="675"
        loading="lazy"
      />
      <div class="news-card__body">
        <p class="news-card__meta">
          <span class="tag">${item.categoryName}</span>
          <time datetime="${item.date}">${formatDate(item.date)}</time>
        </p>
        <h3 class="news-card__title">
          <a href="haber.html?id=${item.id}">${item.title}</a>
        </h3>
        <p class="news-card__summary">${item.summary}</p>
      </div>
    </article>
  `;
}

function renderNews(list) {
  gridEl.innerHTML = list.map(createCard).join("");
}

function createFeatured(item) {
  return `
    <article class="featured__card">
      <img
        class="featured__image"
        src="${item.image}"
        alt="${item.imageAlt}"
        width="1200"
        height="675"
        fetchpriority="high"
      />
      <div class="featured__body">
        <p class="featured__meta">
          <span class="tag">${item.categoryName}</span>
          <time datetime="${item.date}">${formatDate(item.date)}</time>
        </p>
        <h2 class="featured__title">
          <a href="haber.html?id=${item.id}">${item.title}</a>
        </h2>
        <p class="featured__summary">${item.summary}</p>
      </div>
    </article>
  `;
}

async function init() {
  statusEl.textContent = "Haberler yükleniyor...";
  statusEl.classList.remove("status--error");

  try {
    const news = await getNews();
    statusEl.textContent = "";
    const featured = news.find((item) => item.featured);
    const others = news.filter((item) => !item.featured);

    featuredEl.innerHTML = createFeatured(featured);
    renderNews(others);
  } catch (error) {
    statusEl.textContent =
      "Haberler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.";

    statusEl.classList.add("status--error");

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn";
    retryBtn.textContent = "Tekrar dene";
    retryBtn.addEventListener("click", init);
    statusEl.append(" ", retryBtn);
    console.error(error);
  }
}

init();
