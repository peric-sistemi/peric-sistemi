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
      const key = new URLSearchParams(location.search).get("kat") || "overview";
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
