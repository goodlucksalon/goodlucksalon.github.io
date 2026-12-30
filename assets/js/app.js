/* =========================================================
   Good Luck The Salon - Dynamic Engine (Fixed Contrast)
   ========================================================= */

function getStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function initData() {
  if (!localStorage.getItem("gl_services")) setStore("gl_services", DEFAULT_SERVICES);
  if (!localStorage.getItem("gl_offers")) setStore("gl_offers", DEFAULT_OFFERS);
  if (!localStorage.getItem("gl_gallery")) setStore("gl_gallery", DEFAULT_GALLERY);
  if (!localStorage.getItem("gl_customers")) setStore("gl_customers", DEFAULT_CUSTOMERS);
}

function waLink(message) {
  return `https://wa.me/${SALON_INFO.phone}?text=${encodeURIComponent(message)}`;
}

function daysSince(dateStr) {
  const then = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - then) / (1000 * 60 * 60 * 24));
  return isNaN(diff) ? 0 : Math.max(0, diff);
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.toggle("open"));
  }
}

// Render Offers (Dark Crisp Text)
function renderOffers(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const offers = getStore("gl_offers", DEFAULT_OFFERS);
  el.innerHTML = offers.map(o => `
    <div class="card">
      <span class="service-cat">${o.tag || "ઓફર"}</span>
      <h3 style="color:#0F172A;margin-bottom:6px;font-weight:700;">${o.title}</h3>
      <p style="color:#334155;font-size:0.93rem;margin-bottom:14px;">${o.desc}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="service-price">${o.price}</span>
        <a class="btn btn-whatsapp btn-sm" target="_blank" href="${waLink(`નમસ્તે કલ્પેશભાઈ, મને '${o.title} (${o.price})' ઓફર બુક કરવી છે.`)}">બુક કરો</a>
      </div>
    </div>
  `).join("");
}

// Render Services (Dark Crisp Text)
function renderServices(targetId, limit = 0) {
  const el = document.getElementById(targetId);
  if (!el) return;
  let services = getStore("gl_services", DEFAULT_SERVICES);
  if (limit > 0) services = services.slice(0, limit);

  el.innerHTML = services.map(s => `
    <div class="card service-card">
      <div>
        <div class="service-top">
          <div>
            <span class="service-cat">${s.category}</span>
            <h3 style="color:#0F172A;font-size:1.06rem;font-weight:700;">${s.name}</h3>
          </div>
          <span class="service-price">₹${s.price}</span>
        </div>
        <p style="color:#475569;font-size:0.89rem;margin-top:8px;">${s.desc}</p>
      </div>
      <a class="btn btn-outline btn-sm" target="_blank" href="${waLink(`નમસ્તે કલ્પેશભાઈ, મારે '${s.name} (₹${s.price})' માટે એપોઈન્ટમેન્ટ જોઈએ છે.`)}">WhatsApp બુકિંગ →</a>
    </div>
  `).join("");
}

// Render Gallery
function renderGallery(targetId, limit = 0) {
  const el = document.getElementById(targetId);
  if (!el) return;
  let items = getStore("gl_gallery", DEFAULT_GALLERY);
  if (limit > 0) items = items.slice(0, limit);

  el.innerHTML = items.map(item => `
    <div class="gallery-item">
      <img src="${item.url}" alt="${item.title} - Good Luck The Salon Sargasan" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=700&q=80'">
      <div class="gallery-caption">
        <span>${item.title}</span>
        <span style="color:#D97706;font-size:0.82rem;">★ Good Luck</span>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initData();
  setupMobileMenu();
  renderOffers("offersGrid");
  renderServices("homeServicesGrid", 6);
  renderServices("allServicesGrid", 0);
  renderGallery("homeGalleryGrid", 3);
  renderGallery("allGalleryGrid", 0);
});
