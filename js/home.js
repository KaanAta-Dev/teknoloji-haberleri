/*===== Ana sayfa: haberleri listeler =====*/

import { getNews } from "./news.js";

const statusEl = document.querySelector(".status");

async function init() {
  statusEl.textContent = "Haberler yükleniyor...";
  statusEl.classList.remove("status--error");

  try {
    const news = await getNews();
    statusEl.textContent = "";
    console.log(news);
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
