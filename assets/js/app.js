/* =========================================================
   Good Luck The Salon - Dynamic Engine (v3 Exact Rates)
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

// વર્ઝન v3 ચેક: જેથી બ્રાઉઝરમાં જૂના ખોટા ભાવ ન દેખાય અને ફોટાના નવા ભાવ જ દેખાય
function initData() {
  if (localStorage.getItem("gl_data_version") !== "v3_exact_photo") {
    setStore("gl_services", DEFAULT_SERVICES);
    setStore("gl_offers", DEFAULT_OFFERS);
    setStore("gl_gallery", DEFAULT_GALLERY);
    if (!localStorage.getItem("gl_customers")) setStore("gl_customers", DEFAULT_CUSTOMERS);
    localStorage.setItem("gl_data_version", "v3_exact_photo");
  }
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

function setupMobileMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.toggle("open"));
  }
}

function renderOffers(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const offers = getStore("gl_offers", DEFAULT_OFFERS);
  el.innerHTML = offers.map((o, i) => `
    <div class="card offer-card ${i % 2 === 0 ? 'offer-blue' : 'offer-amber'}">
      <span class="service-cat">${o.tag || "ઓફર"}</span>
      <h3>${o.title}</h3>
      <p style="color:#334155;font-size:0.94rem;margin-bottom:16px;">${o.desc}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="service-price">${o.price}</span>
        <a class="btn btn-whatsapp btn-sm" target="_blank" href="${waLink(`નમસ્તે કલ્પેશભાઈ, મને '${o.title} (${o.price})' બુક કરવું છે.`)}">બુક કરો</a>
      </div>
    </div>
  `).join("");
}

function renderServices(targetId, limit = 0) {
  const el = document.getElementById(targetId);
  if (!el) return;
  let services = getStore("gl_services", DEFAULT_SERVICES);
  if (limit > 0) services = services.slice(0, limit);

  el.innerHTML = services.map(s => {
    const priceLabel = s.displayPrice ? s.displayPrice : `₹${s.price}/-`;
    const themeClass = s.theme || "cat-hair";
    return `
      <div class="card service-card ${themeClass}">
        <div>
          <div class="service-top">
            <div>
              <span class="service-cat">${s.category}</span>
              <h3>${s.name}</h3>
            </div>
            <span class="service-price">${priceLabel}</span>
          </div>
          <p style="color:#475569;font-size:0.88rem;margin-top:8px;">${s.desc}</p>
        </div>
        <a class="btn btn-outline btn-sm" target="_blank" href="${waLink(`નમસ્તે કલ્પેશભાઈ, મારે '${s.name} (${priceLabel})' માટે એપોઈન્ટમેન્ટ જોઈએ છે.`)}">WhatsApp બુકિંગ →</a>
      </div>
    `;
  }).join("");
}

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
