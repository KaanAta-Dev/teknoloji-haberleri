/*===== Ortak arayüz parçaları: tarih biçimi ve haber kartı =====*/

const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00`));
}

export function createCard(item) {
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
