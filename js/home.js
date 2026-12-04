/*===== Ana sayfa: haberleri listeler =====*/

import { getNews } from "./news.js";

const statusEl = document.querySelector(".status");
const gridEl = document.querySelector(".news-grid");
const featuredEl = document.querySelector(".featured .container");
const featuredSection = document.querySelector(".featured");
const filtersEl = document.querySelector(".filters");
const searchForm = document.querySelector(".search");
const searchInput = document.querySelector("#search-input");

let allNews = [];
const state = {
  category: "tumu",
  query: "",
};

const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00`));
}

function normalize(text) {
  return text
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .replaceAll("â", "a")
    .replaceAll("î", "i")
    .replaceAll("û", "u");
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

function applyFilters() {
  const isFiltering = state.category !== "tumu" || state.query !== "";
  featuredSection.hidden = isFiltering;

  const results = allNews.filter((item) => {
    if (!isFiltering && item.featured) return false;

    const matchesCategory =
      state.category === "tumu" || item.category === state.category;
    const matchesQuery = normalize(`${item.title} ${item.summary}`).includes(
      state.query,
    );

    return matchesCategory && matchesQuery;
  });

  renderNews(results);
  statusEl.textContent =
    results.length === 0 ? "Aramanıza uygun haber bulunamadı." : "";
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

    allNews = news;
    const featured = news.find((item) => item.featured);
    featuredEl.innerHTML = createFeatured(featured);
    applyFilters();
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

filtersEl.addEventListener("click", (event) => {
  const button = event.target.closest(".filters__btn");
  if (!button) return;

  for (const btn of filtersEl.querySelectorAll(".filters__btn")) {
    btn.setAttribute("aria-pressed", String(btn === button));
  }

  state.category = button.dataset.category;
  applyFilters();
});

searchInput.addEventListener("input", () => {
  state.query = normalize(searchInput.value.trim());
  applyFilters();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

init();
