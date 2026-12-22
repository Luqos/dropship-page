/**
 * bloomie. health & wellness — Storefront Interactivity
 * All dynamic DOM updates use safe DOM APIs (createElement / textContent / replaceChildren)
 * with zero HTML string injection.
 */

(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const state = {
    category: "all",
    query: "",
    activeSlide: 0,
    promoView: "wellness",
  };

  function buildWhatsAppUrl(message) {
    const rawNumber = String((SITE_CONFIG && SITE_CONFIG.whatsappNumber) || "");
    const digits = rawNumber.replace(/\D/g, "");
    const text = encodeURIComponent(String(message || SITE_CONFIG.defaultWhatsappGreeting || ""));
    return `https://wa.me/${digits}?text=${text}`;
  }

  function formatRM(amount) {
    const value = Number(amount);
    if (!Number.isFinite(value)) return "RM0.00";
    return `RM${value.toFixed(2)}`;
  }

  function createSvgIcon(paths, className = "icon", strokeMode = true) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    if (strokeMode) {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.7");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
    } else {
      svg.setAttribute("fill", "currentColor");
    }

    paths.forEach((def) => {
      const el = document.createElementNS(SVG_NS, def.tag || "path");
      Object.entries(def.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }

  function createWhatsAppIcon(className = "icon icon-sm") {
    return createSvgIcon(
      [
        {
          attrs: {
            d: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.8 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.29.15.49.22.56.34.07.12.07.72-.17 1.4Z",
          },
        },
      ],
      className,
      false
    );
  }

  function createCategoryIcon(name) {
    const map = {
      grid: [
        { tag: "rect", attrs: { x: "3", y: "3", width: "7", height: "7", rx: "1.5" } },
        { tag: "rect", attrs: { x: "14", y: "3", width: "7", height: "7", rx: "1.5" } },
        { tag: "rect", attrs: { x: "3", y: "14", width: "7", height: "7", rx: "1.5" } },
        { tag: "rect", attrs: { x: "14", y: "14", width: "7", height: "7", rx: "1.5" } },
      ],
      bolt: [{ attrs: { d: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z" } }],
      shield: [
        { attrs: { d: "M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z" } },
        { attrs: { d: "m9 12 2 2 4-4" } },
      ],
      spark: [
        { attrs: { d: "m12 3 1.9 5.3L19 10.2l-5.1 1.9L12 17.4l-1.9-5.3L5 10.2l5.1-1.9L12 3Z" } },
        { attrs: { d: "m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" } },
      ],
      leaf: [
        { attrs: { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" } },
        { attrs: { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" } },
      ],
      gift: [
        { tag: "rect", attrs: { x: "3", y: "8", width: "18", height: "4", rx: "1" } },
        { attrs: { d: "M12 8v13" } },
        { attrs: { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" } },
        { attrs: { d: "M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" } },
      ],
    };
    return createSvgIcon(map[name] || map.grid, "", true);
  }

  function bindStaticWhatsAppAndSocialLinks() {
    document.querySelectorAll("[data-wa-message]").forEach((anchor) => {
      const msg = anchor.getAttribute("data-wa-message");
      anchor.setAttribute("href", buildWhatsAppUrl(msg));
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });

    if (SITE_CONFIG && SITE_CONFIG.social) {
      document.querySelectorAll("[data-social]").forEach((anchor) => {
        const key = anchor.getAttribute("data-social");
        const url = SITE_CONFIG.social[key];
        if (typeof url === "string" && /^https:\/\//.test(url)) {
          anchor.setAttribute("href", url);
        }
      });
    }
  }

  function renderCategories() {
    const bar = document.getElementById("category-bar");
    if (!bar) return;

    const nodes = CATEGORIES.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-category", cat.id);
      const isActive = cat.id === state.category;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));

      btn.appendChild(createCategoryIcon(cat.icon));

      const label = document.createElement("span");
      label.textContent = cat.label;
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        state.category = cat.id;
        updateCategoryActiveState();
        renderProducts();
        const shop = document.getElementById("shop");
        if (shop) shop.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      return btn;
    });

    bar.replaceChildren(...nodes);
  }

  function updateCategoryActiveState() {
    document.querySelectorAll(".cat-btn").forEach((btn) => {
      const active = btn.getAttribute("data-category") === state.category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        state.category === "all" || product.categories.includes(state.category);
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        product.name,
        product.subtitle,
        product.badge,
        product.description,
        ...product.categories,
        ...product.highlights,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    // Media
    const media = document.createElement("div");
    media.className = "product-media";

    const imgBtn = document.createElement("button");
    imgBtn.type = "button";
    imgBtn.className = "product-img-btn";
    imgBtn.setAttribute("aria-label", `View details for ${product.name}`);
    imgBtn.addEventListener("click", () => openProductModal(product));

    const img = document.createElement("img");
    img.className = "product-img";
    img.src = product.image;
    img.alt = product.name;
    img.width = 640;
    img.height = 640;
    img.loading = "lazy";
    imgBtn.appendChild(img);
    media.appendChild(imgBtn);

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-badge";
      if (product.badgeTone === "promo") badge.classList.add("is-promo");
      if (product.badgeTone === "rose") badge.classList.add("is-rose");
      badge.textContent = product.badge;
      media.appendChild(badge);
    }

    const quickBtn = document.createElement("button");
    quickBtn.type = "button";
    quickBtn.className = "product-quick-btn";
    quickBtn.setAttribute("aria-label", `Quick view ${product.name}`);
    quickBtn.appendChild(
      createSvgIcon(
        [
          { attrs: { d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" } },
          { tag: "circle", attrs: { cx: "12", cy: "12", r: "3" } },
        ],
        "icon icon-xs",
        true
      )
    );
    quickBtn.addEventListener("click", () => openProductModal(product));
    media.appendChild(quickBtn);

    card.appendChild(media);

    // Body
    const body = document.createElement("div");
    body.className = "product-body";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "product-title-btn";
    titleBtn.textContent = product.name;
    titleBtn.addEventListener("click", () => openProductModal(product));
    body.appendChild(titleBtn);

    const sub = document.createElement("p");
    sub.className = "product-sub";
    sub.textContent = product.subtitle;
    body.appendChild(sub);

    const priceRow = document.createElement("div");
    priceRow.className = "product-price-row";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatRM(product.price);
    priceRow.appendChild(price);

    if (typeof product.originalPrice === "number") {
      const old = document.createElement("span");
      old.className = "product-price-old";
      old.textContent = formatRM(product.originalPrice);
      priceRow.appendChild(old);
    }
    body.appendChild(priceRow);

    const rating = document.createElement("div");
    rating.className = "product-rating";
    const star = document.createElement("span");
    star.className = "product-rating-star";
    star.textContent = "★";
    star.setAttribute("aria-hidden", "true");
    const ratingText = document.createElement("span");
    ratingText.textContent = `${product.rating} (${product.reviews})`;
    rating.appendChild(star);
    rating.appendChild(ratingText);
    body.appendChild(rating);

    const waBtn = document.createElement("a");
    waBtn.className = "product-wa-btn";
    waBtn.href = buildWhatsAppUrl(product.whatsappMessage);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.setAttribute("aria-label", `Order ${product.name} via WhatsApp`);
    waBtn.appendChild(createWhatsAppIcon("icon icon-xs"));
    const waLabel = document.createElement("span");
    waLabel.textContent = "Order via WhatsApp";
    waBtn.appendChild(waLabel);
    body.appendChild(waBtn);

    card.appendChild(body);
    return card;
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const status = document.getElementById("catalog-status");
    if (!grid) return;

    const filtered = getFilteredProducts();
    const activeCat = CATEGORIES.find((c) => c.id === state.category);
    const catName = activeCat ? activeCat.label : "All Products";

    if (status) {
      const suffix = state.query.trim()
        ? ` matching "${state.query.trim()}"`
        : state.category !== "all"
          ? ` in ${catName}`
          : "";
      status.textContent = `Showing ${filtered.length} wellness ${
        filtered.length === 1 ? "essential" : "essentials"
      }${suffix}`;
    }

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";

      const heading = document.createElement("h3");
      heading.textContent = "No matching products found";
      empty.appendChild(heading);

      const copy = document.createElement("p");
      copy.textContent =
        "Looking for another wellness item or bundle? Ask us directly on WhatsApp and we will check stock for you.";
      empty.appendChild(copy);

      const askBtn = document.createElement("a");
      askBtn.className = "btn btn-whatsapp btn-sm";
      askBtn.href = buildWhatsAppUrl(
        `Hi bloomie.! I'm looking for "${state.query.trim()}" — is it available?`
      );
      askBtn.target = "_blank";
      askBtn.rel = "noopener noreferrer";
      askBtn.textContent = "Ask on WhatsApp";
      empty.appendChild(askBtn);

      grid.replaceChildren(empty);
      return;
    }

    grid.replaceChildren(...filtered.map(createProductCard));
  }

  function openProductModal(product) {
    const dialog = document.getElementById("product-modal");
    const body = document.getElementById("modal-product-body");
    if (!dialog || !body) return;

    const img = document.createElement("img");
    img.className = "modal-product-img";
    img.src = product.image;
    img.alt = product.name;
    img.width = 640;
    img.height = 640;

    const info = document.createElement("div");

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "modal-badge";
      badge.textContent = product.badge;
      info.appendChild(badge);
    }

    const title = document.createElement("h2");
    title.className = "modal-title";
    title.id = "modal-product-title";
    title.textContent = product.name;
    info.appendChild(title);

    const sub = document.createElement("p");
    sub.className = "modal-sub";
    sub.textContent = product.subtitle;
    info.appendChild(sub);

    const priceRow = document.createElement("div");
    priceRow.className = "modal-price-row";
    const price = document.createElement("span");
    price.className = "modal-price";
    price.textContent = formatRM(product.price);
    priceRow.appendChild(price);
    if (typeof product.originalPrice === "number") {
      const old = document.createElement("span");
      old.className = "product-price-old";
      old.textContent = formatRM(product.originalPrice);
      priceRow.appendChild(old);
    }
    info.appendChild(priceRow);

    const desc = document.createElement("p");
    desc.className = "modal-desc";
    desc.textContent = product.description;
    info.appendChild(desc);

    const list = document.createElement("ul");
    list.className = "modal-highlights";
    product.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    info.appendChild(list);

    if (product.promoNote) {
      const note = document.createElement("p");
      note.className = "modal-promo-note";
      note.textContent = product.promoNote;
      info.appendChild(note);
    }

    const waBtn = document.createElement("a");
    waBtn.className = "btn btn-whatsapp";
    waBtn.href = buildWhatsAppUrl(product.whatsappMessage);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.appendChild(createWhatsAppIcon("icon icon-sm"));
    const waText = document.createElement("span");
    waText.textContent = "Order via WhatsApp";
    waBtn.appendChild(waText);
    info.appendChild(waBtn);

    body.replaceChildren(img, info);
    dialog.showModal();
  }

  function openCareModal(key) {
    const doc = CARE_DOCS && CARE_DOCS[key];
    const dialog = document.getElementById("care-modal");
    const body = document.getElementById("modal-care-body");
    if (!doc || !dialog || !body) return;

    const title = document.createElement("h2");
    title.className = "modal-care-title";
    title.id = "modal-care-title";
    title.textContent = doc.title;

    const nodes = [title];
    doc.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.className = "modal-care-p";
      p.textContent = text;
      nodes.push(p);
    });

    const waBtn = document.createElement("a");
    waBtn.className = "btn btn-whatsapp btn-sm";
    waBtn.href = buildWhatsAppUrl(
      `Hi bloomie.! I have a question about ${doc.title}.`
    );
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.appendChild(createWhatsAppIcon("icon icon-xs"));
    const label = document.createElement("span");
    label.textContent = "Ask on WhatsApp";
    waBtn.appendChild(label);
    nodes.push(waBtn);

    body.replaceChildren(...nodes);
    dialog.showModal();
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-modal");
        const dialog = document.getElementById(id);
        if (dialog && dialog.open) dialog.close();
      });
    });

    document.querySelectorAll("dialog.modal").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          dialog.close();
        }
      });
    });

    document.querySelectorAll("[data-care-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openCareModal(btn.getAttribute("data-care-key"));
      });
    });
  }

  function initHeroSlides() {
    const tabs = Array.from(document.querySelectorAll(".hero-tab"));
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const showcase = document.getElementById("hero-showcase");
    if (tabs.length === 0 || slides.length === 0) return;

    let timer = null;

    function setSlide(index) {
      state.activeSlide = index % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === state.activeSlide);
      });
      tabs.forEach((tab, i) => {
        const active = i === state.activeSlide;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    }

    function startTimer() {
      stopTimer();
      timer = window.setInterval(() => {
        setSlide((state.activeSlide + 1) % slides.length);
      }, 6500);
    }

    function stopTimer() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-slide-index"));
        if (Number.isInteger(idx) && idx >= 0 && idx < slides.length) {
          setSlide(idx);
          startTimer();
        }
      });
    });

    if (showcase) {
      showcase.addEventListener("mouseenter", stopTimer);
      showcase.addEventListener("mouseleave", startTimer);
      showcase.addEventListener("focusin", stopTimer);
      showcase.addEventListener("focusout", startTimer);
    }

    startTimer();
  }

  function initPromoSwitcher() {
    const img = document.getElementById("promo-photo-img");
    const btn = document.getElementById("promo-switch-btn");
    if (!img || !btn) return;

    btn.addEventListener("click", () => {
      if (state.promoView === "wellness") {
        state.promoView = "morning";
        img.src = "assets/images/banner-protein-pagi.jpg";
        img.alt = "Protein Pagi Set promo banner featuring ESP Vanilla, ESP Strawberry, and Vita-C Plus";
        btn.textContent = "View 12% Off Set";
      } else {
        state.promoView = "wellness";
        img.src = "assets/images/banner-share-wellness.jpg";
        img.alt = "ResV, Vivix, and Prebiotic plus Probiotic Raspberry promo banner";
        btn.textContent = "View Morning Set";
      }
    });
  }

  function initSearchAndControls() {
    const toggle = document.getElementById("search-toggle");
    const panel = document.getElementById("search-panel");
    const input = document.getElementById("search-input");
    const clear = document.getElementById("search-clear");
    const viewAll = document.getElementById("view-all-btn");

    if (toggle && panel && input) {
      toggle.addEventListener("click", () => {
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        toggle.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) input.focus();
      });

      input.addEventListener("input", () => {
        state.query = input.value;
        renderProducts();
      });
    }

    if (clear && input) {
      clear.addEventListener("click", () => {
        input.value = "";
        state.query = "";
        renderProducts();
        input.focus();
      });
    }

    if (viewAll) {
      viewAll.addEventListener("click", () => {
        state.category = "all";
        state.query = "";
        if (input) input.value = "";
        updateCategoryActiveState();
        renderProducts();
      });
    }
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("newsletter-email");
    const status = document.getElementById("newsletter-status");
    if (!form || !input || !status) return;

    // Basic allow-list email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = input.value.trim();

      if (!emailPattern.test(email)) {
        status.classList.add("is-error");
        status.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      // TODO(security): Connect to a server-side newsletter endpoint with CSRF protection
      // and rate limiting before storing subscriber addresses. Never log emails to console.
      status.classList.remove("is-error");
      status.textContent =
        "Thank you for joining bloomie.! Reach out on WhatsApp for instant promo alerts.";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindStaticWhatsAppAndSocialLinks();
    renderCategories();
    renderProducts();
    initModals();
    initHeroSlides();
    initPromoSwitcher();
    initSearchAndControls();
    initMobileMenu();
    initNewsletterForm();
  });
})();
