let currentLang = "tr";
let currentCadetCategory = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const searchInput = document.getElementById("resourceSearch");

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "tr" ? "en" : "tr";
    langToggle.textContent = currentLang === "tr" ? "EN" : "TR";
    document.documentElement.lang = currentLang;
    renderAll();
  });

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderCadetResources();
  });

  renderAll();
});

function renderAll() {
  const t = SITE_DATA.ui[currentLang];

  // Static i18n elements
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  // Hero slogan & search placeholder
  document.getElementById("heroSlogan").textContent = SITE_DATA.meta.slogan[currentLang];
  document.getElementById("resourceSearch").placeholder = t.searchPlaceholder;

  // Atatürk vision block
  document.getElementById("ataturkQuote").textContent = t.ataturkQuote;
  document.getElementById("ataturkAuthor").textContent = t.ataturkAuthor;
  document.getElementById("ataturkNote").textContent = t.ataturkNote;

  // Highlights & Focus Tags
  const highlightsList = document.getElementById("highlightsList");
  highlightsList.innerHTML = t.highlights.map((item) => `<li>${item}</li>`).join("");

  const interestsList = document.getElementById("interestsList");
  interestsList.innerHTML = t.interests.map((tag) => `<span class="focus-tag">${tag}</span>`).join("");

  renderCadetTabs();
  renderCadetResources();
  renderPodcasts();
  renderResourceGrid("careerGrid", SITE_DATA.careerResources);
  renderResourceGrid("industryGrid", SITE_DATA.industryResources);
  renderResourceGrid("newsGrid", SITE_DATA.newsResources);
  renderCulture();
}

function renderCadetTabs() {
  const container = document.getElementById("cadetTabs");
  container.innerHTML = SITE_DATA.cadetCategories
    .map(
      (cat) => `
      <button class="tab-btn ${cat.id === currentCadetCategory ? "active" : ""}" data-cat="${cat.id}">
        ${cat[currentLang]}
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCadetCategory = btn.getAttribute("data-cat");
      renderCadetTabs();
      renderCadetResources();
    });
  });
}

function renderCadetResources() {
  const filtered = SITE_DATA.cadetResources.filter((item) => {
    const matchesCat = currentCadetCategory === "all" || item.category === currentCadetCategory;
    const haystack = `${item.title[currentLang]} ${item.desc[currentLang]} ${item.publisher}`.toLowerCase();
    const matchesSearch = !searchQuery || haystack.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  renderResourceGrid("cadetGrid", filtered);
}

function renderResourceGrid(elementId, list) {
  const container = document.getElementById(elementId);
  const openText = SITE_DATA.ui[currentLang].openLink;

  if (!list.length) {
    container.innerHTML = `<p style="color: var(--text-muted);">${
      currentLang === "tr" ? "Aramanızla eşleşen kaynak bulunamadı." : "No resources matched your filter."
    }</p>`;
    return;
  }

  container.innerHTML = list
    .map(
      (item) => `
      <article class="res-card">
        <div>
          <div class="res-card-top">
            <span class="res-publisher">${item.publisher}</span>
            <div class="res-badges">
              <span class="badge">${item.type[currentLang]}</span>
              <span class="badge badge-lang">${item.lang}</span>
            </div>
          </div>
          <h3>${item.title[currentLang]}</h3>
          <p>${item.desc[currentLang]}</p>
        </div>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="card-link">${openText}</a>
      </article>
    `
    )
    .join("");
}

function renderPodcasts() {
  const container = document.getElementById("podcastGrid");
  const t = SITE_DATA.ui[currentLang];

  container.innerHTML = SITE_DATA.podcasts
    .map(
      (pod) => `
      <article class="podcast-card ${pod.featured ? "featured" : ""}">
        <div>
          ${pod.featured ? `<span class="featured-pill">${t.featuredBadge}</span>` : ""}
          <div class="podcast-host">${pod.host} • ${pod.tag[currentLang]} [${pod.lang}]</div>
          <h3>${pod.title}</h3>
          <p>${pod.desc[currentLang]}</p>
        </div>
        <a href="${pod.url}" target="_blank" rel="noopener noreferrer" class="card-link">${t.listenSpotify}</a>
      </article>
    `
    )
    .join("");
}

function renderCulture() {
  const booksContainer = document.getElementById("booksList");
  const moviesContainer = document.getElementById("moviesList");

  booksContainer.innerHTML = SITE_DATA.culture.books
    .map(
      (book) => `
      <div class="culture-item">
        <h4>${book.title}</h4>
        <div class="culture-meta">${book.author}</div>
        <p>${book.note[currentLang]}</p>
      </div>
    `
    )
    .join("");

  moviesContainer.innerHTML = SITE_DATA.culture.movies
    .map(
      (movie) => `
      <div class="culture-item">
        <h4>${movie.title}</h4>
        <div class="culture-meta">${movie.meta}</div>
        <p>${movie.note[currentLang]}</p>
      </div>
    `
    )
    .join("");
}
