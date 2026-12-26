// =========================================================================
// CONFIGURACIÓN DE WHATSAPP EMPRESA
// Coloca tu número con código de país (ej. "51987654321") para que WhatsApp
// cargue el mensaje prellenado automáticamente al instante.
// =========================================================================
const WHATSAPP_PHONE = "51958306645";
const WHATSAPP_SHORT_URL = "https://wa.me/message/XJVBVBOBTP7ZD1";

const PLANS = [
  {
    id: "internet-300",
    category: "internet",
    categoryLabel: "Solo Internet",
    speed: 300,
    speedMeter: 35,
    promoNote: "Plan base 200 Mbps • Sube a 300 Mbps x 6 meses",
    regularPrice: "79.90",
    promoPrice: "59.90",
    termLabel: "Tarifa promocional x 6 meses",
    wifi6: false,
    badges: [
      { label: "100% Fibra Óptica", type: "" },
      { label: "Instalación Gratis", type: "" }
    ],
    features: [
      "Velocidad promocional de 300 Mbps durante 6 meses",
      "Conexión estable para clases, teletrabajo y streaming",
      "Instalación gratis sujeto a cobertura"
    ]
  },
  {
    id: "dgo-500",
    category: "tv",
    categoryLabel: "Internet + DGO TV",
    speed: 500,
    speedMeter: 55,
    promoNote: "Plan base 300 Mbps • Sube a 500 Mbps x 6 meses",
    regularPrice: "84.90",
    promoPrice: "64.90",
    termLabel: "Tarifa promocional x 6 meses",
    wifi6: false,
    badges: [
      { label: "DGO TV (+30 canales)", type: "dgo" },
      { label: "DGO Sports", type: "sports" }
    ],
    features: [
      "Velocidad promocional de 500 Mbps durante 6 meses",
      "DGO TV con más de 30 canales y eventos deportivos en vivo",
      "Hasta en 2 dispositivos móviles simultáneos"
    ]
  },
  {
    id: "dgo-1000",
    category: "tv",
    categoryLabel: "Internet + DGO TV",
    speed: 1000,
    speedMeter: 85,
    promoNote: "Plan base 500 Mbps • Sube a 1000 Mbps x 12 meses",
    regularPrice: "89.90",
    promoPrice: "69.90",
    termLabel: "Tarifa promocional x 6 meses",
    wifi6: false,
    badges: [
      { label: "DGO TV (+30 canales)", type: "dgo" },
      { label: "DGO Sports", type: "sports" }
    ],
    features: [
      "1000 Mbps de fibra óptica durante 12 meses",
      "DGO TV + DGO Sports incluidos",
      "Hasta en 2 dispositivos móviles simultáneos"
    ]
  },
  {
    id: "duo-l1max",
    category: "duo",
    categoryLabel: "Plan Dúo",
    speed: 1000,
    speedMeter: 95,
    promoNote: "1000 Mbps + L1 MAX x 12 meses",
    regularPrice: "104.90",
    promoPrice: "84.90",
    termLabel: "Tarifa promocional x 6 meses",
    wifi6: true,
    badges: [
      { label: "DGO TV (+32 canales)", type: "dgo" },
      { label: "DGO Sports", type: "sports" },
      { label: "Liga 1 MAX", type: "liga" }
    ],
    features: [
      "1000 Mbps simétricos con tecnología WiFi 6",
      "Liga 1 MAX incluido por 12 meses",
      "Hasta en 2 dispositivos simultáneos"
    ]
  },
  {
    id: "duo-prime",
    category: "duo",
    categoryLabel: "Plan Dúo Prime",
    speed: 1000,
    speedMeter: 100,
    promoNote: "DSPORTS + Prime Video + L1 MAX x 12 meses",
    regularPrice: "104.90",
    promoPrice: "89.90",
    termLabel: "Tarifa promocional x 6 meses",
    wifi6: true,
    badges: [
      { label: "DGO TV (+32 canales)", type: "dgo" },
      { label: "DGO Sports", type: "sports" },
      { label: "Liga 1 MAX", type: "liga" },
      { label: "Prime Video", type: "prime" }
    ],
    features: [
      "1000 Mbps con tecnología WiFi 6 de mayor cobertura",
      "Prime Video, Liga 1 MAX y DSPORTS incluidos por 12 meses",
      "Hasta en 4 dispositivos simultáneos"
    ]
  }
];

let activeFilter = "all";
let selectedPlan = null;
let selectedLocation = {
  lat: -12.0464,
  lng: -77.0428,
  address: "Lima, Perú (mueve el pin o busca tu dirección exacta)",
  isCustom: false
};

const plansGrid = document.getElementById("plansGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const modalBackdrop = document.getElementById("orderModal");
const modalClose = document.getElementById("modalClose");
const modalPlanTitle = document.getElementById("modalPlanTitle");
const modalPlanDetail = document.getElementById("modalPlanDetail");
const inputName = document.getElementById("clientName");
const inputDistrict = document.getElementById("clientDistrict");
const inputAddress = document.getElementById("clientAddress");
const messagePreview = document.getElementById("messagePreview");
const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");
const waFloatBtn = document.getElementById("waFloatBtn");
const navContactBtn = document.getElementById("navContactBtn");
const heroWhatsappBtn = document.getElementById("heroWhatsappBtn");
const toast = document.getElementById("toast");

// Coverage map elements
const mapSearchInput = document.getElementById("mapSearchInput");
const mapSearchBtn = document.getElementById("mapSearchBtn");
const mapSuggestions = document.getElementById("mapSuggestions");
const locateMeBtn = document.getElementById("locateMeBtn");
const mapStyleStreetBtn = document.getElementById("mapStyleStreet");
const mapStyleSatBtn = document.getElementById("mapStyleSat");
const selectedAddressText = document.getElementById("selectedAddressText");
const selectedCoordsText = document.getElementById("selectedCoordsText");
const openGoogleMapsLink = document.getElementById("openGoogleMapsLink");
const sendCoverageWhatsappBtn = document.getElementById("sendCoverageWhatsappBtn");
const mapContainer = document.getElementById("coverageMap");

// Theme management (defaults to dark mode)
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.innerHTML = theme === "dark"
    ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  try {
    localStorage.setItem("wow_theme", theme);
  } catch (e) {}
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("wow_theme") || "dark";
} catch (e) {}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

function checkIconSvg() {
  return `<svg class="check-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="1.6"/>
    <path d="M6.3 10.2l2.4 2.4 5-5.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function renderPlans() {
  const list = activeFilter === "all"
    ? PLANS
    : PLANS.filter((p) => p.category === activeFilter);

  plansGrid.innerHTML = list.map((plan) => `
    <article class="plan-card reveal visible ${selectedPlan && selectedPlan.id === plan.id ? 'selected' : ''}" data-plan-id="${plan.id}" tabindex="0">
      <div class="plan-top">
        <span class="plan-category">${plan.categoryLabel}</span>
        ${plan.wifi6 ? '<span class="plan-wifi">WiFi 6</span>' : ""}
      </div>
      <div class="plan-speed">${plan.speed} <span>Mbps</span></div>
      <p class="plan-promo-note">${plan.promoNote}</p>
      <div class="speed-meter" aria-hidden="true">
        <div class="speed-meter-fill" style="width: ${plan.speedMeter}%"></div>
      </div>
      <div class="price-box">
        <div class="price-regular">Tarifa regular S/ ${plan.regularPrice}</div>
        <div class="price-main">
          <span class="price-currency">S/</span>
          <span class="price-amount">${plan.promoPrice}</span>
        </div>
        <div class="price-term">${plan.termLabel}</div>
      </div>
      <div class="service-badges">
        ${plan.badges.map((b) => `<span class="service-badge ${b.type}">${b.label}</span>`).join("")}
      </div>
      <ul class="plan-features">
        ${plan.features.map((f) => `<li>${checkIconSvg()}<span>${f}</span></li>`).join("")}
      </ul>
      <button type="button" class="btn btn-accent plan-cta" data-select-plan="${plan.id}">
        Solicitar este plan
      </button>
    </article>
  `).join("");
}

function getGoogleMapsUrl(lat, lng) {
  return `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

function buildWhatsappMessage() {
  const name = inputName.value.trim();
  const district = inputDistrict.value.trim();
  const address = inputAddress.value.trim() || selectedLocation.address;
  const coords = `${selectedLocation.lat.toFixed(6)}, ${selectedLocation.lng.toFixed(6)}`;
  const mapsUrl = getGoogleMapsUrl(selectedLocation.lat, selectedLocation.lng);

  const lines = [
    "¡Hola! Quisiera solicitar el servicio de internet WOW Fibra Óptica:"
  ];

  if (selectedPlan) {
    lines.push(`• Plan seleccionado: ${selectedPlan.categoryLabel} — ${selectedPlan.speed} Mbps`);
    lines.push(`• Precio promocional: S/ ${selectedPlan.promoPrice} (${selectedPlan.termLabel} | Regular S/ ${selectedPlan.regularPrice})`);
    lines.push(`• Promoción incluida: ${selectedPlan.promoNote}`);
  } else {
    lines.push("• Plan: Consulta de planes y cobertura WOW Fibra Óptica");
  }

  if (name) lines.push(`• Nombre: ${name}`);
  if (district) lines.push(`• Distrito: ${district}`);
  if (address) lines.push(`• Dirección: ${address}`);
  lines.push(`• Coordenadas GPS: ${coords}`);
  lines.push(`• Enlace Google Maps: ${mapsUrl}`);
  lines.push("¿Me confirman disponibilidad e instalación gratis?");
  return lines.join("\n");
}

function buildWhatsappUrl(messageText) {
  const cleanPhone = WHATSAPP_PHONE.replace(/\D/g, "");
  const encoded = encodeURIComponent(messageText);
  return cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encoded}`
    : `${WHATSAPP_SHORT_URL}${WHATSAPP_SHORT_URL.includes("?") ? "&" : "?"}text=${encoded}`;
}

function syncWhatsappLinks(customText) {
  const text = typeof customText === "string" ? customText : buildWhatsappMessage();
  const href = buildWhatsappUrl(text);
  [sendWhatsappBtn, sendCoverageWhatsappBtn, waFloatBtn, heroWhatsappBtn].forEach((link) => {
    if (link) link.href = href;
  });
}

function updateMessagePreview() {
  const msg = buildWhatsappMessage();
  messagePreview.value = msg;
  syncWhatsappLinks(msg);
}

function openOrderModal(planId) {
  selectedPlan = PLANS.find((p) => p.id === planId) || null;
  if (selectedPlan) {
    modalPlanTitle.textContent = `${selectedPlan.categoryLabel} • ${selectedPlan.speed} Mbps`;
    modalPlanDetail.textContent = `S/ ${selectedPlan.promoPrice} x 6 meses (Regular S/ ${selectedPlan.regularPrice})`;
  } else {
    modalPlanTitle.textContent = "Consulta de cobertura y planes WOW";
    modalPlanDetail.textContent = "Envíanos tu dirección exacta por WhatsApp para validar cobertura";
  }
  if (selectedLocation.isCustom && !inputAddress.value.trim()) {
    inputAddress.value = selectedLocation.address;
  }
  updateMessagePreview();
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function notifyWhatsappSend() {
  showToast("Abriendo WhatsApp con tu mensaje listo...");
}

// =========================================================================
// MAPA INTERACTIVO DE COBERTURA EN TIEMPO REAL + GOOGLE MAPS
// =========================================================================
let map = null;
let marker = null;
let streetLayer = null;
let satLayer = null;
let searchDebounce = null;

function updateLocationUI(lat, lng, label, isCustom = true) {
  selectedLocation = { lat, lng, address: label, isCustom };
  selectedAddressText.textContent = label;
  selectedCoordsText.textContent = `Lat: ${lat.toFixed(5)} • Lng: ${lng.toFixed(5)}`;
  openGoogleMapsLink.href = getGoogleMapsUrl(lat, lng);
  if (isCustom) {
    inputAddress.value = label;
  }
  updateMessagePreview();
}

async function reverseGeocode(lat, lng) {
  selectedAddressText.textContent = "Obteniendo dirección exacta...";
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, {
      headers: { "Accept-Language": "es" }
    });
    if (!res.ok) throw new Error("Reverse error");
    const data = await res.json();
    const label = data.display_name || `Ubicación (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
    updateLocationUI(lat, lng, label, true);
  } catch (err) {
    updateLocationUI(lat, lng, `Pin seleccionado (${lat.toFixed(5)}, ${lng.toFixed(5)})`, true);
  }
}

async function searchAddress(query) {
  const q = query.trim();
  if (q.length < 3) {
    mapSuggestions.classList.remove("open");
    return;
  }
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=pe&q=${encodeURIComponent(q)}`, {
      headers: { "Accept-Language": "es" }
    });
    if (!res.ok) throw new Error("Search error");
    const results = await res.json();
    if (!results.length) {
      mapSuggestions.innerHTML = '<div class="suggestion-item">No se encontraron direcciones. Prueba con avenida y distrito o mueve el pin en el mapa.</div>';
      mapSuggestions.classList.add("open");
      return;
    }
    mapSuggestions.innerHTML = results.map((item) => `
      <button type="button" class="suggestion-item" data-lat="${item.lat}" data-lng="${item.lon}" data-name="${item.display_name.replace(/"/g, "&quot;")}">
        ${item.display_name}
      </button>
    `).join("");
    mapSuggestions.classList.add("open");
  } catch (err) {
    mapSuggestions.innerHTML = '<div class="suggestion-item">No se pudo buscar ahora. Puedes mover el pin directamente en el mapa.</div>';
    mapSuggestions.classList.add("open");
  }
}

function initCoverageMap() {
  if (typeof L === "undefined" || !mapContainer) return;

  map = L.map("coverageMap", { zoomControl: true }).setView([selectedLocation.lat, selectedLocation.lng], 13);

  streetLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: "Tiles © Esri"
  }).addTo(map);

  satLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: "Tiles © Esri"
  });

  mapContainer.classList.add("street-mode");

  marker = L.marker([selectedLocation.lat, selectedLocation.lng], { draggable: true }).addTo(map);

  marker.on("dragend", () => {
    const pos = marker.getLatLng();
    reverseGeocode(pos.lat, pos.lng);
  });

  map.on("click", (e) => {
    marker.setLatLng(e.latlng);
    reverseGeocode(e.latlng.lat, e.latlng.lng);
  });

  updateLocationUI(selectedLocation.lat, selectedLocation.lng, selectedLocation.address, false);
}

mapSearchInput.addEventListener("input", () => {
  window.clearTimeout(searchDebounce);
  searchDebounce = window.setTimeout(() => searchAddress(mapSearchInput.value), 420);
});

mapSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchAddress(mapSearchInput.value);
  }
});

mapSearchBtn.addEventListener("click", () => searchAddress(mapSearchInput.value));

mapSuggestions.addEventListener("click", (e) => {
  const item = e.target.closest(".suggestion-item[data-lat]");
  if (!item || !map || !marker) return;
  const lat = parseFloat(item.dataset.lat);
  const lng = parseFloat(item.dataset.lng);
  const name = item.dataset.name;
  map.setView([lat, lng], 17);
  marker.setLatLng([lat, lng]);
  mapSearchInput.value = name;
  mapSuggestions.classList.remove("open");
  updateLocationUI(lat, lng, name, true);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".map-search-wrap")) {
    mapSuggestions.classList.remove("open");
  }
});

function requestUserLocation(isAuto = false) {
  if (!navigator.geolocation) {
    if (!isAuto) showToast("Tu navegador no permite geolocalización");
    return;
  }
  if (!isAuto) {
    showToast("Buscando tu ubicación exacta...");
  } else {
    selectedAddressText.textContent = "Detectando tu ubicación exacta por GPS...";
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      if (map && marker) {
        map.setView([latitude, longitude], 17);
        marker.setLatLng([latitude, longitude]);
      }
      reverseGeocode(latitude, longitude);
      if (isAuto) {
        showToast("Ubicación GPS detectada automáticamente");
      }
    },
    () => {
      if (isAuto) {
        selectedAddressText.textContent = "Lima, Perú (acepta el GPS, busca tu calle o mueve el pin)";
      } else {
        showToast("No se pudo obtener tu GPS. Mueve el pin manualmente en el mapa.");
      }
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

locateMeBtn.addEventListener("click", () => requestUserLocation(false));

mapStyleStreetBtn.addEventListener("click", () => {
  if (!map || !streetLayer || !satLayer) return;
  if (map.hasLayer(satLayer)) map.removeLayer(satLayer);
  if (!map.hasLayer(streetLayer)) streetLayer.addTo(map);
  mapContainer.classList.add("street-mode");
  mapStyleStreetBtn.classList.add("active");
  mapStyleSatBtn.classList.remove("active");
});

mapStyleSatBtn.addEventListener("click", () => {
  if (!map || !streetLayer || !satLayer) return;
  if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
  if (!map.hasLayer(satLayer)) satLayer.addTo(map);
  mapContainer.classList.remove("street-mode");
  mapStyleSatBtn.classList.add("active");
  mapStyleStreetBtn.classList.remove("active");
});

sendCoverageWhatsappBtn.addEventListener("click", () => {
  syncWhatsappLinks();
  notifyWhatsappSend();
});

// Event listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderPlans();
  });
});

function highlightSelectedCard(planId) {
  plansGrid.querySelectorAll(".plan-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.planId === planId);
  });
}

plansGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".plan-card");
  if (card) {
    selectedPlan = PLANS.find((p) => p.id === card.dataset.planId) || selectedPlan;
    highlightSelectedCard(card.dataset.planId);
    updateMessagePreview();
  }
  const trigger = e.target.closest("[data-select-plan]");
  if (trigger) {
    openOrderModal(trigger.dataset.selectPlan);
  }
});

[inputName, inputDistrict, inputAddress].forEach((input) => {
  input.addEventListener("input", updateMessagePreview);
});

messagePreview.addEventListener("input", () => {
  syncWhatsappLinks(messagePreview.value);
});

sendWhatsappBtn.addEventListener("click", () => {
  syncWhatsappLinks(messagePreview.value);
  notifyWhatsappSend();
});

modalClose.addEventListener("click", closeOrderModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeOrderModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
    closeOrderModal();
  }
});

waFloatBtn.addEventListener("click", () => {
  syncWhatsappLinks();
  notifyWhatsappSend();
});

heroWhatsappBtn.addEventListener("click", () => {
  syncWhatsappLinks();
  notifyWhatsappSend();
});

navContactBtn.addEventListener("click", () => {
  const sec = document.getElementById("cobertura");
  if (sec) sec.scrollIntoView({ behavior: "smooth" });
});

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("menu-open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navbar.classList.remove("menu-open"));
});

document.querySelectorAll(".faq-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const panel = item.querySelector(".faq-panel");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : "0px";
  });
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 12);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Init
renderPlans();
initCoverageMap();
updateMessagePreview();
requestUserLocation(true);
