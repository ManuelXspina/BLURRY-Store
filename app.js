const ASSETS = {
  hero: "https://res.cloudinary.com/ubpzttha/image/upload/v1796075938/WhatsApp_Image_2026-11-30_at_4.35.33_PM.jpg",
  gorraAmiri: "https://res.cloudinary.com/ubpzttha/image/upload/v1796075937/WhatsApp_Image_2026-11-30_at_4.34.38_PM.jpg",
  gorraUrban: "https://res.cloudinary.com/ubpzttha/image/upload/v1796075937/WhatsApp_Image_2026-11-30_at_4.35.27_PM.jpg",
  gafas: "https://res.cloudinary.com/ubpzttha/image/upload/v1796075936/WhatsApp_Image_2026-11-30_at_4.22.08_PM.jpg",
  contacto: "https://res.cloudinary.com/ubpzttha/image/upload/v1796075895/WhatsApp_Image_2026-11-30_at_4.22.08_PM_1.jpg",
  logoNav: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076104/blurry-icons-10.png",
  logoPildora: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076105/blurry-icons-11.png",
  formaRoja: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076105/blurry-icons-12.png",
  logoFooter: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076104/blurry-icons-10.png",
  morralWhiteEssence: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076937/WhatsApp_Image_2026-11-30_at_5.14.16_PM.jpg",
  gorraBlurryBlood: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076920/Gorraemblema_rojo.png",
  gorraBlackEssence: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076920/Gorra_negra_BLURRY.png",
  glassesRubyCollection: "https://res.cloudinary.com/ubpzttha/image/upload/v1796076918/Gafas_rojas_Bs.png"
};

const PRODUCTS = [
  {
    id: "p1",
    nombre: "Gorra Amiri",
    categoria: "Gorras",
    imagen: ASSETS.gorraAmiri,
    tags: ["gorra", "amiri", "urbano", "accesorio"]
  },
  {
    id: "p2",
    nombre: "Gorra El Urbano",
    categoria: "Urban",
    imagen: ASSETS.gorraUrban,
    tags: ["gorra", "urbano", "street", "accesorio"]
  },
  {
    id: "p3",
    nombre: "Gafas Oakley Envolvente",
    categoria: "Gafas",
    imagen: ASSETS.gafas,
    tags: ["gafas", "oakley", "envolvente", "accesorio"]
  },
  {
    id: "p4",
    nombre: "Mochila Undergold",
    categoria: "Urban",
    imagen: ASSETS.gorraUrban,
    tags: ["mochila", "undergold", "urban", "bolso"]
  },
  {
    id: "p5",
    nombre: "Morral White Essence",
    categoria: "Urban",
    imagen: ASSETS.morralWhiteEssence,
    tags: ["morral", "white", "essence", "urban", "bolso"]
  },
  {
    id: "p6",
    nombre: "Gorra BLURRY blood",
    categoria: "Gorras",
    imagen: ASSETS.gorraBlurryBlood,
    tags: ["gorra", "blurry", "blood", "roja", "urbano"]
  },
  {
    id: "p7",
    nombre: "Gorra Black essence",
    categoria: "Gorras",
    imagen: ASSETS.gorraBlackEssence,
    tags: ["gorra", "black", "essence", "negra", "urbano"]
  },
  {
    id: "p8",
    nombre: "Glasses Ruby Collection",
    categoria: "Gafas",
    imagen: ASSETS.glassesRubyCollection,
    tags: ["gafas", "glasses", "ruby", "collection", "rojas"]
  }
];

const CONTACTO = {
  whatsapp: "573016452870",
  instagram: "blurry_storex",
  email: "blurrycaps@gmail.com"
};

const PAGE_TITLES = {
  inicio: "BLURRY | Inicio",
  productos: "BLURRY | Productos",
  contactanos: "BLURRY | Contáctanos",
  "quienes-somos": "BLURRY | Quiénes Somos"
};

const VALID_PAGES = Object.keys(PAGE_TITLES);

const state = {
  search: "",
  category: "Todos"
};

function cl(url, ancho) {
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${ancho}/`);
}

function track(evento, datos = {}) {
  console.debug("[track]", evento, datos);
}

function normalizeText(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function whatsappUrl(message) {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(message)}`;
}

function getPageFromHash() {
  const hash = window.location.hash.replace("#", "").trim();
  return VALID_PAGES.includes(hash) ? hash : "inicio";
}

const pages = Array.from(document.querySelectorAll(".page"));
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const menuToggle = document.querySelector(".menu-toggle");
const navLinksContainer = document.getElementById("nav-links");
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const catalogGrid = document.getElementById("catalog-grid");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");
const emptyWhatsapp = document.getElementById("empty-whatsapp");
const catalogReset = document.getElementById("catalog-reset");

function initAssets() {
  const navLogo = document.getElementById("nav-logo");
  navLogo.src = cl(ASSETS.logoNav, 88);
  navLogo.width = 44;
  navLogo.height = 44;

  const navPillLogo = document.getElementById("nav-pill-logo");
  navPillLogo.src = cl(ASSETS.logoPildora, 56);

  const footerLogo = document.getElementById("footer-logo");
  footerLogo.src = cl(ASSETS.logoFooter, 600);
  footerLogo.width = 323;
  footerLogo.height = 150;

  const heroShape = document.getElementById("hero-shape");
  heroShape.src = cl(ASSETS.formaRoja, 300);

  const heroImage = document.getElementById("hero-image");
  heroImage.src = cl(ASSETS.hero, 1200);

  document.getElementById("cat-gorras-img").src = cl(ASSETS.gorraAmiri, 700);
  document.getElementById("cat-urban-img").src = cl(ASSETS.gorraUrban, 700);
  document.getElementById("cat-gafas-img").src = cl(ASSETS.gafas, 700);

  document.getElementById("contact-image").src = cl(ASSETS.contacto, 1100);

  const waGeneral = whatsappUrl("Hola BLURRY, quiero más información sobre sus productos.");
  const contactWhatsapp = document.getElementById("contact-whatsapp");
  contactWhatsapp.href = waGeneral;

  const footerInstagram = document.getElementById("footer-instagram");
  footerInstagram.href = `https://instagram.com/${CONTACTO.instagram}`;
  footerInstagram.textContent = `@${CONTACTO.instagram}`;

  const footerPhone = document.getElementById("footer-phone");
  footerPhone.href = `https://wa.me/${CONTACTO.whatsapp}`;
  footerPhone.textContent = "+57 301 6452870";

  const footerEmail = document.getElementById("footer-email");
  footerEmail.href = `mailto:${CONTACTO.email}`;
  footerEmail.textContent = CONTACTO.email;
}

function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  navLinksContainer.classList.remove("is-open");
}

function setActiveNav(pageId) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === pageId;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function showPage(pageId) {
  pages.forEach((page) => {
    const isActive = page.id === pageId;
    page.hidden = !isActive;
  });
}

function navigate() {
  const rawHash = window.location.hash.replace("#", "").trim();
  const pageId = getPageFromHash();

  if (!rawHash || !VALID_PAGES.includes(rawHash)) {
    if (window.location.hash !== "#inicio") {
      window.location.replace("#inicio");
      return;
    }
  }

  showPage(pageId);
  setActiveNav(pageId);
  document.title = PAGE_TITLES[pageId] || "BLURRY";
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "auto" });

  track("page_view", { page: pageId });
}

function getFilteredProducts() {
  const query = normalizeText(state.search);
  const terms = query ? query.split(/\s+/).filter(Boolean) : [];

  return PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "Todos" || product.categoria === state.category;
    if (!matchesCategory) return false;
    if (terms.length === 0) return true;

    const haystack = normalizeText([
      product.nombre,
      product.categoria,
      ...(product.tags || [])
    ].join(" "));

    return terms.every((term) => haystack.includes(term));
  });
}

function setCategory(category) {
  state.category = category;
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle("is-active", active);
    if (btn.classList.contains("chip")) {
      btn.setAttribute("aria-pressed", String(active));
    }
  });
  track("filter_category", { category });
  render();
}

function updateResultsCount(count, query) {
  if (count === 0) {
    resultsCount.textContent = query
      ? `Sin resultados para «${query}»`
      : "Sin resultados";
    return;
  }
  const label = count === 1 ? "producto" : "productos";
  resultsCount.textContent = `${count} ${label}`;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const waMsg = `Hola BLURRY, quiero preguntar por el producto: ${product.nombre}`;
  const waHref = whatsappUrl(waMsg);

  card.innerHTML = `
    <div class="product-media">
      <img src="${cl(product.imagen, 600)}" alt="${product.nombre}" width="600" height="600" loading="lazy">
    </div>
    <div class="product-body">
      <p class="product-category">${product.categoria}</p>
      <h3 class="product-name">${product.nombre}</h3>
      <a class="btn btn-primary product-whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer" data-product="${product.nombre}">
        Preguntar por WhatsApp
      </a>
    </div>
  `;

  return card;
}

function render() {
  const filtered = getFilteredProducts();
  const query = state.search.trim();

  catalogGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.hidden = false;
    emptyMessage.textContent = query
      ? `Sin resultados para «${query}». Escríbenos y te ayudamos a encontrarlo.`
      : "No hay productos en esta categoría por ahora.";
    emptyWhatsapp.href = whatsappUrl(
      query
        ? `Hola BLURRY, busqué "${query}" y no encontré resultados. ¿Me pueden ayudar?`
        : "Hola BLURRY, quiero información sobre productos disponibles."
    );
  } else {
    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    filtered.forEach((product) => fragment.appendChild(createProductCard(product)));
    catalogGrid.appendChild(fragment);
  }

  updateResultsCount(filtered.length, query);
}

function initEvents() {
  window.addEventListener("hashchange", navigate);
  window.addEventListener("load", navigate);

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
    navLinksContainer.classList.toggle("is-open", !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    searchClear.hidden = state.search.length === 0;
    track("search", { query: state.search, category: state.category });
    render();
  });

  searchClear.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    searchClear.hidden = true;
    searchInput.focus();
    track("search_clear", { category: state.category });
    render();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      setCategory(category);
      if (btn.classList.contains("category-card")) {
        document.getElementById("results-count").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  catalogReset.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    searchClear.hidden = true;
    setCategory("Todos");
    document.getElementById("results-count").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.addEventListener("click", (e) => {
    const waLink = e.target.closest('a[href*="wa.me"]');
    if (!waLink) return;
    const product = waLink.dataset.product || null;
    track("whatsapp_click", {
      product,
      page: getPageFromHash(),
      href: waLink.href
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinksContainer.classList.contains("is-open")) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });
}

function init() {
  initAssets();
  initEvents();
  setCategory("Todos");
  navigate();
}

init();