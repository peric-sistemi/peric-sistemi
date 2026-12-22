/* PERIĆ SISTEMI – accessible, lightweight site interactions */
(() => {
  "use strict";

  // Provide a keyboard skip link on pages with a main landmark.
  const mainContent = document.querySelector("main");
  if (mainContent && !document.querySelector(".skip-link")) {
    if (!mainContent.id) mainContent.id = "main-content";
    const skipLink = document.createElement("a");
    skipLink.className = "skip-link";
    skipLink.href = "#" + mainContent.id;
    skipLink.textContent = "Preskoči na sadržaj";
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  const header = document.querySelector("header");
  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 50);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector("#main-nav");
  // Keep the quote-request path visible on desktop and mobile navigation.
  const estimatePath = "/brza-procena.html";
  if (mainNav) {
    const list = mainNav.querySelector("ul");
    if (list && !list.querySelector('a[href="' + estimatePath + '"]')) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = estimatePath;
      link.textContent = "Brza procena";
      item.appendChild(link);
      list.appendChild(item);
    }

    // Keep the video portfolio alongside the photo gallery in the global menu.
    if (list && !list.querySelector('a[href="/video-radovi.html"]')) {
      const galleryLink = list.querySelector('a[href="/galerija.html"], a[href="galerija.html"]');
      if (galleryLink) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "/video-radovi.html";
        link.textContent = "Video radovi";
        galleryLink.closest("li").after(item);
        item.appendChild(link);
      }
    }
  }


  // Keep the existing navigation and add a progressively enhanced product menu.
  if (mainNav) {
    const equipment = mainNav.querySelector('a[href="/oprema.html"], a[href="oprema.html"]');
    if (equipment) {
      const parent = equipment.closest("li");
      parent.classList.add("ps-menu-parent");
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "ps-menu-toggle";
      toggle.setAttribute("aria-label", "Otvori kategorije opreme");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "ps-equipment-menu");
      toggle.textContent = "▾";
      const panel = document.createElement("div");
      panel.id = "ps-equipment-menu";
      panel.className = "ps-menu-panel";
      panel.hidden = true;
      const groups = [
        ["Motori i rampe", [["klizne","Motori za klizne kapije"],["dvokrilne","Motori za dvokrilne kapije"],["rampe","Parking rampe"],["garazna","Motori za garažna vrata"]]],
        ["Dodatna oprema", [["daljinci","Daljinski upravljači"],["senzori","Fotoćelije i senzori"],["centrale","Upravljačke centrale"],["prijemnici","Radio-prijemnici"],["letve","Zupčaste letve"],["ostalo","Signalizacija, brave i moduli"]]]
      ];
      groups.forEach(([title, links]) => {
        const group = document.createElement("div");
        const label = document.createElement("strong");
        label.textContent = title;
        group.append(label);
        links.forEach(([key, name]) => {
          const a = document.createElement("a");
          a.href = "/oprema.html?kat=" + key + "#catalog-products";
          a.textContent = name;
          group.append(a);
        });
        panel.append(group);
      });
      const full = document.createElement("a");
      full.href = "/oprema.html";
      full.className = "ps-menu-all";
      full.textContent = "Pregled kompletnog kataloga →";
      const calculator = document.createElement("a");
      calculator.href = "/kalkulator-opreme.html";
      calculator.className = "ps-menu-all";
      calculator.textContent = "Kalkulator – izbor motora i rampe →";
      panel.append(full, calculator);
      parent.append(toggle, panel);
      const setOpen = (open) => {
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Zatvori kategorije opreme" : "Otvori kategorije opreme");
      };
      toggle.addEventListener("click", () => setOpen(panel.hidden));
      document.addEventListener("click", (e) => { if (!parent.contains(e.target)) setOpen(false); });
      parent.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); toggle.focus(); } });
      if (navToggle) navToggle.addEventListener("click", () => setOpen(false));
    }
  }

  // Compact navigation: all secondary destinations remain available behind one disclosure.
  if (mainNav) {
    const logo = header?.querySelector('.logo');
    if (logo && !logo.querySelector('.ps-wordmark')) {
      const mark = document.createElement('span');
      mark.className = 'ps-wordmark';
      mark.innerHTML = '<strong>PERIĆ SISTEMI</strong><small>Automatika i elektroinstalacije</small>';
      logo.append(mark);
    }
    const list = mainNav.querySelector('ul');
    const secondary = ['Područje rada','O nama','Video radovi','Vodiči'];
    if (list) {
      const items = [...list.children].filter(li => secondary.includes(li.querySelector('a')?.textContent.trim()));
      if (items.length) {
        const li = document.createElement('li');
        li.className = 'ps-more';
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = 'Više ▾';
        const panel = document.createElement('div');
        panel.className = 'ps-more-panel';
        items.forEach(item => { panel.append(item.querySelector('a')); item.remove(); });
        details.append(summary, panel); li.append(details); list.append(li);
        document.addEventListener('click', e => { if (!li.contains(e.target)) details.open = false; });
        details.addEventListener('keydown', e => { if (e.key === 'Escape') { details.open = false; summary.focus(); } });
      }
    }
    mainNav.querySelectorAll('a').forEach(a => {
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname === location.pathname && !url.search && !url.hash) a.setAttribute('aria-current','page');
    });
    const equipmentToggle = mainNav.querySelector('.ps-menu-toggle');
    if (equipmentToggle) equipmentToggle.addEventListener('click', () => mainNav.querySelectorAll('.ps-more details').forEach(d => d.open = false));
  }
  // Provide a stable fallback for category imagery without replacing original product media.
  document.querySelectorAll('.ps-visual img').forEach(img => {
    const fail = () => img.classList.add('ps-missing');
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });
  // External product photos may be blocked by the original server. Keep product details usable.
  document.querySelectorAll('img.product-photo').forEach(img => {
    const fail = () => {
      if (img.classList.contains('ps-missing')) return;
      img.classList.add('ps-missing');
      const placeholder = document.createElement('div');
      placeholder.className = 'ps-photo-unavailable';
      placeholder.textContent = 'Fotografija trenutno nije dostupna. Pogledajte detalje i dokumentaciju modela.';
      img.after(placeholder);
    };
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });
  // Accessible full-size gallery preview; original image links and captions remain available.
  if (document.body.classList.contains('ps-gallery-page') && typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog');
    dialog.className = 'ps-img-dialog';
    dialog.innerHTML = '<button type="button" aria-label="Zatvori fotografiju">Zatvori ×</button><img alt=""><p></p>';
    document.body.append(dialog);
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    document.querySelectorAll('.gallery .item img').forEach(img => {
      const enlarge = () => {
        dialog.querySelector('img').src = img.currentSrc || img.src;
        dialog.querySelector('img').alt = img.alt;
        dialog.querySelector('p').textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
        dialog.showModal();
      };
      img.tabIndex = 0; img.setAttribute('role','button'); img.setAttribute('aria-label','Uvećaj fotografiju: '+img.alt);
      img.addEventListener('click', enlarge);
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enlarge(); } });
    });
  }

  // Mirror the video portfolio link in the footer wherever the photo gallery is listed.
  const footer = document.querySelector("footer");
  if (footer && !footer.querySelector('a[href="/video-radovi.html"], a[href="video-radovi.html"]')) {
    const galleryFooterLink = footer.querySelector('a[href="/galerija.html"], a[href="galerija.html"]');
    if (galleryFooterLink) {
      const item = document.createElement("p");
      const link = document.createElement("a");
      link.href = "/video-radovi.html";
      link.textContent = "Video radovi";
      item.appendChild(link);
      galleryFooterLink.closest("p")?.after(item);
    }
  }

  // Expose the current video page to assistive technology and active-state styling.
  if (window.location.pathname === "/video-radovi.html") {
    const videoLink = document.querySelector('#main-nav a[href="/video-radovi.html"]');
    if (videoLink) videoLink.setAttribute("aria-current", "page");
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("mobile-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Zatvori meni" : "Otvori meni");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("mobile-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Otvori meni");
      });
    });
  }

  // Reuse existing portfolio footage; don't download or autoplay third-party reels.
  document.querySelectorAll(".ps-demo[data-reel]").forEach(demo => {
    demo.addEventListener("toggle", () => {
      const player = demo.querySelector(".ps-demo-player");
      if (!player) return;
      if (!demo.open) { player.replaceChildren(); return; }
      if (player.firstChild || !/^[A-Za-z0-9_-]+$/.test(demo.dataset.reel)) return;
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.instagram.com/reel/" + demo.dataset.reel + "/embed/";
      iframe.title = "Video primer – " + (demo.querySelector("summary strong")?.textContent || "Perić Sistemi");
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      player.append(iframe);
    });
  });

  // Client-side product catalogue search (does not send or store query data).
  const catalogInput = document.getElementById("catalog-search-input");
  const catalogStatus = document.getElementById("catalog-search-status");
  const catalogEmpty = document.getElementById("catalog-search-empty");
  if (catalogInput) {
    const cards = [...document.querySelectorAll(".catalog-grid .catalog-card")];
    const categoryLinks = [...document.querySelectorAll("[data-catalog-category]")];
    const brandSelect = document.getElementById("ps-brand");
    const entries = cards.map((card) => ({
      card,
      category: card.dataset.category || "",
      heading: (card.querySelector("h2")?.textContent || "").toLocaleLowerCase("sr-Latn"),
      items: [...card.querySelectorAll(".model-list > li")]
    }));
    const valid = new Set(["overview", "all", ...entries.map(e => e.category)]);
    const normalize = (str) => str.toLocaleLowerCase("sr-Latn").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "dj");
    const categoryFromURL = () => {
      const anchor = location.hash.startsWith("#proizvod-") ? document.getElementById(location.hash.slice(1)) : null;
      const key = new URLSearchParams(location.search).get("kat") || anchor?.closest(".catalog-card")?.dataset.category || "overview";
      return valid.has(key) ? key : "overview";
    };
    let selected = categoryFromURL();
    const showSelectedDemo = () => {
      entries.forEach(({card, category}) => {
        const demo = card.querySelector(".ps-demo");
        if (demo && demo.open && category !== selected) demo.open = false;
      });
      // The visible video preview stays available without forced third-party loading.
    };
    const filterCatalog = () => {
      const query = normalize(catalogInput.value.trim());
      const brand = normalize(brandSelect?.value || "");
      let visible = 0, total = 0;
      entries.forEach(({ card, category, heading, items }) => {
        let cardVisible = 0;
        items.forEach((item) => {
          total++;
          const searchable = normalize(item.textContent || "");
          const name = normalize(item.dataset.productName || searchable);
          const matches = (selected === "all" || selected === category || (selected === "overview" && Boolean(query || brand))) &&
            (!brand || name.includes(brand)) &&
            (!query || query.split(/\s+/).every(term => (normalize(heading) + " " + searchable).includes(term)));
          item.hidden = !matches;
          if (matches) { visible++; cardVisible++; }
        });
        card.hidden = items.length > 0 && cardVisible === 0;
      });
      categoryLinks.forEach(a => {
        if (a.dataset.catalogCategory === selected) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      const overview = selected === "overview" && !query && !brand;
      if (catalogStatus) catalogStatus.textContent = overview ? "Izaberite kategoriju ili pretražite svih " + total + " stavki." : "Prikazano " + visible + " od " + total + " stavki iz kataloga.";
      if (catalogEmpty) catalogEmpty.hidden = overview || visible !== 0;
    };
    categoryLinks.forEach(a => a.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      selected = a.dataset.catalogCategory;
      const url = new URL(location.href);
      if (selected === "overview") url.searchParams.delete("kat"); else url.searchParams.set("kat", selected);
      url.hash = "catalog-products";
      history.pushState(null, "", url);
      showSelectedDemo();
      filterCatalog();
      if (selected !== "overview") document.querySelector(".catalog-grid")?.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    }));
    window.addEventListener("popstate", () => { selected = categoryFromURL(); showSelectedDemo(); filterCatalog(); });
    catalogInput.addEventListener("input", filterCatalog);
    brandSelect?.addEventListener("change", filterCatalog);
    filterCatalog();
    if (location.hash.startsWith("#proizvod-")) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({block:"center"}));
    }
  }

  // Smooth-scroll only valid in-page anchors; ignore href="#" placeholders.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href.length < 2) return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  });

  // Keep the footer year current without replacing other footer content.
  const copyright = document.querySelector(".copyright");
  if (copyright) {
    copyright.textContent = `© ${new Date().getFullYear()} Perić Sistemi. Sva prava zadržana.`;
  }
})();


// An unavailable third-party product image must not leave a broken icon.
document.querySelectorAll('img.product-photo, .ps-visual-product img').forEach(img => {
  function fallback() {
    if (img.classList.contains('ps-missing')) return;
    img.classList.add('ps-missing');
    img.hidden = true;
    if (img.classList.contains('product-photo')) {
      const label = document.createElement('div');
      label.className = 'ps-photo-unavailable';
      label.textContent = 'Fotografija trenutno nije dostupna';
      img.after(label);
    }
  }
  img.addEventListener('error', fallback, { once: true });
  if (img.complete && !img.naturalWidth) fallback();
});

// Optional first-party consent for GA4. No Google Analytics tag loads before consent.
(() => {
  "use strict";
  if (location.hostname !== "pericsistemi.rs" && location.hostname !== "www.pericsistemi.rs") return;
  const ID = "G-E38RH8X79S";
  const KEY = "ps-analytics-consent-v1";
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const disabled = "ga-disable-" + ID;
  let state = "";
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && (saved.choice === "yes" || saved.choice === "no") && Date.now() - saved.time < MAX_AGE) state = saved.choice;
  } catch (_) { /* Fail closed if storage is unavailable. */ }
  window[disabled] = true;
  let started = false;
  const consent = analytics => ({
    analytics_storage: analytics, ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied"
  });
  // Keep only exact, public campaign labels; never transmit arbitrary query or form values.
  const canonicalPath = location.pathname === "/index.html" ? "/" : location.pathname;
  const page = new URL(location.origin + canonicalPath);
  const query = new URLSearchParams(location.search);
  const knownCampaigns = [
    ["google", "organic", "business_profile"],
    ["youtube", "social", "profile"],
    ["instagram", "social", "profile"],
    ["facebook", "social", "profile"],
    ["linkedin", "social", "profile"],
    ["bing", "organic", "business_profile"],
    ["apple", "organic", "business_profile"]
  ];
  const campaign = knownCampaigns.find(([s,m,c]) =>
    query.get("utm_source") === s && query.get("utm_medium") === m && query.get("utm_campaign") === c);
  if (campaign) {
    const [s,m,c] = campaign;
    page.search = new URLSearchParams({utm_source:s,utm_medium:m,utm_campaign:c}).toString();
  }
  const pageLocation = page.href;
  let pageReferrer = "";
  try {
    const ref = new URL(document.referrer);
    if (/^https?:$/.test(ref.protocol)) pageReferrer = ref.origin + "/";
  } catch (_) { /* No referrer. */ }
  const pageFields = {page_location: pageLocation, page_referrer: pageReferrer};
  const track = name => {
    if (state === "yes" && started) window.gtag("event", name, pageFields);
  };
  const start = () => {
    if (started || state !== "yes") return;
    started = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", consent("denied"));
    window.gtag("consent", "update", consent("granted"));
    window.gtag("js", new Date());
    window.gtag("config", ID, {...pageFields, send_page_view: false,
      allow_google_signals: false, allow_ad_personalization_signals: false});
    window.gtag("event", "page_view", pageFields);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    script.referrerPolicy = "strict-origin";
    document.head.append(script);
  };
  const removeAnalyticsCookies = () => {
    document.cookie.split(";").map(c => c.split("=")[0].trim())
      .filter(n => /^_ga(?:_|$)/.test(n)).forEach(n => {
        for (const domain of ["", "; domain=" + location.hostname, "; domain=.pericsistemi.rs"]) {
          document.cookie = n + "=; Max-Age=0; path=/" + domain + "; SameSite=Lax; Secure";
        }
      });
  };

  const style = document.createElement("style");
  style.textContent = `
    #ps-analytics-choice{position:fixed;z-index:10001;left:16px;bottom:16px;max-width:420px;width:calc(100% - 32px);box-sizing:border-box;padding:18px;background:#17191b;color:#fff;border:1px solid #4d4d4d;border-radius:14px;box-shadow:0 8px 36px #0005;font-family:inherit;font-size:14px;line-height:1.45;max-height:calc(100dvh - 32px);overflow:auto}
    #ps-analytics-choice[hidden]{display:none!important}
    #ps-analytics-choice strong{display:block;font-size:17px;margin-bottom:6px;color:#fff}
    #ps-analytics-choice p{margin:0 0 12px;color:#ececec;font-size:13px}
    #ps-analytics-choice a{color:#ffad69;text-decoration:underline}
    #ps-analytics-choice .ps-consent-actions{display:flex;flex-wrap:wrap;gap:8px}
    #ps-analytics-choice button{flex:1;min-width:115px;margin:0;padding:10px 14px;border:1px solid #ff923b;border-radius:8px;background:#292b2e;color:white;font:inherit;font-weight:650;cursor:pointer}
    #ps-analytics-choice button:hover,#ps-analytics-choice button:focus-visible{background:#51351f;outline:2px solid #ffad69;outline-offset:2px}
    .ps-consent-settings{background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:8px 0}
    @media(max-width:480px){#ps-analytics-choice{left:8px;bottom:8px;width:calc(100% - 16px);padding:14px}}
  `;
  document.head.append(style);
  const panel = document.createElement("section");
  panel.id = "ps-analytics-choice";
  panel.setAttribute("aria-labelledby", "ps-consent-title");
  panel.innerHTML = '<strong id="ps-consent-title">Podešavanja privatnosti</strong><p>Opcioni analitički kolačići pomažu nam da unapredimo sajt. Bez vašeg pristanka ne pokrećemo Google Analytics. <a href="/politika-privatnosti.html">Politika privatnosti</a>.</p><div class="ps-consent-actions"><button type="button" data-choice="no">Odbij analitiku</button><button type="button" data-choice="yes">Prihvati analitiku</button></div>';
  document.body.append(panel);
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "ps-consent-settings";
  settings.textContent = "Podešavanja analitike";
  settings.setAttribute("aria-controls", panel.id);
  (document.querySelector("footer .copyright") || document.querySelector("footer") || document.body).append(document.createElement("br"), settings);
  const show = open => {
    panel.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
  };
  show(!state);
  settings.addEventListener("click", () => {
    show(true);
    panel.querySelector("button").focus();
  });
  panel.addEventListener("click", e => {
    const button = e.target.closest("button[data-choice]");
    if (!button) return;
    const next = button.dataset.choice;
    try { localStorage.setItem(KEY, JSON.stringify({choice: next, time: Date.now()})); } catch (_) {}
    state = next;
    show(false);
    if (next === "yes") start();
    else {
      window[disabled] = true;
      removeAnalyticsCookies();
      // Reload to remove the already-loaded tag; no rejected-consent pings.
      if (started) location.reload();
    }
  });
  if (state === "yes") start();
  else removeAnalyticsCookies();
  // Events contain only a fixed event name and sanitized page metadata, never form values or link destinations.
  document.addEventListener("click", e => {
    const target = e.target instanceof Element ? e.target : null;
    const a = target?.closest("a[href]");
    if (a) {
      const href = a.getAttribute("href") || "";
      if (/^tel:/i.test(href)) track("contact_phone_click");
      else if (/^mailto:/i.test(href)) track("contact_email_click");
      else {
        try {
          const url = new URL(href, location.origin);
          if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) track("contact_whatsapp_click");
          else if (["instagram.com", "www.instagram.com"].includes(url.hostname)) track("instagram_click");
          else if (["youtube.com", "www.youtube.com", "youtu.be"].includes(url.hostname)) track("youtube_click");
          else if (["facebook.com", "www.facebook.com", "fb.com"].includes(url.hostname)) track("facebook_click");
        } catch (_) {}
      }
    }
    if (target?.closest("#send-whatsapp")) track("contact_whatsapp_click");
    if (target?.closest(".selector-action")) track("calculator_use");
  }, true);
  document.addEventListener("submit", e => {
    if (e.target.id === "equipment-calculator") track("calculator_use");
    if (e.target.id === "estimate-form") track("estimate_whatsapp_click");
  }, true);
  window.addEventListener("storage", e => {
    if (e.key === KEY && started) {
      try {
        if (JSON.parse(e.newValue || "null")?.choice === "yes") return;
      } catch (_) {}
      window[disabled] = true; removeAnalyticsCookies(); location.reload();
    }
  });
})();
