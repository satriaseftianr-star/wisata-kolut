const WHATSAPP_NUMBER = "6281234567890";
const grid = document.querySelector("#destination-grid");
const searchInput = document.querySelector("#destination-search");
const heroSearchInput = document.querySelector("#hero-search-input");
const emptyState = document.querySelector("#empty-state");
const detailDialog = document.querySelector("#destination-dialog");
const dialogContent = document.querySelector("#dialog-content");
const lightboxDialog = document.querySelector("#lightbox-dialog");
const lightboxImage = document.querySelector("#lightbox-image");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
let destinations = [];
let activeCategory = "Semua";
let toastTimer;

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

function makeWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const filtered = destinations.filter((place) => {
    const matchesCategory = activeCategory === "Semua" || place.category === activeCategory;
    const searchable = `${place.name} ${place.location} ${place.category}`.toLocaleLowerCase("id");
    return matchesCategory && searchable.includes(query);
  });

  grid.innerHTML = filtered.map((place, index) => `
    <article class="destination-card" style="animation-delay:${Math.min(index * 55, 220)}ms">
      <div class="card-image-wrap">
        <img class="card-image" src="${escapeHTML(place.image)}" alt="${escapeHTML(place.alt)}" loading="lazy" />
        <span class="card-category">${escapeHTML(place.category)}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row"><h3>${escapeHTML(place.name)}</h3><span class="rating">${escapeHTML(place.rating)}</span></div>
        <p class="card-location">${escapeHTML(place.location)}</p>
        <div class="card-footer">
          <span class="card-price">${escapeHTML(place.price)}<small>${escapeHTML(place.priceNote)}</small></span>
          <button class="card-detail" type="button" data-detail="${escapeHTML(place.id)}">Lihat detail <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`).join("");

  emptyState.hidden = filtered.length > 0;
}

function showDestination(place) {
  const facilities = place.facilities.map((facility) => `<li>${escapeHTML(facility)}</li>`).join("");
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(place.mapQuery)}&z=13&output=embed`;
  const message = `Halo, saya ingin bertanya tentang ${place.name} di Kolaka Utara.`;

  dialogContent.innerHTML = `
    <img class="dialog-hero" src="${escapeHTML(place.image)}" alt="${escapeHTML(place.alt)}" />
    <div class="dialog-inner">
      <p class="eyebrow">${escapeHTML(place.category)} · Kolaka Utara</p>
      <h2 id="dialog-title">${escapeHTML(place.name)}</h2>
      <p class="dialog-location">${escapeHTML(place.location)} · ★ ${escapeHTML(place.rating)}</p>
      <p class="dialog-description">${escapeHTML(place.description)}</p>
      <div class="dialog-meta">
        <div><strong>Jam kunjungan</strong><span>${escapeHTML(place.hours)}</span></div>
        <div><strong>Biaya</strong><span>${escapeHTML(place.price)} · ${escapeHTML(place.priceNote)}</span></div>
        <div><strong>Fasilitas</strong><ul>${facilities}</ul></div>
        <div><strong>Tips berkunjung</strong><span>${escapeHTML(place.tips)}</span></div>
      </div>
      <iframe class="dialog-map" title="Peta ${escapeHTML(place.name)}" src="${mapUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <div class="dialog-actions"><a class="button button-dark" href="${makeWhatsAppLink(message)}" target="_blank" rel="noreferrer">Tanya lewat WhatsApp <span aria-hidden="true">↗</span></a><span class="card-price">${escapeHTML(place.price)}<small>${escapeHTML(place.priceNote)}</small></span></div>
    </div>`;

  detailDialog.showModal();
  document.body.classList.add("dialog-open");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderDestinations();
  });
});

searchInput.addEventListener("input", () => {
  heroSearchInput.value = searchInput.value;
  renderDestinations();
});

heroSearchInput.addEventListener("input", () => {
  searchInput.value = heroSearchInput.value;
  renderDestinations();
});

document.querySelector(".hero-search").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#destinasi").scrollIntoView({ behavior: "smooth" });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-detail]");
  if (!button) return;
  const place = destinations.find((item) => item.id === button.dataset.detail);
  if (place) showDestination(place);
});

detailDialog.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = image.alt;
    lightboxDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

lightboxDialog.querySelector(".lightbox-close").addEventListener("click", () => lightboxDialog.close());
lightboxDialog.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  document.body.classList.remove("dialog-open");
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  primaryNav.classList.toggle("is-open", open);
});

primaryNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu");
  primaryNav.classList.remove("is-open");
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = makeWhatsAppLink(link.dataset.message);
  link.target = "_blank";
  link.rel = "noreferrer";
  link.addEventListener("click", (event) => {
    if (WHATSAPP_NUMBER === "6281234567890") {
      event.preventDefault();
      showToast("Ganti nomor WhatsApp demo di app.js sebelum website dipublikasikan.");
    }
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

try {
  const response = await fetch("./data/destinations.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  destinations = await response.json();
  renderDestinations();
} catch (error) {
  grid.innerHTML = "";
  emptyState.hidden = false;
  emptyState.textContent = "Daftar destinasi belum bisa dimuat. Jalankan website melalui server lokal.";
  console.error("Gagal memuat data destinasi:", error);
}
