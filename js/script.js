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
  const actions = header?.querySelector('.header-buttons');
  if (actions && !actions.querySelector('.ps-viber')) {
    const chat = document.createElement('a');
    chat.href = 'viber://chat?number=%2B381655764215';
    chat.textContent = 'Viber';
    chat.className = 'ps-viber';
    actions.append(chat);
  }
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
      const technicalTools = document.createElement("div");
      technicalTools.className = "ps-menu-all";
      const techLabel = document.createElement("strong");
      techLabel.textContent = "Tehnički alati";
      technicalTools.append(techLabel);
      [
        ["/uporedi-motore-za-kapije.html", "Poređenje motora i rampi"],
        ["/kalkulator-ab-kota.html", "Kalkulator A/B kota"],
        ["/kompatibilnost-daljinaca.html", "Kompatibilnost daljinaca"],
        ["/biblioteka-uputstava.html", "Biblioteka originalnih uputstava"]
      ].forEach(([url, name]) => {
        const link = document.createElement("a");
        link.href = url;
        link.textContent = name;
        technicalTools.append(link);
      });
      panel.append(technicalTools);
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


  // Model-specific deep links to the independent tools.
  const detailProduct = document.querySelector(".ps-detail-main");
  if (detailProduct) {
    const catalogTools = {"nice-robus-rbs400.html":["nice-robus-rbs400-2025","sliding","Nice Robus RBS400 (2025)"],"nice-robus-rbs600.html":["nice-robus-rbs600-2025","sliding","Nice Robus RBS600 (2025)"],"nice-robus-800.html":["nice-robus-rbs800-2025","sliding","Nice Robus RBS800 (2025)"],"proizvod-faac-c721.html":["faac-c721","sliding","FAAC C721"],"faac-740.html":["faac-740-c-740-e","sliding","FAAC 740 C / 740 E"],"faac-741.html":["faac-741-c-741-e","sliding","FAAC 741 C / 741 E"],"proizvod-faac-746-c.html":["faac-746-c","sliding","FAAC 746 C"],"proizvod-faac-844-c.html":["faac-844-c","sliding","FAAC 844 C"],"faac-884-mc-3ph.html":["faac-884-mc-3ph","sliding","FAAC 884 MC 3PH"],"proizvod-key-automation-turbo-s-tus6324.html":["key-automation-turbo-s-tus6324","sliding","Key Automation TURBO S TUS6324"],"proizvod-key-automation-sun-5024.html":["key-automation-sun-5024","sliding","Key Automation SUN 5024"],"proizvod-cardin-slx624cb.html":["cardin-slx624cb","sliding","Cardin SLX624CB"],"cardin-sl524.html":["cardin-sl524cb","sliding","Cardin SL524CB"],"proizvod-faac-844-er.html":["faac-844-er","sliding","FAAC 844 ER"],"proizvod-nice-robus-rb400.html":["nice-robus-rb400","sliding","Nice Robus RB400"],"nice-road-400.html":["nice-road-rd400","sliding","Nice Road RD400"],"nice-robo-600.html":["nice-robo-600-ro600","sliding","Nice Robo 600 (RO600)"],"proizvod-faac-c720.html":["faac-c720","sliding","FAAC C720"],"cardin-slx824.html":["cardin-slx824-slx824cb","sliding","Cardin SLX824 / SLX824CB"],"cardin-slx1524.html":["cardin-slx1524-slx1524cb","sliding","Cardin SLX1524 / SLX1524CB"],"cardin-acefast.html":["cardin-sl-acefast-fast","sliding","Cardin SL ACEFAST (FAST)"],"proizvod-nice-toona-to4024.html":["nice-toona-to4024","swing","Nice Toona TO4024"],"proizvod-nice-toona-to5024.html":["nice-toona-to5024","swing","Nice Toona TO5024"],"faac-400-cbac.html":["faac-400-cbac","swing","FAAC 400 CBAC"],"faac-392-c.html":["faac-392-c","swing","FAAC 392 C"],"faac-415-l.html":["faac-415-l","swing","FAAC 415 L"],"key-star-kstar3224es.html":["key-automation-star-kstar3224es","swing","Key Automation STAR KSTAR3224ES"],"proizvod-nice-hyppo-hy7024.html":["nice-hyppo-hy7024","swing","Nice Hyppo HY7024"],"proizvod-nice-too3024.html":["nice-too3024","swing","Nice TOO3024"],"proizvod-nice-too4500-too4524.html":["nice-too4500-too4524","swing","Nice TOO4500 / TOO4524"],"proizvod-genius-g-bat-400-424-faac.html":["genius-g-bat-400-424-faac","swing","Genius G-BAT 400 / 424 (FAAC)"],"cardin-bl824.html":["cardin-bl824","swing","Cardin BL824"],"proizvod-genius-g-bat-300-324-faac.html":["genius-g-bat-300-324-faac","swing","Genius G-BAT 300 / 324 (FAAC)"],"proizvod-faac-615.html":["faac-615","barrier","FAAC 615"],"faac-615bpr.html":["faac-615-bpr","barrier","FAAC 615 BPR"],"faac-b680h.html":["faac-b680h","barrier","FAAC B680H"],"proizvod-cardin-barrier-68m.html":["cardin-barrier-68m","barrier","Cardin Barrier 6–8m"],"proizvod-faac-j275-ha.html":["faac-j275-ha","barrier","FAAC J275 HA"],"faac-b614.html":["faac-b614","barrier","FAAC B614"],"faac-620.html":["faac-620-standard-rapid","barrier","FAAC 620 Standard / Rapid"],"nice-sbar.html":["nice-s4bar-s-bar","barrier","Nice S4BAR (S-BAR)"],"proizvod-nice-m-bar-m3bar-m5bar-m7bar.html":["nice-m-bar-m3bar-m5bar-m7bar","barrier","Nice M-BAR (M3BAR / M5BAR / M7BAR)"],"proizvod-nice-l9bar-l-bar.html":["nice-l9bar-l-bar","barrier","Nice L9BAR (L-BAR)"],"proizvod-nice-spido-600.html":["nice-spido-600","garage","Nice Spido 600"],"proizvod-nice-spider-800-800w.html":["nice-spider-800-800w","garage","Nice Spider 800 / 800W"],"proizvod-nice-spider-1200blw.html":["nice-spider-1200blw","garage","Nice Spider 1200BLW"],"proizvod-faac-d600.html":["faac-d600","garage","FAAC D600"],"proizvod-faac-xp-20-d-xp-20b-d-lc.html":["faac-xp-20-d-xp-20b-d-lc","senzori","FAAC XP 20 D / XP 20B D LC"],"proizvod-faac-xp-20w-d.html":["faac-xp-20w-d","senzori","FAAC XP 20W D"],"proizvod-nice-epmb.html":["nice-epmb","senzori","Nice EPMB"],"proizvod-cardin-cdr999.html":["cardin-cdr999","senzori","Cardin CDR999"],"proizvod-faac-xp-20-b-bus-2easy.html":["faac-xp-20-b-bus-2easy","senzori","FAAC XP 20 B / BUS 2easy"],"proizvod-nice-era-eps.html":["nice-era-eps","senzori","Nice Era EPS"],"proizvod-faac-xt2-fds-xt4-fds-433868.html":["faac-xt2-fds-xt4-fds-433868","daljinci","FAAC XT2 FDS / XT4 FDS 433–868"],"proizvod-nice-era-one-on2e.html":["nice-era-one-on2e","daljinci","Nice Era One ON2E"],"proizvod-nice-era-one-on4e-on4efm.html":["nice-era-one-on4e-on4efm","daljinci","Nice Era One ON4E / ON4EFM"],"proizvod-cardin-s504-s508-4-kanala.html":["cardin-s504-s508-4-kanala","daljinci","Cardin S504 / S508 – 4 kanala"],"proizvod-cardin-txq504c2.html":["cardin-txq504c2","daljinci","Cardin TXQ504C2"],"proizvod-cardin-s449-4-kanala.html":["cardin-s449-4-kanala","daljinci","Cardin S449 – 4 kanala"],"proizvod-nice-era-inti2.html":["nice-era-inti2","daljinci","Nice Era INTI2"],"proizvod-faac-xr2n-xr4n.html":["faac-xr2n-xr4n","prijemnici","FAAC XR2N / XR4N"],"proizvod-faac-xr4-868-c.html":["faac-xr4-868-c","prijemnici","FAAC XR4 868 C"],"proizvod-nice-oxi.html":["nice-oxi","prijemnici","Nice OXI"],"proizvod-nice-oxibd.html":["nice-oxibd","prijemnici","Nice OXIBD"],"proizvod-key-automation-crem-12-celicna-zupcasta-letva.html":["key-automation-crem-12-celicna-zupcasta-letva","letve","Key Automation CREM-12 – čelična zupčasta letva"],"proizvod-key-automation-rn800-najlonska-zupcasta-letva.html":["key-automation-rn800-najlonska-zupcasta-letva","letve","Key Automation RN800 – najlonska zupčasta letva"],"proizvod-faac-e781s-lc-740d-e034-e721.html":["faac-e781s-lc-740d-e034-e721","centrale","FAAC E781S LC / 740D / E034 / E721"],"proizvod-faac-e045.html":["faac-e045","centrale","FAAC E045"],"proizvod-nice-moonclever-mc824h.html":["nice-moonclever-mc824h","centrale","Nice MoonClever MC824H"],"proizvod-faac-xled-signalna-lampa.html":["faac-xled-signalna-lampa","ostalo","FAAC XLED signalna lampa"],"proizvod-faac-elektricna-brava-12-v-ac.html":["faac-elektricna-brava-12-v-ac","ostalo","FAAC električna brava 12 V AC"],"proizvod-gsm-modul-xmbx4-wifi-i-lan-modul-xwbl.html":["gsm-modul-xmbx4-wifi-i-lan-modul-xwbl","ostalo","GSM modul XMBX4 / Wi‑Fi i LAN modul XWBL"],"proizvod-nice-era-eldc.html":["nice-era-eldc","ostalo","Nice Era ELDC"],"proizvod-cardin-dks-1000.html":["cardin-dks-1000","ostalo","Cardin DKS-1000"],"proizvod-nice-era-etp.html":["nice-era-etp","ostalo","Nice Era ETP"],"proizvod-nice-bidi-wifi.html":["nice-bidi-wifi","ostalo","Nice BiDi-WiFi"]};
    const model = catalogTools[location.pathname.split("/").pop()];
    const section = [...detailProduct.querySelectorAll("section")].find(s => /Dokumentacija i povezani vodiči/.test(s.querySelector("h2")?.textContent || ""));
    if (model && section) {
      const [id, group, name] = model;
      const box = document.createElement("p");
      box.className = "ps-detail-note";
      const destinations = [["/biblioteka-uputstava.html?q=" + encodeURIComponent(id), "Pronađi originalno uputstvo"]];
      if (["sliding","swing","barrier","garage"].includes(group)) destinations.push(["/uporedi-motore-za-kapije.html?model=" + encodeURIComponent(id), "Uporedi ovaj model"]);
      if (group === "swing") destinations.push(["/kalkulator-ab-kota.html", "Izračunaj A/B kote"]);
      if (["sliding","swing","barrier","garage","daljinci","prijemnici","centrale"].includes(group)) destinations.push(["/kompatibilnost-daljinaca.html?q=" + encodeURIComponent(id), "Proveri kompatibilnost"]);
      destinations.forEach(([url, title], index) => {
        if (index) box.append(document.createTextNode(" · "));
        const a = document.createElement("a");
        a.href = url;
        a.textContent = title;
        box.append(a);
      });
      section.append(box);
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
        for (const [href,label] of [
          ['/priprema-temelja-i-kablova.html','Temelji i kablovi'],
          ['/kalkulator-vetra-za-krilne-kapije.html','Kalkulator vetra']
        ]) {
          const link = document.createElement('a');
          link.href = href;
          link.textContent = label;
          panel.append(link);
        }
        if (actions) {
          const mobile = actions.cloneNode(true);
          mobile.className = 'ps-mobile-chat';
          panel.append(mobile);
        }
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
  // Fixed result events only. Never accept user-supplied values, photo data or message text.
  const toolEvents = new Set(["diagnosis_completed","compatibility_checked","project_created","ramp_quote_prepared"]);
  window.addEventListener("ps-tool-result", e => {
    if (toolEvents.has(e.detail)) track(e.detail);
  });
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

// Perić Sistemi AI savetnik
;(()=>{
if(document.querySelector('#ps-savetnik'))return
const api='https://peric-savetnik.milosperic93.workers.dev/chat'
const host=document.createElement('div')
host.id='ps-savetnik'
document.body.append(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box;font:inherit}section{position:fixed;bottom:max(19px,env(safe-area-inset-bottom));left:16px;z-index:9990;font:15px/1.45 system-ui;color:#202127;text-align:left}
button,a,input{border:0;border-radius:14px;padding:10px 13px;color:#181818;background:#ff8525;font-weight:650;cursor:pointer;text-decoration:none}
#start{border-radius:28px;box-shadow:0 4px 20px #0003;padding:13px 18px}
article{width:min(386px,calc(100vw - 32px));height:min(595px,calc(100dvh - 42px));background:#f5f5f4;border-radius:21px;box-shadow:0 8px 48px #0004;overflow:hidden;display:flex;flex-direction:column;border:1px solid #ddd}
[hidden]{display:none!important}header,form,nav{display:flex;align-items:center;gap:7px;padding:12px;background:white;flex-wrap:wrap}
header{background:#191a1c;color:white}strong{font-weight:750;flex:1}small{display:block;font-size:12px;color:#ffad69}header button{background:#303236;color:white;padding:8px}
main{flex:1;overflow:auto;padding:14px;overscroll-behavior:contain}p{background:white;border-radius:14px 14px 14px 3px;padding:11px 13px;margin:0 0 10px;max-width:93%;white-space:pre-line;overflow-wrap:anywhere}
.me{margin-left:auto;background:#ffe1c7;border-radius:14px 14px 3px 14px;width:fit-content}
nav{background:transparent;padding:0 12px 10px}nav button{border:1px solid #e47b25;background:white;font-size:14px}input{flex:1;min-width:0;background:#f3f4f5;font-weight:400;cursor:text;font-size:16px}
a{display:block;background:#174e39;color:white;text-align:center;margin-top:6px}.models{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.models a{color:#723000;background:#ffe1c7;font-size:14px;padding:8px 10px}footer{font-size:12px;padding:8px 13px;background:white;color:#51535a}
</style><section><button id="start" aria-expanded="false">💬 Pitajte savetnika</button><article hidden aria-label="Savetnik za automatiku"><header><strong>Perić Sistemi<small></small></strong><button id="new">Ispočetka</button><button id="close" aria-label="Zatvori">✕</button></header><main role="log" aria-live="polite"></main><nav></nav><form><input aria-label="Vaš odgovor" maxlength="600" autocomplete="off" required><button>Pošalji</button></form><footer></footer></article></section>`
const $=s=>root.querySelector(s),log=$('main'),input=$('input'),form=$('form'),nav=$('nav')
let history,values,questions,run=0,busy
function say(t,user=false){const p=document.createElement('p');p.textContent=t;if(user)p.className='me';log.append(p);log.scrollTop=log.scrollHeight}
function choices(list){nav.replaceChildren();for(const t of list){const b=document.createElement('button');b.textContent=t;b.onclick=()=>send(t);nav.append(b)}}
function contact(t){log.querySelector('.quote')?.remove();const a=document.createElement('a');a.className='quote';a.href='https://wa.me/381655764215?text='+encodeURIComponent('Pozdrav! '+t.slice(0,850));a.target='_blank';a.rel='noopener noreferrer';a.textContent='Zatražite ponudu preko WhatsApp-a ↗';log.append(a);log.scrollTop=log.scrollHeight}
function reset(){
 run++;history=[];values=[];questions=[];busy=false;input.value='';input.disabled=false;form.hidden=false;log.replaceChildren()
 $('small').textContent=api?'AI savetnik • OpenAI':'Demo • vođeni razgovor'
 $('footer').textContent=api?'Poruke obrađuju Cloudflare i OpenAI. Bez ličnih podataka. AI može pogrešiti. Izbor potvrđuje monter.':'Bez AI veze. Odgovori ostaju u ovom prozoru dok ne otvorite WhatsApp.'
 say('Dobar dan! Za koji ulaz birate automatiku?'+(api?' Možete i odmah opisati kapiju.':' Izaberite jednu od tri opcije.'))
 choices(['Klizna kapija','Dvokrilna kapija','Parking rampa']);form.hidden=!api;input.placeholder='Opišite ulaz…'
}

function advise(a,data){
 const msgs=data.filter((_,i)=>i%2===0).map(x=>x.toLowerCase().replace(/(\d),(\d)/g,'$1.$2'))
 const all=msgs.join(' '),last=msgs.at(-1)
 const want=/wi[\s‑–-]*fi|вај[\s-]*фај|ви[\s-]*фи|bidi|telefonom|preko telefona|телефоном|преко телефона|aplikacij|апликациј|mobiln|мобилн/i
 const decline=/\b(?:bez|ne treba(?: mi)?|ne zelim|ne želim)\s+(?:wi|bidi)|без\s+(?:ви|вај|wi)/i
 const wifi=msgs.reduce((v,x)=>decline.test(x)?false:want.test(x)||v,false)
 const slide=a.tip==='klizna'||(/klizn|клизн/.test(all)&&!/kriln|крилн|ramp|рамп/.test(all))
 const fallback=/whats|pošaljite fotograf|пошаљите фотограф|proveru režima/i.test(a.odgovor)
 const measured=re=>Number([...all.matchAll(re)].at(-1)?.[1])||0
 const mass=measured(/(\d+(?:\.\d+)?)\s*(?:kg|кг|kilogram[a]?|килограма|kila|кила)(?!\p{L})/gu)||+a.masa
 const length=+a.duzina||measured(/(\d+(?:\.\d+)?)\s*(?:m|metra|metara|м|метра|метара)(?!\p{L})/gu)||+a.prolaz
 const risk=a.rizik||/zapinje|zaglavlj|teško (?:ide|klizi)|запиње|заглављ|тешко иде|industrij|индустриј|интензив|intenziv/.test(all)
 const already=data.some((v,i)=>i%2&&v.includes('Nice Road 400'))
 const more=/cen[aeu]|košta|kosta|цен[ауе]|кошта|garanc|гаранц|montaž|монтаж|alternativ|umesto|zamena|servis|сервис|kvar|квар|ne radi|не ради/i.test(last)
 const summary=(a.sazetak||'').trim()
 const rate=(+a.dan>0?' '+a.dan+' dnevno.':'')+(+a.sat>0?' Do '+a.sat+' u najprometnijem satu.':'')
 const road=slide&&mass>0&&mass<=320&&length>0&&length<=6&&(+a.prolaz||0)<=6&&!risk&&(+a.sat||0)<=8&&(+a.dan||0)<=50&&!/faac|cardin|robus|robo\s*600|key automation|bft|имам мотор|imam motor|postojeći motor/.test(all)
 if(road&&(!more||(!already&&wifi&&!/servis|kvar|ne radi|замена|сервис|квар|не ради|zamena/.test(last)))&&(!already||want.test(last)||fallback||a.model||decline.test(last))){
   const combo='Nice Road 400'+(wifi?' + Nice BiDi-WiFi':'')
   a.odgovor='Za kliznu kapiju od '+length+' m i '+mass+' kg predlažem Nice Road 400 ako se kapija lako pomera i koristi za kućni ulaz. Motor je predviđen za kapije do 400 kg, pa imate rezervu u nosivosti.'
   if(wifi)a.odgovor+='\n\nZa otvaranje telefonom predlažem dodatni modul Nice BiDi-WiFi. Pre ponude proveravamo da li centrala podržava BusT4 i da li je potreban adapter.'
   a.odgovor+='\n\n'+(!(+a.dan>0)?'Koliko puta dnevno otvarate kapiju?':!(+a.sat>0)?'Koliko otvaranja imate u najprometnijem satu?':'Ako vam odgovara predlog, ispod možete pregledati upit za ponudu.')
   a.sazetak='Molim ponudu za '+combo+' za kliznu kapiju od '+length+' m i '+mass+' kg.'+(wifi?' Želim upravljanje telefonom i proveru kompatibilnosti centrale.':'')+rate
   if(summary&&!/robus|rbs|faac|cardin|b614|predlog|preporuč/i.test(summary)&&summary.length<350&&/lokacija|mesto|grad|локација|место|град/i.test(summary))a.sazetak+=' '+summary
   return {road:true,wifi}
 }
 if(already&&road&&more&&/ponud|upit|cen|košta|kosta|цен|понуд|упит/.test(last)){
   a.sazetak='Molim ponudu za Nice Road 400'+(wifi?' + Nice BiDi-WiFi uz proveru kompatibilnosti':'')+', klizna kapija '+length+' m, '+mass+' kg.'+rate
   a.odgovor='Za '+(wifi?'Nice Road 400 sa modulom BiDi-WiFi':'Nice Road 400')+' cenu potvrđujemo nakon provere opreme i uslova ugradnje. U kom mestu je kapija?'
   return {road:true,wifi}
 }
 if(slide&&fallback&&!a.model&&!more&&!risk&&(!mass||!length)){
   a.odgovor=!mass?'Kolika je približna težina klizne kapije u kilogramima? Ako ne znate, opišite materijal i ispunu.':'Kolika je dužina klizne kapije u metrima?'
   a.sazetak=''
 }else if(a.model){
   a.odgovor=a.odgovor.replace(/Možete li poslati fotografiju ulaza preko WhatsApp-a\?/,'').trim()
   const model=a.odgovor.match(/(?:Nice|FAAC)\s+[^—\n]+/)?.[0]?.trim()
   if(model)a.sazetak='Molim ponudu za '+model+'. '+summary
   if(wifi){a.odgovor+='\n\n'+(model?.startsWith('Nice')?'Za upravljanje telefonom proverićemo podršku centrale za Nice BiDi-WiFi preko BusT4.':'Za upravljanje telefonom proverićemo koji Wi-Fi modul odgovara izabranoj centrali.');a.sazetak+=' Želim i upravljanje preko Wi-Fi mreže.'}
 }
 return {}
}
function productLinks(wifi){
 const row=document.createElement('div')
 row.className='models'
 for(const [label,path] of [['Nice Road 400','nice-road-400.html'],...(wifi?[['BiDi-WiFi','proizvod-nice-bidi-wifi.html']]:[])]){
 const link=document.createElement('a');link.href='/'+path;link.target='_blank';link.rel='noopener';link.textContent=label+' ↗';row.append(link)
 }
 log.append(row);log.scrollTop=log.scrollHeight
}

async function send(t){
 if(!t||busy)return
 
 const id=run;busy=true;choices([]);input.value='';input.disabled=true;say(t,true);say('Pišem odgovor…');const pending=log.lastChild
 try{
 const data=[...history,t]
 const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)})
 if(id!==run)return
 if(!r.ok)throw Error(String(r.status))
 const a=await r.json();if(id!==run)return
 const pick=advise(a,data);pending.remove();log.querySelector('.quote')?.remove();say(a.odgovor);history.push(t,a.odgovor);if(pick.road)productLinks(pick.wifi)
 if(a.sazetak && (pick.road||a.model||/ponud|upit|понуд|упит|whats/i.test(t)||/whats/i.test(a.odgovor))){say('Za upit — '+a.sazetak);contact(a.sazetak)}
 if(history.length>=22){form.hidden=true;say('Za nastavak otvorite WhatsApp ili počnite ispočetka.');contact(a.sazetak||'')}
 }catch(err){if(id===run){pending.remove();say(err.message==='429'?'Previše poruka u jednom minutu. Sačekajte minut pa pokušajte ponovo.':'Veza nije dostupna. Pokušajte ponovo za minut ili nam pišite.');input.value=t;contact('')}}
 finally{if(id===run){busy=false;input.disabled=false}}
}
form.onsubmit=e=>{e.preventDefault();send(input.value.trim())}
function toggle(open){$('article').hidden=!open;$('#start').hidden=open;$('#start').setAttribute('aria-expanded',String(open));$(open?'#close':'#start').focus()}
$('#start').onclick=()=>toggle(true);$('#close').onclick=()=>toggle(false);$('#new').onclick=reset;root.onkeydown=e=>{if(e.key==='Escape')toggle(false)};reset()
})()
