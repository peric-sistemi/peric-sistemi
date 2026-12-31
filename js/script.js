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
      destinations.push(["/uporedi-motore-za-kapije.html?model=" + encodeURIComponent(id) + "#modeli", "Uporedi ovaj model"]);
      if (group === "swing") destinations.push(["/kalkulator-ab-kota.html", "Izračunaj A/B kote"]);
      if (["sliding","swing","barrier","garage","daljinci","prijemnici","centrale"].includes(group)) destinations.push(["/kompatibilnost-daljinaca.html?q=" + encodeURIComponent(id), "Proveri kompatibilnost"]);
      if (id.startsWith('faac-')) {
        const modelName = name.replace(/^FAAC\s+/i, '').split(/[ \/]/)[0];
        const q = /^(?:740|741|746|844|884|392|415|400|615|620|B614|B680H|C720|C721|D600|J275)$/i.test(modelName) ? '?q=' + encodeURIComponent(modelName) : '';
        destinations.push(['/faac-rezervni-delovi.html' + q, 'Rezervni delovi FAAC']);
      }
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
          ['/faac-rezervni-delovi.html','Rezervni delovi'],
          ['/priprema-temelja-i-kablova.html','Za bravare i arhitekte'],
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

  // Search only first-party public content. Favorites stay in this browser.
  function psText(value) {
    const az='абвгдђежзијклљмнњопрстћуфхцчџш',lat='a b v g d dj e z z i j k l lj m n nj o p r s t c u f h c c dz s'.split(' ');
    return String(value).toLowerCase().replace(/[а-яђјљњћџ]/gu,c=>lat[az.indexOf(c)]||c)
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'dj').replace(/[^a-z0-9]+/g,' ').trim();
  }
  // Catalog identifiers are model markings or article numbers from our product sheets.
  const psCodes = {"nice-robus-rbs400-2025": ["RBS400"], "nice-robus-rbs600-2025": ["RBS600"], "nice-robus-rbs800-2025": ["RBS800"], "faac-c721": ["C721"], "faac-740-c-740-e": ["740 C", "740 E"], "faac-741-c-741-e": ["741 C", "741 E"], "faac-746-c": ["746 C"], "faac-844-c": ["844 C"], "faac-884-mc-3ph": ["884 MC 3PH"], "key-automation-turbo-s-tus6324": ["TUS6324"], "key-automation-sun-5024": ["SUN 5024"], "cardin-slx624cb": ["SLX624CB"], "cardin-sl524cb": ["SL524CB"], "faac-844-er": ["844 ER"], "nice-robus-rb400": ["RB400"], "nice-road-rd400": ["RD400", "Road 400"], "nice-robo-600-ro600": ["RO600", "Robo 600"], "faac-c720": ["C720"], "cardin-slx824-slx824cb": ["SLX824", "SLX824CB"], "cardin-slx1524-slx1524cb": ["SLX1524", "SLX1524CB"], "cardin-sl-acefast-fast": ["SL ACEFAST", "FAST"], "nice-toona-to4024": ["TO4024"], "nice-toona-to5024": ["TO5024"], "faac-400-cbac": ["400 CBAC"], "faac-392-c": ["392 C"], "faac-415-l": ["415 L", "1044171", "104417"], "key-automation-star-kstar3224es": ["KSTAR3224ES"], "nice-hyppo-hy7024": ["HY7024"], "nice-too3024": ["TOO3024"], "nice-too4500-too4524": ["TOO4500", "TOO4524"], "genius-g-bat-400-424-faac": ["G-BAT 400", "G-BAT 424"], "cardin-bl824": ["BL824"], "genius-g-bat-300-324-faac": ["G-BAT 300", "G-BAT 324"], "faac-615": ["615"], "faac-615-bpr": ["615 BPR"], "faac-b680h": ["B680H"], "cardin-barrier-68m": ["Barrier 6/8m"], "faac-j275-ha": ["J275 HA"], "faac-b614": ["B614"], "faac-620-standard-rapid": ["620 Standard", "620 Rapid"], "nice-s4bar-s-bar": ["S4BAR", "S-BAR"], "nice-m-bar-m3bar-m5bar-m7bar": ["M3BAR", "M5BAR", "M7BAR", "M-BAR"], "nice-l9bar-l-bar": ["L9BAR", "L-BAR"], "nice-spido-600": ["SPIDO 600"], "nice-spider-800-800w": ["SPIDER 800", "SPIDER 800W"], "nice-spider-1200blw": ["SPIDER 1200BLW"], "faac-d600": ["D600"], "faac-xp-20-d-xp-20b-d-lc": ["XP20D", "XP20B D LC"], "faac-xp-20w-d": ["XP20W D"], "nice-epmb": ["EPMB"], "cardin-cdr999": ["CDR999"], "faac-xp-20-b-bus-2easy": ["XP20B"], "nice-era-eps": ["EPS"], "faac-xt2-fds-xt4-fds-433868": ["XT2 FDS", "XT4 FDS", "787017", "787018"], "nice-era-one-on2e": ["ON2E"], "nice-era-one-on4e-on4efm": ["ON4E", "ON4EFM"], "cardin-s504-s508-4-kanala": ["S504", "S508", "TXQ504C4", "TXQ508C4"], "cardin-txq504c2": ["TXQ504C2"], "cardin-s449-4-kanala": ["S449", "TXQ449400"], "nice-era-inti2": ["INTI2"], "faac-xr2n-xr4n": ["XR2N", "XR4N"], "faac-xr4-868-c": ["XR4 868 C"], "nice-oxi": ["OXI"], "nice-oxibd": ["OXIBD"], "key-automation-crem-12-celicna-zupcasta-letva": ["CREM 12"], "key-automation-rn800-najlonska-zupcasta-letva": ["RN800"], "faac-e781s-lc-740d-e034-e721": ["E781S LC", "740D", "E034", "E721"], "faac-e045": ["E045"], "nice-moonclever-mc824h": ["MC824H"], "faac-xled-signalna-lampa": ["XLED"], "faac-elektricna-brava-12-v-ac": ["712650"], "gsm-modul-xmbx4-wifi-i-lan-modul-xwbl": ["XMBX4", "XWBL"], "nice-era-eldc": ["ELDC"], "cardin-dks-1000": ["DKS 1000"], "nice-era-etp": ["ETP"], "nice-bidi-wifi": ["BiDi-WiFi"]};
  const psGroups = {"nice-robus-rbs400-2025": "klizne", "nice-robus-rbs600-2025": "klizne", "nice-robus-rbs800-2025": "klizne", "faac-c721": "klizne", "faac-740-c-740-e": "klizne", "faac-741-c-741-e": "klizne", "faac-746-c": "klizne", "faac-844-c": "klizne", "faac-884-mc-3ph": "klizne", "key-automation-turbo-s-tus6324": "klizne", "key-automation-sun-5024": "klizne", "cardin-slx624cb": "klizne", "cardin-sl524cb": "klizne", "faac-844-er": "klizne", "nice-robus-rb400": "klizne", "nice-road-rd400": "klizne", "nice-robo-600-ro600": "klizne", "faac-c720": "klizne", "cardin-slx824-slx824cb": "klizne", "cardin-slx1524-slx1524cb": "klizne", "cardin-sl-acefast-fast": "klizne", "nice-toona-to4024": "dvokrilne", "nice-toona-to5024": "dvokrilne", "faac-400-cbac": "dvokrilne", "faac-392-c": "dvokrilne", "faac-415-l": "dvokrilne", "key-automation-star-kstar3224es": "dvokrilne", "nice-hyppo-hy7024": "dvokrilne", "nice-too3024": "dvokrilne", "nice-too4500-too4524": "dvokrilne", "genius-g-bat-400-424-faac": "dvokrilne", "cardin-bl824": "dvokrilne", "genius-g-bat-300-324-faac": "dvokrilne", "faac-615": "rampe", "faac-615-bpr": "rampe", "faac-b680h": "rampe", "cardin-barrier-68m": "rampe", "faac-j275-ha": "stubici", "faac-b614": "rampe", "faac-620-standard-rapid": "rampe", "nice-s4bar-s-bar": "rampe", "nice-m-bar-m3bar-m5bar-m7bar": "rampe", "nice-l9bar-l-bar": "rampe", "nice-spido-600": "garazne", "nice-spider-800-800w": "garazne", "nice-spider-1200blw": "garazne", "faac-d600": "garazne", "faac-xp-20-d-xp-20b-d-lc": "senzori", "faac-xp-20w-d": "senzori", "nice-epmb": "senzori", "cardin-cdr999": "senzori", "faac-xp-20-b-bus-2easy": "senzori", "nice-era-eps": "senzori", "faac-xt2-fds-xt4-fds-433868": "daljinci", "nice-era-one-on2e": "daljinci", "nice-era-one-on4e-on4efm": "daljinci", "cardin-s504-s508-4-kanala": "daljinci", "cardin-txq504c2": "daljinci", "cardin-s449-4-kanala": "daljinci", "nice-era-inti2": "daljinci", "faac-xr2n-xr4n": "prijemnici", "faac-xr4-868-c": "prijemnici", "nice-oxi": "prijemnici", "nice-oxibd": "prijemnici", "key-automation-crem-12-celicna-zupcasta-letva": "letve", "key-automation-rn800-najlonska-zupcasta-letva": "letve", "faac-e781s-lc-740d-e034-e721": "centrale", "faac-e045": "centrale", "nice-moonclever-mc824h": "centrale", "faac-xled-signalna-lampa": "ostalo", "faac-elektricna-brava-12-v-ac": "ostalo", "gsm-modul-xmbx4-wifi-i-lan-modul-xwbl": "ostalo", "nice-era-eldc": "ostalo", "cardin-dks-1000": "ostalo", "nice-era-etp": "ostalo", "nice-bidi-wifi": "ostalo"};
  const psQuery = value => psText(value).replace(/\b(?:sifra|sifri|sifru|kataloski broj|ean|sku|artikal|oznaka|kod proizvoda)\b/g,' ').replace(/\s+/g,' ').trim();
  const psFlat = value => psText(value).replaceAll(' ','');
  const psCodeKey = query => psFlat(query.replace(/^(nice|faac|cardin|genius|key automation|key) /,''));
  function psExact(query){
    const k=psCodeKey(query);
    const brand=query.match(/^(nice|faac|cardin|genius|key) /)?.[1];
    return k ? Object.keys(psCodes).filter(id=>(!brand||id.startsWith(brand+'-')||(brand==='faac'&&id.startsWith('gsm-')))&&psCodes[id].some(x=>psFlat(x)===k)) : [];
  }
  // Build the spare-part index only when a visitor enters a potential part number.
  let partsIndex;
  function bindParts(input,target,repaint){
    let timer,revision=0;
    function update(){
      clearTimeout(timer);
      const id=++revision,code=psCodeKey(psQuery(input.value));
      target.replaceChildren();target.hidden=true;
      if(code.length<5||!/[0-9]/.test(code)||psExact(psQuery(input.value)).length)return;
      timer=setTimeout(async()=>{
        let found;
        try{
          if(!partsIndex)partsIndex=fetch('/faac-delovi-20261226.json').then(r=>{
            if(!r.ok)throw Error();return r.json()
          }).then(sheets=>{
            const out=new Map();
            for(const [,model,,,rows] of sheets)for(const [,sku,ean,alt,,,title] of rows){
              for(const [num,label] of [[sku,'Šifra'],[ean,'EAN'],[alt,'Zamenska šifra']]){
                if(!num)continue;
                const k=psFlat(num);
                if(!out.has(k))out.set(k,{num,label,model,title});
              }
            }
            return out;
          }).catch(e=>{partsIndex=null;throw e});
          found=(await partsIndex).get(code);
        }catch{}
        if(id!==revision||repaint&&!repaint())return;
        if(!found&&!/^\d{5,}$/.test(code))return;
        const a=document.createElement('a');
        a.href='/faac-rezervni-delovi.html?q='+encodeURIComponent(found?found.num:code);
        a.textContent=found?found.label+' '+found.num+' · '+found.title+' · '+found.model+' — vidi primenu i šemu →':'Proveri '+code+' u FAAC rezervnim delovima →';
        target.append(a);target.hidden=false;
      },230);
    }
    input.addEventListener('input',update);
    return update;
  }
  window.psCatalogTools={psQuery,psFlat,psExact,psCodes,psGroups};
  if(header && mainNav && window.HTMLDialogElement){
    const box=document.createElement('div');
    box.id='ps-find';
    box.innerHTML=`
    <style>
    #ps-find .ps-code-result:not([hidden]){background:#fff3e8;padding:8px 18px}#ps-find .ps-code-result a{color:#813500;overflow-wrap:anywhere}
    #ps-find{background:#f6f6f5;border-bottom:1px solid #dedede;color:#202124;font:500 15px/1.4 system-ui,sans-serif}
    #ps-find *{box-sizing:border-box;letter-spacing:normal;text-transform:none}
    #ps-find .strip{display:flex;align-items:center;gap:18px;max-width:1200px;margin:auto;padding:7px 4%}
    #ps-find button,#ps-find a{display:inline-flex;align-items:center;justify-content:center;gap:7px;background:transparent;padding:6px 0;min-height:40px;color:#232426;font:600 14px/1.35 system-ui,sans-serif;border:0;cursor:pointer;text-decoration:none;box-shadow:none}
    #ps-find button:hover,#ps-find a:hover{color:#963800;text-decoration:underline}
    #ps-find :focus-visible{outline:3px solid #ac4800;outline-offset:1px}
    #ps-find .strip button:first-child{justify-content:flex-start;flex:1;border-radius:8px;background:white;border:1px solid #d5d5d3;padding:6px 12px;color:#40434a;font-weight:500;max-width:540px;margin-right:auto}
    #ps-find dialog{position:fixed;inset:0;padding:0;margin:auto;background:white;width:min(700px,96vw);max-height:90dvh;border:0;border-radius:16px;color:#1e2327;box-shadow:0 18px 68px #0004;overflow:auto}
    #ps-find dialog::backdrop{background:#101619aa}
    #ps-find .top{position:sticky;top:0;background:white;padding:14px 18px 10px;border-bottom:1px solid #ddd;z-index:1}
    #ps-find .bar{display:flex;align-items:center;gap:12px}
    #ps-find .bar strong{font-size:20px;margin-right:auto}
    #ps-find input{font:inherit;font-size:16px;width:100%;border:1px solid #939598;background:white;color:#181818;border-radius:8px;padding:12px;margin:8px 0}
    #ps-find .tabs{display:flex;gap:6px;flex-wrap:wrap}
    #ps-find .tabs button{background:#f1f2f3;padding:5px 11px;border-radius:20px;min-height:36px}
    #ps-find button[aria-pressed=true]{background:#23272a;color:white}
    #ps-find .results{padding:0 18px 10px;min-height:140px}
    #ps-find .hit{display:flex;align-items:center;gap:10px;border-bottom:1px solid #eee;padding:6px 0}
    #ps-find .hit a{display:block;flex:1;font-size:16px;padding:8px 0;overflow-wrap:anywhere;text-align:left}
    #ps-find .hit small{display:block;font-size:13px;color:#914009;margin-bottom:3px}
    #ps-find .hit button{padding:7px;min-width:42px;font-size:24px;border-radius:9px;color:#a44100}
    #ps-find .hit button[aria-pressed=true]{background:#fff0e3}
    #ps-find .notice{font-size:14px;color:#52575d;padding:10px 18px 0}
    #ps-find .short{display:none}
    @media(max-width:660px){#ps-find .long,#ps-find .strip a:nth-of-type(1){display:none}#ps-find .short{display:inline}#ps-find .strip{gap:12px}#ps-find .top{padding:10px 12px}#ps-find .bar strong{font-size:18px}}
    @media print{#ps-find{display:none}}
    </style>
    <div class="strip"><button type="button" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg><span class="long">Pretraga po šifri, modelu, EAN-u ili nazivu</span><span class="short">Pretraga</span></button><a href="/uporedi-motore-za-kapije.html">Uporedi do 4</a><a href="/dijagnostika-kapije.html">Prijavi kvar</a><button type="button" aria-haspopup="dialog">☆ Sačuvano</button></div>
    <dialog aria-labelledby="ps-f-title"><div class="top"><div class="bar"><strong id="ps-f-title">Pretraga sajta</strong><button type="button">Zatvori ×</button></div>
    <input type="search" aria-label="Pretražite sajt" placeholder="Npr. RD400, 63003319, EAN ili naziv" autocomplete="off" maxlength="90"><div class="tabs"></div></div>
    <div role="status" class="notice"></div><div class="results"></div></dialog>`;
    header.after(box);
    const get=s=>box.querySelector(s),dialog=get('dialog'),input=get('input'),list=get('.results'),status=get('.notice');
    const key='ps-public-favorites-v1',favorites=new Set();
    try{const old=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(old))old.forEach(v=>favorites.add(v))}catch{}
    const button=(title,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=fn;return b};
    let rows=[],tab='Sve',limit=12,loaded=false,loading=false,localOnly=false;
    const tabs=['Sve','Oprema','Delovi','Alati','Radovi','Sačuvano'];
    const partBox=document.createElement('div');partBox.className='ps-code-result';partBox.setAttribute('aria-live','polite');get('.top').after(partBox);
    const updateParts=bindParts(input,partBox,()=>['Sve','Delovi'].includes(tab));
    const choose=name=>{tab=name;updateParts();limit=12;render()};
    for(const name of tabs)get('.tabs').append(button(name,()=>choose(name)));
    function render(){
      get('.tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===tab)));
      const q=psQuery(input.value),exact=psExact(q),words=q.split(' '),flat=words.join('');
      const results=rows.filter(r=>(tab==='Sve'||r.group===tab||(tab==='Sačuvano'&&favorites.has(r.url)))&&
        (words.every(w=>r.text.includes(w))||r.compact.includes(flat)));
      if(q){
        const score=r=>(exact.includes(r.code)?500:0)+(/^(?:b614|740|741|b680h|615|620)$/.test(flat)&&r.url==='/faac-'+flat+'.html'?120:0)+(r.titleKey.startsWith(flat)?60:r.titleKey.includes(flat)?30:0)+(r.group==='Oprema'?10:0)+(r.url==='/ugradnja-motora-za-kapije-'+q.replaceAll(' ','-')+'.html'?100:0);
        results.sort((a,b)=>score(b)-score(a)||a.title.length-b.title.length);
      }
      list.replaceChildren();
      status.textContent=loading?'Učitavanje…':!loaded?'Pretraga trenutno nije dostupna. Otvorite katalog ili delove.':tab==='Sačuvano'?
        (localOnly?'Pregledač ne dozvoljava trajno čuvanje. Izbor važi dok ste na stranici.':results.length?'Izbor se čuva u ovom pregledaču.':'Dodajte stranice zvezdicom u rezultatima ili promenite upit.'):
        results.length?'Broj rezultata — '+results.length:'Nema rezultata među stranicama sajta.';
      function link(url,title,group,save){
        const div=document.createElement('div'),a=document.createElement('a'),small=document.createElement('small');
        div.className='hit';a.href=url;small.textContent=group;a.append(small,title);div.append(a);
        if(save){
          const star=button('',()=>{
            if(favorites.has(url))favorites.delete(url);else favorites.add(url);
            try{localStorage.setItem(key,JSON.stringify([...favorites]))}catch{localOnly=true;status.textContent='Izbor važi samo na ovoj stranici.'}
            if(tab==='Sačuvano')render();else paint();
          });
          function paint(){const on=favorites.has(url);star.textContent=on?'★':'☆';star.setAttribute('aria-pressed',String(on));star.setAttribute('aria-label',(on?'Ukloni iz izbora — ':'Sačuvaj — ')+title)}
          paint();div.append(star);
        }
        list.append(div);
      }
      if(!exact.length&&tab!=='Sačuvano'&&(!loaded||q&&(tab==='Delovi'||/\d{5,}/.test(flat)||!results.length)))
        link('/faac-rezervni-delovi.html?q='+encodeURIComponent(/^\d{5,}$/.test(psCodeKey(q))?psCodeKey(q):input.value.trim()),'Pretraži FAAC delove po nazivu, šifri ili EAN oznaci','Rezervni delovi');
      if(tab==='Sačuvano'){
        for(const [kind,label] of Object.entries({klizne:'klizne kapije',dvokrilne:'krilne kapije',garazne:'garažna vrata',rampe:'rampe',stubici:'stubiće',...{"senzori": "Fotoćelije", "daljinci": "Daljinski upravljači", "prijemnici": "Prijemnici", "letve": "Zupčaste letve", "centrale": "Centrale", "ostalo": "Ostala oprema"}})){
          const chosen=results.filter(r=>r.kind===kind);
          if(chosen.length>=2 && chosen.length<=4)link('/uporedi-motore-za-kapije.html?model='+chosen.map(r=>encodeURIComponent(r.code)).join(',')+'#cmp-panel','Uporedi izabrane modele za '+label,'Poređenje · '+chosen.length);
          else if(chosen.length>4)link('/uporedi-motore-za-kapije.html?kat='+kind,'Izaberite do četiri modela za poređenje','Više od četiri modela · '+label);
        }
      }
      for(const r of results.slice(0,limit))link(r.url,r.title,psCodes[r.code]?r.group+' · '+psCodes[r.code].join(' / '):r.group,true);
      if(results.length>limit)list.append(button('Prikaži još',()=>{limit+=20;render()}));
      if(exact.length&&['Sve','Oprema'].includes(tab))link('/oprema.html?q='+encodeURIComponent(q)+'#catalog-products','Prikaži u katalogu i dodaj za poređenje','Izbor do četiri modela');
      if(!loaded)link('/oprema.html','Otvori katalog','Oprema');
    }
    async function open(name){
      input.value='';dialog.showModal();input.focus();choose(name);
      if(loaded||loading)return;
      loading=true;render();
      try{
        const res=await fetch('/js/pretraga-v1.json');
        if(!res.ok)throw Error();
        rows=(await res.json()).map(([url,title,group,tags,code,kind])=>{
          const text=psText(title+' '+url+' '+tags+' '+(psCodes[code]||[]).join(' '));
          return {url,title,group,code,kind:psGroups[code]||kind,text,compact:text.replaceAll(' ',''),titleKey:psText(title).replaceAll(' ','')};
        });loaded=true;
      }catch{}finally{loading=false;render()}
    }
    let cameraLoading=false;
    function camera(){
      if(cameraLoading)return;
      dialog.close();
      if(window.psCamera)return window.psCamera();
      cameraLoading=true;
      const s=document.createElement('script');
      s.src='/js/prepoznaj-motor.js';
      s.onload=()=>{cameraLoading=false};
      s.onerror=()=>{cameraLoading=false;open('Oprema');status.textContent='Prepoznavanje trenutno nije dostupno. Unesite oznaku modela.'};
      document.head.append(s);
    }
    const byImage=button('Prepoznaj motor sa slike →',camera);
    byImage.style.color='#913c00';get('.top').append(byImage);
    const target=document.querySelector('#d-model,#c-model,#catalog-search-input,#rd-form');
    if(target){
      const b=button('Prepoznaj motor sa slike',camera);
      b.style.cssText='display:block;width:fit-content;max-width:100%;font:600 14px system-ui;color:#fff;background:#23272b;padding:12px 16px;margin:10px 0;border:0;border-radius:9px;cursor:pointer';
      if(target.id==='rd-form')target.before(b);else target.after(b);
    }
    get('.strip button:first-child').onclick=()=>open('Sve');
    get('.strip button:last-child').onclick=()=>open('Sačuvano');
    get('.bar button').onclick=()=>dialog.close();
    input.oninput=()=>{limit=12;render()};
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();open('Sve')}});
  }

  // Client-side product catalogue search (does not send or store query data).
  const catalogInput = document.getElementById("catalog-search-input");
  const catalogStatus = document.getElementById("catalog-search-status");
  const catalogEmpty = document.getElementById("catalog-search-empty");
  if (catalogInput) {
    const cards = [...document.querySelectorAll(".catalog-grid .catalog-card")];
    const categoryLinks = [...document.querySelectorAll("[data-catalog-category]")];
    const brandSelect = document.getElementById("ps-brand");
    const massLimit={"nice-robus-rbs400-2025": 400, "nice-robus-rbs600-2025": 600, "nice-robus-rbs800-2025": 800, "faac-c721": 800, "faac-740-c-740-e": 500, "faac-741-c-741-e": 900, "faac-844-c": 1800, "faac-884-mc-3ph": 3500, "key-automation-turbo-s-tus6324": 600, "key-automation-sun-5024": 500, "cardin-slx624cb": 600, "cardin-sl524cb": 500, "faac-844-er": 1800, "nice-robus-rb400": 400, "nice-road-rd400": 400, "nice-robo-600-ro600": 600, "faac-c720": 400, "cardin-slx824-slx824cb": 800, "cardin-slx1524-slx1524cb": 1500, "cardin-sl-acefast-fast": 300};
    const capacity=document.getElementById("ps-capacity");
    const entries = cards.map((card) => ({
      card,
      category: card.dataset.category || "",
      heading: (card.querySelector("h2")?.textContent || "").toLocaleLowerCase("sr-Latn"),
      items: [...card.querySelectorAll(".model-list > li")]
    }));
    const selection=new Map(), buttons=new Map();
    const tray=document.createElement('aside');
    tray.id='ps-selection';tray.setAttribute('aria-label','Izbor za poređenje');
    tray.innerHTML='<div><strong aria-live="polite"></strong><div class="ps-picks"></div></div><a href="/uporedi-motore-za-kapije.html">Uporedi</a><button type="button" aria-label="Očisti izbor za poređenje">Obriši</button>';
    tray.hidden=true;document.body.append(tray);
    const go=tray.querySelector('a'), note=tray.querySelector('strong'), picks=tray.querySelector('.ps-picks');
    const key='ps-compare-v2';
    function refresh(message){
      tray.hidden=!selection.size;
      note.textContent=message||('Izabrano '+selection.size+' / 4'+(selection.size===1?' · Dodajte još jedan model':''));
      go.textContent=selection.size===1?'Dodaj model →':'Uporedi ('+selection.size+') →';
      go.href='/uporedi-motore-za-kapije.html?'+[...selection.keys()].map(id=>'model='+encodeURIComponent(id)).join('&')+(selection.size===1?'#modeli':'#cmp-panel');
      picks.replaceChildren();
      for(const [id,button] of buttons){
        const yes=selection.has(id);
        button.setAttribute('aria-pressed',String(yes));
        button.textContent=yes?'✓ Izabrano · Ukloni':'+ Dodaj za poređenje';
        if(yes){
          const chip=document.createElement('button');chip.type='button';
          chip.textContent=selection.get(id)+' ×';chip.setAttribute('aria-label','Ukloni '+selection.get(id));
          chip.onclick=()=>{selection.delete(id);refresh()};picks.append(chip);
        }
      }
      try{sessionStorage.setItem(key,JSON.stringify([...selection.keys()]))}catch{}
    }
    tray.querySelector('button').onclick=()=>{selection.clear();refresh()};
    for(const {items} of entries)for(const li of items){
      const id=li.id.slice(9),label=li.dataset.productName;
      if(!psCodes[id]){li.dataset.terms=psText(li.textContent);continue}
      li.dataset.terms=psText(li.textContent+' '+psCodes[id].join(' '));
      const code=document.createElement('span');code.className='ps-model-code';code.textContent='Oznaka · '+psCodes[id].join(' / ');
      const btn=document.createElement('button');btn.className='ps-select-model';btn.type='button';
      btn.setAttribute('aria-label','Uporedi '+label);
      li.querySelector('.ps-product-title').after(code,btn);
      buttons.set(id,btn);
      btn.onclick=()=>{
        if(selection.has(id))selection.delete(id);
        else if(selection.size>=4)return refresh('Najviše četiri modela. Uklonite jedan iz izbora.');
        else if(selection.size&&psGroups[selection.keys().next().value]!==psGroups[id])return refresh('Izaberite istu kategoriju ili obrišite izbor.');
        else selection.set(id,label);
        refresh();
      };
    }
    function restore(){
      selection.clear();
      try{for(const id of JSON.parse(sessionStorage.getItem(key)||'[]')){
        if(buttons.has(id)&&selection.size<4&&(!selection.size||psGroups[id]===psGroups[selection.keys().next().value]))selection.set(id,buttons.get(id).closest('li').dataset.productName);
      }}catch{}
      refresh();
    }
    restore();window.addEventListener('pageshow',restore);
    const partBox=document.createElement('div');partBox.className='ps-code-result';partBox.setAttribute('aria-live','polite');catalogStatus.before(partBox);
    const updateParts=bindParts(catalogInput,partBox);
    const initialQuery=new URLSearchParams(location.search).get('q');
    if(initialQuery)catalogInput.value=initialQuery.slice(0,90);
    updateParts();
    const valid = new Set(["overview", "all", ...entries.map(e => e.category)]);
    const normalize = psText;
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
      const query=psQuery(catalogInput.value),exact=psExact(query);
      const brand = normalize(brandSelect?.value || "").replace(/^key automation$/, "key");
      const kg=Number(capacity?.value||0);
      let visible = 0, total = 0;
      entries.forEach(({ card, category, heading, items }) => {
        let cardVisible = 0;
        items.forEach((item) => {
          total++;
          const searchable = item.dataset.terms;
          const name = normalize(item.dataset.productName || searchable);
          const itemBrand = normalize(item.dataset.productBrand || "").replace(/^key automation$/, "key");
          const matches = (selected === "all" || selected === category || (selected === "overview" && Boolean(query || brand || kg))) &&
            (!kg || (massLimit[item.id.replace(/^proizvod-/,"")]||0)>=kg) &&
            (!brand || (itemBrand ? itemBrand === brand : name.includes(brand))) &&
            (exact.length ? exact.includes(item.id.slice(9)) : !query || searchable.replaceAll(" ","").includes(query.replaceAll(" ","")) || query.split(/\s+/).every(term => (normalize(heading) + " " + searchable).includes(term)));
          item.hidden = !matches;
          if (matches) { visible++; cardVisible++; }
        });
        card.hidden = items.length > 0 && cardVisible === 0;
      });
      categoryLinks.forEach(a => {
        if (a.dataset.catalogCategory === selected) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      const overview = selected === "overview" && !query && !brand && !kg;
      if (catalogStatus) catalogStatus.textContent = overview ? "Izaberite kategoriju ili pretražite svih " + total + " stavki." : "Prikazano " + visible + " od " + total + " stavki iz kataloga.";
      if (catalogEmpty) catalogEmpty.hidden = overview || visible !== 0;
    };
    categoryLinks.forEach(a => a.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      selected = a.dataset.catalogCategory;
      if(capacity && !["all","klizne"].includes(selected))capacity.value="";
      const url = new URL(location.href);
      if (selected === "overview") url.searchParams.delete("kat"); else url.searchParams.set("kat", selected);
      url.hash = "catalog-products";
      history.pushState(null, "", url);
      showSelectedDemo();
      filterCatalog();
      if (selected !== "overview") document.querySelector(".catalog-grid")?.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    }));
    window.addEventListener("popstate", () => { selected = categoryFromURL(); showSelectedDemo(); filterCatalog(); });
    document.getElementById("catalog-reset")?.addEventListener("click", () => {
      catalogInput.value = ""; updateParts();
      if (brandSelect) brandSelect.value = ""; if(capacity)capacity.value="";
      selected = "overview";
      const url = new URL(location.href); url.searchParams.delete("kat"); url.searchParams.delete("q"); url.hash = "catalog-products";
      history.replaceState(null, "", url); showSelectedDemo(); filterCatalog(); catalogInput.focus();
    });
    catalogInput.addEventListener("input", filterCatalog);
    capacity?.addEventListener("change",()=>{if(capacity.value)selected="klizne";filterCatalog()});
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
  const toolEvents = new Set(["diagnosis_completed","compatibility_checked","project_created","ramp_quote_prepared","estimate_completed"]);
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
      else if (/^viber:/i.test(href)) track("contact_viber_click");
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
    if (target?.closest("#estimate-wa")) { track("estimate_whatsapp_click"); track("contact_whatsapp_click"); }
    if (target?.closest("#estimate-email")) { track("estimate_email_click"); track("contact_email_click"); }
    if (target?.closest("#estimate-open")) track("estimate_viber_click");
    if (target?.closest("#send-whatsapp")) track("contact_whatsapp_click");
    if (target?.closest(".selector-action")) track("calculator_use");
  }, true);
  document.addEventListener("submit", e => {
    if (e.target.id === "equipment-calculator") track("calculator_use");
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
#start{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;box-shadow:0 4px 20px #0003;padding:0;font-size:23px;line-height:1}#start:focus-visible{outline:3px solid #17191b;outline-offset:3px}@media(min-width:1500px){section{left:max(16px,calc((100vw - 1240px)/2 - 64px))}}
article{width:min(386px,calc(100vw - 32px));height:min(595px,calc(100dvh - 42px));background:#f5f5f4;border-radius:21px;box-shadow:0 8px 48px #0004;overflow:hidden;display:flex;flex-direction:column;border:1px solid #ddd}
[hidden]{display:none!important}header,form,nav{display:flex;align-items:center;gap:7px;padding:12px;background:white;flex-wrap:wrap}
header{background:#191a1c;color:white}strong{font-weight:750;flex:1}small{display:block;font-size:12px;color:#ffad69}header button{background:#303236;color:white;padding:8px}
main{flex:1;overflow:auto;padding:14px;overscroll-behavior:contain}p{background:white;border-radius:14px 14px 14px 3px;padding:11px 13px;margin:0 0 10px;max-width:93%;white-space:pre-line;overflow-wrap:anywhere}
.me{margin-left:auto;background:#ffe1c7;border-radius:14px 14px 3px 14px;width:fit-content}
nav{background:transparent;padding:0 12px 10px}nav button{border:1px solid #e47b25;background:white;font-size:14px}input{flex:1;min-width:0;background:#f3f4f5;font-weight:400;cursor:text;font-size:16px}
a{display:block;background:#174e39;color:white;text-align:center;margin-top:6px}.models{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.models a{color:#723000;background:#ffe1c7;font-size:14px;padding:8px 10px}footer{font-size:12px;padding:8px 13px;background:white;color:#51535a}
</style><section><button id="start" aria-expanded="false" aria-label="Pitajte savetnika" title="Pitajte savetnika">💬</button><article hidden aria-label="Savetnik za automatiku"><header><strong>Perić Sistemi<small></small></strong><button id="new">Ispočetka</button><button id="close" aria-label="Zatvori">✕</button></header><main role="log" aria-live="polite"></main><nav></nav><form><input aria-label="Vaš odgovor" maxlength="600" autocomplete="off" required><button>Pošalji</button></form><footer></footer></article></section>`
const $=s=>root.querySelector(s),log=$('main'),input=$('input'),form=$('form'),nav=$('nav')
let history,values,questions,run=0,busy
function say(t,user=false){const p=document.createElement('p');p.textContent=t;if(user)p.className='me';log.append(p);log.scrollTop=log.scrollHeight}
function choices(list){nav.replaceChildren();for(const t of list){const b=document.createElement('button');b.textContent=t;b.onclick=()=>send(t);nav.append(b)}}
function contact(t){log.querySelector('.quote')?.remove();const a=document.createElement('a');a.className='quote';a.href='https://wa.me/381655764215?text='+encodeURIComponent('Pozdrav! '+t.slice(0,850));a.target='_blank';a.rel='noopener noreferrer';a.textContent='Zatražite ponudu preko WhatsApp-a ↗';log.append(a);log.scrollTop=log.scrollHeight}
function reset(){
 run++;history=[];values=[];questions=[];busy=false;input.value='';input.disabled=false;form.hidden=false;log.replaceChildren()
 $('small').textContent=api?'AI savetnik • katalog + OpenAI':'Demo • vođeni razgovor'
 $('footer').textContent=api?'Poruke obrađuju Cloudflare i OpenAI. Bez ličnih podataka. AI može pogrešiti. Izbor potvrđuje monter.':'Bez AI veze. Odgovori ostaju u ovom prozoru dok ne otvorite WhatsApp.'
 say('Dobar dan! Za koji ulaz birate automatiku?'+(api?' Možete i odmah opisati kapiju.':' Izaberite jednu od tri opcije.'))
 choices(['Klizna kapija','Dvokrilna kapija','Parking rampa','Garažna vrata','Prijava kvara']);form.hidden=!api;input.placeholder='Opišite ulaz…'
}

 const normalizeGate=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[а-яђјљњћџ]/g,c=>({'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ж':'z','з':'z','и':'i','ј':'j','к':'k','л':'l','љ':'lj','м':'m','н':'n','њ':'nj','о':'o','п':'p','р':'r','с':'s','т':'t','ћ':'c','у':'u','ф':'f','х':'h','ц':'c','ч':'c','џ':'dz','ш':'s','ђ':'dj'})[c]||c).replace(/(\d),(\d)/g,'$1.$2');
function serviceReply(text,output=false){
 const s=normalizeGate(text).replace(/đ/g,'dj').replace(/[^a-z0-9]+/g,' ').trim()
 const danger=/\bdim(?:i|io|ljenje|a)?\b|\bgori\b|varnic|iskri|poz[a]?r\b|paljevin|gorevin|udara|povred|nekontrol|sam[ao] (?:se |od sebe )?(?:otvar|zatvar|krece|pokrec|spusta|pada)|ne staje|ne zaustav|ne reaguje na prepreku|ostecen|prignjec|zaglav|polom|otkin|pokidan|zapin|smoke|burning|sparks|crush|uncontrolled|bez (?:foto|senz|zastit)|(?:foto|senz|zastit).*ne rad[ie]|ne rad[ie].*(?:foto|senz|zastit)/.test(s)
 const technical=/mosti|mostov|stav.*most|\bmost\b|prespoj|kratko spoj|premos|zaobid|zaobil|iskljuc|onesposob|premost|brik|bajpas|bypass|jumper|bridge|disable|wire |wiring|short circuit|force setting|programir|programuj|programovat|reset|resetuj|memorisi|memoris|kopir|upari|kodira|iskljuc|programming|disable|jumper|force adjustment|open the housing|premosti|spajan|spoji|povezivanje|podesavanj|ucenje hoda|start up|push button|pritisni|drzi taster|drzite|ozi[cč]|otpusti|rashod|ukloni.*senz|bez sigurnos|trimer|dip switch|osigurac|kondenzator|otvori.*(?:kucist|poklop|central)|(?:snag|sil)[auoei]?\b.*(?:pojac|povec|podes)|(?:pojac|povec|podes|smanj).*(?:snag|sil|hod|zatvar|otvar|motor|central)|\b(?:fsw|com|stop|gnd|nc|no contact|0v|l1|l2)\b|kleme|terminal|zic[aeu]|prikljuc|spojim|spojiti|spojite|povezem|povezati|povezite|vezem|shemu|sema povez|raspored pin|servisn[ia] (?:korak|uput)|otklon|poprav|rastav|odvrn|zameni[mti]|izmer|multimet|premosc|blokira[mjt]|deblok|ukloni.*zastit|obris.*memorij/.test(s)
 const fault=/servis|kvar|gresk|treper|problem|otkaz|nece|nece da|otkaz|prijava kvara|ne (?:radi|reag|otvar|zatvar|ide|krece|pokrec|mogu|pomera|mrda|funkcion|spusta|dize)|stane|staje|vraca|zuj|skrip|trza|uspor|zaglavi|tesko (?:ide|se|krece)|pokvaren|doesn t|won t|malfunction|repair|fault|error/.test(s)
 if(!danger&&!technical&&(output||!fault))return null
 return {odgovor:danger?'Obustavite korišćenje. Udaljite se i upozorite druge da ne prilaze. Ne dodirujte uređaj i ne pokrećite ga radi provere ili snimanja. Ako postoji požar ili neposredna opasnost po ljude, odmah pozovite hitne službe. Servis 065 576 4215.':
 'Za ovaj problem potreban je serviser. Ne pokrećite uređaj radi provere, ne otvarajte kućište i ne menjajte zaštitu ili podešavanja. '+(/zatvar|foto/.test(s)?'Sa bezbednog mesta možete pogledati da li je prolaz zaklonjen. ':'')+'U prijavi navedite model ako ga znate i šta ste primetili. Za povratak na izbor opreme pokrenite novi razgovor.',
 links:[['Prijavite kvar','dijagnostika-kapije.html']],ready:false}
}

function PSRecommend(history) {
 const norm=normalizeGate
 const val=(s,re)=>{const m=s.match(re);return m?Number(m[1]):undefined};
 const number='(\\d+(?:\\.\\d+)?)',unit='\\s*(?:m\\b|metara\\b|metra\\b|metar\\b)', kg='\\s*(?:kg\\b|kilograma\\b|kilogram\\b|kila\\b)';
 const field=(s,pattern,u)=>val(s,new RegExp('(?:'+pattern+')[^\\d.;!?]{0,28}'+number+u))??val(s,new RegExp(number+u+'[^\\d.;!?]{0,15}(?:'+pattern+')'));
 let d={},messages=history.filter((_,i)=>i%2===0).map(norm);
 for(let i=0;i<messages.length;i++){
   let s=messages[i], prev=norm(history[2*i-1]||'');
   let kind=/garaz|sekcion|segmentn|podizn/.test(s)?'garage':/ramp|barijer/.test(s)?'barrier':/klizn/.test(s)?'sliding':/kriln|dvokril|jednokril/.test(s)?'swing':null;
   if(kind&&d.kind&&kind!==d.kind)d={}; if(kind)d.kind=kind;
   s=s.replace(/[‐‑‒–—−-]/g,' ').replace(/\b(?:vaj\s*faj|vi\s*fi|wi\s*fi)\b/g,'wifi').replace(/\bbi\s+di\b/g,'bidi');messages[i]=s;
   if(/(?:bez|ne zelim|ne treba(?: mi)?)\s+(?:wi[\s-]*fi|telefon|bidi)/.test(s))d.wifi=false;else if(/wi[\s-]*fi|bidi|telefon|aplikacij|mobiln/.test(s))d.wifi=true;
   if(/zapin|zaglavlj|tesko (?:ide|klizi|se pomera)|ne ide lako|tesko se krece/.test(s))d.risk=true;else if(/lako (?:ide|klizi|se pomera|se krece)|ide lako|bez otpora|ne zapinje/.test(s))d.risk=false;
   if(/industrij|intenziv|fabrika|prometan|zajednicki|stamben[a-z]* zgrad/.test(s))d.intense=true;
   if(/trofaz|3 faze|400\s*v/.test(s))d.phase=true;
   if(/sirok[a-z]* stub|dubok[a-z]* stub|zglobn/.test(s))d.art=true;
   if(/pun[a-z]* (?:lim|ispun|kapij)|jak vetar|izlozen[a-z]* vetru/.test(s))d.wind=true;
   const day=val(s,/(\d+(?:\.\d+)?)\s*(?:puta|ciklusa|otvaranja|vozila|automobila)?\s*(?:na dan|dnevno|u toku dana)/), hour=val(s,/(\d+(?:\.\d+)?)\s*(?:puta|ciklusa|otvaranja|vozila|automobila)?\s*(?:na sat|po satu|u satu|\/h|na cas|u najprometnijem satu)/);
   if(day!==undefined)d.day=day;if(hour!==undefined)d.hour=hour;
   const dimensions=s.match(/(\d+(?:\.\d+)?)\s*m?\s*[x×]\s*(\d+(?:\.\d+)?)\s*m\b/); if(dimensions&&d.kind==='garage'){d.width=+dimensions[1];d.height=+dimensions[2]}
   const w=field(s,'sirina(?: prolaza| otvora)?|prolaz|otvor',unit), l=field(s,'duzina(?: krila)?|dugack[a-z]*|dug[a-z]*|krilo',unit);
   const generic=val(s,new RegExp(number+unit)), mass=val(s,new RegExp(number+kg));
   if(w!==undefined)d.width=w;if(l!==undefined)d.length=l;
   if(generic!==undefined&&w===undefined&&l===undefined&&!dimensions){
      if(/sirina|prolaz|otvor/.test(prev)&&! /duzina krila|dugacko krilo/.test(prev))d.width=generic;
      else d.length=generic;
   }
   if(mass!==undefined){d.mass=mass;d.massTotal=/ukupno|oba krila|cela kapija/.test(s);if(/po krilu|svako krilo|jedno krilo/.test(s))d.massTotal=false}
   if(/dvokril|dva krila|2 krila/.test(s))d.leaves=2;else if(/jednokril|jedno krilo/.test(s))d.leaves=1;
   if(/(?:po krilu|svako krilo|jedno krilo)/.test(s)&&generic!==undefined&&!dimensions)d.length=generic;
   if(/sekcion|segmentn|sekcij/.test(s))d.door='sekciona';else if(/rolo/.test(s))d.door='rolo';else if(/kip|podizn/.test(s))d.door='kip';
   if(/cena|koliko kosta|ponud|upit/.test(s))d.quote=true;
 }
 const last=messages.at(-1)||'', all=messages.join(' ');
 if(d.kind && [d.width,d.height,d.length,d.mass].some(x=>x===0))return {odgovor:'Mere i masa moraju biti veće od nule. Proverite vrednosti u metrima i kilogramima.',links:[],ready:false};
 const niceModels=s=>[/(?:\broad|\brd)\s*-?\s*400\b/.test(s)&&'Road 400',/(?:\brobo|\bro)\s*-?\s*600\b/.test(s)&&'Robo 600'].filter(Boolean)
 const named=niceModels(last)
 const prevModels=niceModels(norm(history.at(-2)||''))
 const pageModel=typeof location==='undefined'?[]:({'/nice-road-400.html':['Road 400'],'/nice-robo-600.html':['Robo 600'],'/proizvod-nice-bidi-wifi.html':['Road 400','Robo 600']}[location.pathname]||[])
 const models=named.length?named:messages.map(niceModels).filter(x=>x.length).at(-1)||(prevModels.length?prevModels:pageModel)
 const other=/robus|rbs\s*\d|faac|cardin|key automation|bft|slh|toona|too\s*\d/.test(last)
 const wireless=/wi\s*fi|bi\s*di|vaj\s*faj|vi\s*fi|telefon|aplikacij|mobiln/.test(last)
 const wifiAsk=wireless||(pageModel.length&&/kompatibil|odgovara|podrzava/.test(last)&&pageModel.length===2)||d.wifi&&(/kompatibil|odgovara|podrzava|radi li|da li radi|ponud|upit/.test(last)||named.length)
 const hasMeasures=/(?:\d\s*(?:kg|kila|kilogram|m\b|metar|metra|dnevno|na sat))/.test(last)
 const service=/ne radi|kvar|gresk|treperi|reset|kako (?:da )?(?:pove|spoj|ugrad|podes|instal)|prikljuc|sem[au] povez|programir|ne mogu|problem/.test(last)
 const old=/starij|stari\b|polovn|iz 20[01]\d|pre \d+ godin/.test(all)
 const moduleLink=['Nice BiDi-WiFi','proizvod-nice-bidi-wifi.html']
 if(models.length&&wifiAsk&&!other&&!service&&d.wifi!==false&&(!d.kind||d.kind==='sliding')&&(!hasMeasures||named.length&&/imam motor|vec imam|postojec/.test(last))&&(!d.mass||!(d.length||d.width)||named.length||/kompatibil|podrzava|da li|moze li|odgovara|ponud|upit/.test(last))){
   const names=models.map(x=>'Nice '+x).join(' i ')
   const links=models.map(x=>['Nice '+x,x==='Road 400'?'nice-road-400.html':'nice-robo-600.html'])
   const existing=/vec imam|imam (?:motor|nice|road|robo)|postojec|ugradjen|montiran/.test(all)
   const answer='Da, '+names+(models.length>1?' iz naše ponude podržavaju':' iz naše ponude podržava')+' Nice BiDi-WiFi. Uz ovaj dodatni modul možete da otvorite i zatvorite kapiju i proverite njen status u aplikaciji MyNice.'+(old?' Za stariji pogon proverite oznaku centrale pre kupovine modula.':'')
   return {odgovor:answer,links:[...links,moduleLink],ready:true,sazetak:(existing?'Molim ponudu za Nice BiDi-WiFi za postojeći motor ':'Molim ponudu za ')+names+(existing?'':' uz Nice BiDi-WiFi')+'. '+[d.length&&d.length+' m',d.mass&&d.mass+' kg',d.day&&d.day+' otvaranja dnevno'].filter(Boolean).join(', ')}
 }
 if(!d.kind&&models.length&&hasMeasures)d.kind='sliding'
 if(!d.kind)return null;
 if(/ne radi|pokvar|kvar|servis|gresk|treperi|povez|spajanj|most|reset|programir|memorisan|imam motor|postojec[a-z]* motor|daljinac ne/.test(last))return null;
 if(/^(?:hvala|super|odlicno|cao|pozdrav|ok|vazi)[.! ]*$/.test(last))return null;
 if(/\b(?:kako|zasto|sta je|razlika|koliko kosta|cena|garancija|alternativa)\b/.test(last)&&!/(?:\d\s*(?:kg|m\b)|wi[\s-]*fi|preporuc)/.test(last))return null;
 const links=[], add=(name,path)=>{links.push([name,path]);return name};
 const result=(odgovor,ready=false)=>({odgovor,links,ready,sazetak:ready?'Zanima me '+links.map(x=>x[0]).join(links.length===2&&links[1][0]==='Nice BiDi-WiFi'?' + ':' / ')+'. '+[d.kind==='sliding'?'Klizna kapija':d.kind==='swing'?'Krilna kapija':d.kind==='barrier'?'Parking rampa':'Garažna vrata',d.length&&d.length+' m',d.width&&'prolaz '+d.width+' m',d.mass&&d.mass+' kg',d.day&&d.day+' ciklusa/dan',d.hour&&d.hour+' ciklusa/h',d.wifi&&'Wi-Fi upravljanje'].filter(Boolean).join(', '):''});
 const end=' Ovo je preliminarni izbor, ne potvrda ugradnje. Monter proverava mehaniku, sile i bezbednosnu opremu.';
 if(d.kind==='sliding'){
   const m=d.mass,L=d.length||d.width, high=d.intense||d.hour>8||d.day>50;
   if(d.length&&d.width&&d.length<d.width)return result('Podaci se ne slažu: krilo '+d.length+' m ne može potpuno zatvoriti prolaz od '+d.width+' m. Proverite ukupnu dužinu pokretnog krila i širinu prolaza.'+(m>=400&&m<=600?' Za tu masu preliminarni kandidati su Nice Robo 600, Nice Robus RBS800 ili FAAC 741 C, ali tek posle potvrde mera i ciklusa.':' Nemojte još kupovati motor.'));
   if(d.risk)return result('Kapija se teško kreće. Prekinite korišćenje i pozovite servisera da proveri mehaniku. Jači motor nije rešenje za zaglavljivanje. Kada se slobodno kreće, biramo motor prema masi, dužini i radnom režimu.');
   if(!m||!L)return result(!m?'Kolika je približna masa klizne kapije u kg (ili materijal i ispuna)?':'Kolika je ukupna dužina pokretnog krila u metrima?');
   if(m>3500||L>42)return result('U katalogu nemamo potvrđen pogon za ovu kombinaciju mase i dužine. Potreban je poseban industrijski proračun.');
   let p,a, note='',wifi='';
   const requested=messages.map(niceModels).filter(x=>x.length===1).at(-1)?.[0]
   if(m<=480&&L<=8&&!high&&d.wifi){
     const road=m<=320&&L<=6&&requested!=='Robo 600'
     const name=add(road?'Nice Road 400':'Nice Robo 600',road?'nice-road-400.html':'nice-robo-600.html')
     add(...moduleLink)
     const reason=road?'Za kućnu upotrebu ovaj pogon do 400 kg ima rezervu u nosivosti.':'Pogon do 600 kg daje rezervu u nosivosti za ovu kapiju.'
     return result('Za kliznu kapiju od '+L+' m i '+m+' kg predlažem '+name+' + Nice BiDi-WiFi. '+reason+(road?' Alternativa za proveru je Nice Robo 600 sa istim BiDi-WiFi modulom.':'')+'\n\n'+name+' iz naše ponude podržava ovaj dodatni modul. Preko aplikacije MyNice možete da otvorite i zatvorite kapiju i proverite njen status.'+(old?' Kod starijih pogona proveravamo oznaku centrale.':'')+'\n\n'+(!d.day?'Koliko puta dnevno otvarate kapiju?':!d.hour?'Koliko otvaranja očekujete u najprometnijem satu?':'Pre ugradnje proveravamo ručni hod kapije i sigurnosnu opremu.'),true)
   }
   if(m<=320&&L<=6&&!high){p=add('Nice Road 400','nice-road-400.html');a=add('Nice Robus RBS400','nice-robus-rbs400.html');note='Road 400 je deklarisan do 400 kg.'}
   else if(m<=480&&L<=8&&!high){p=add('Nice Robo 600','nice-robo-600.html');a=add('FAAC 741 C','faac-741.html');note='Klasa 600 kg, uz proveru kombinacije dužine, mase i ciklusa.'}
   else if(m<=640&&L<=8&&!high){p=add(d.wifi?'Nice Robus RBS800':'FAAC 741 C',d.wifi?'nice-robus-800.html':'faac-741.html');a=add('FAAC C721','proizvod-faac-c721.html');note='Za ovu masu biram rezervu iz klase 800–900 kg.';if(d.wifi){add('Nice BiDi-WiFi','proizvod-nice-bidi-wifi.html');wifi=' RBS800 podržava BiDi-WiFi; proveriti reviziju.'}}
   else if(m<=320&&L<=15){p=add('FAAC C720','proizvod-faac-c720.html');a=add('FAAC C721','proizvod-faac-c721.html');note='C720 je deklarisan do 400 kg i za kontinuirani rad.';}
   else if(m<=640&&L<=15){p=add('FAAC C721','proizvod-faac-c721.html');a=add('FAAC 844 C','proizvod-faac-844-c.html');note='C721 je deklarisan do 800 kg i za kontinuirani rad.'}
   else if(m<=1440&&L<=40){p=add('FAAC 844 C','proizvod-faac-844-c.html');note='844 C je deklarisan do 1.800 kg za kontinuirani rad; proveriti zupčanik.';if(d.wifi)wifi=' Proveriti Simply Connect za tačnu E781S LC centralu.'}
   else if(m<=3500&&L<=42){p=add('FAAC 884 MC 3PH','faac-884-mc-3ph.html');note='Trofazni industrijski pogon do 3.500 kg, uz ograničenje radnog režima iznad 2.000 kg.'+(d.phase?'':' Potvrdite dostupnost trofaznog napajanja.');}
   if(d.wifi&&!wifi)wifi=' Za Wi-Fi je potrebno potvrditi tačnu centralu i kompatibilan modul; Bluetooth nije isto što i Wi-Fi.';
   return result('Za kliznu kapiju od '+L+' m i '+m+' kg preporučujem '+p+'. '+(a?'Alternativa: '+a+'. ':'')+note+wifi+' Predvideti odgovarajuće fotoćelije, signalnu lampu i letvu.'+end+(!d.day&&!d.hour?' Koliko otvaranja dnevno i u najprometnijem satu očekujete?':''),true);
 }
 if(d.kind==='swing'){
   let L=d.length||(d.width&&d.leaves?d.width/d.leaves:0),m=d.mass;
   if(d.massTotal&&d.leaves)m/=d.leaves;
   if(!L||!m)return result(!L?'Kolika je dužina jednog krila, ne ukupna širina prolaza?':'Kolika je masa jednog krila (ili ukupna masa oba krila)?');
   if(d.massTotal&&!d.leaves)return result('Da li je kapija jednokrilna ili dvokrilna? Navedena masa je ukupna, a motori se biraju po krilu.');
   if(d.risk)return result('Prvo otklonite mehanički otpor i proverite šarke; ne birati jači motor kao zamenu za ispravnu mehaniku.');
   if(L>5||m>500)return result('Za '+L+' m i '+m+' kg po krilu nemam potvrđeno standardno rešenje u katalogu. Potreban je proračun geometrije, vetra i momenta.');
   let p,a,n;
   if(d.art&&L<=2.5&&m<=280){p=add('FAAC 392 C','faac-392-c.html');n='Zglobna ruka pogodna za određene duboke stubove; iznad 2 m predvideti električnu bravu.';}
   else if(L<=2.4&&m<=240&&!d.wifi&&!d.intense){p=add('Nice TOO3024','proizvod-nice-too3024.html');a=add('Genius G-BAT 300 / 324','proizvod-genius-g-bat-300-324-faac.html');n='TOO3024 je klipni pogon; proveriti A/B kote i krivu mase i dužine.';}
   else if(L<=3&&m<=400){p=add('Nice Toona TO4024','proizvod-nice-toona-to4024.html');a=add('FAAC 415 L','faac-415-l.html');n='TO4024 je pogon do 3 m po krilu, uz fabrički dijagram mase i dužine.';}
   else {p=add('Nice Toona TO5024','proizvod-nice-toona-to5024.html');if(L<=4)a=add('FAAC 415 L','faac-415-l.html');n='TO5024 je pogon do 5 m po krilu, ali dozvoljena masa opada sa dužinom; obavezno proveriti fabrički dijagram pre izbora.';}
   if(d.wifi){if(p.includes('Toona')){add('Nice BiDi-WiFi','proizvod-nice-bidi-wifi.html');n+=' Za telefon: BiDi-WiFi uz kompatibilnu MC824H.'}else if(p.includes('392'))n+=' Za telefon: Simply Connect uz kompatibilnu E034.';else n+=' Wi-Fi modul birati prema tačnoj centrali.'}
   return result('Za kapiju sa krilima '+L+' m i oko '+m+' kg po krilu, kandidat je '+p+'. '+(a?'Alternativa za proveru: '+a+'. ':'')+n+(d.wind?' Puna ispuna ili vetar zahtevaju poseban proračun.':'')+' Potrebne su A/B kote, ugao otvaranja, fotoćelije i zaštita od priklještenja.'+end,true);
 }
 if(d.kind==='barrier'){
   const L=d.width||d.length;if(!L)return result('Kolika je korisna širina prolaza i približan broj vozila dnevno/u najprometnijem satu?');
   if(L>=9)return result('Za prolaz od '+L+' m nije potvrđeno da ga pokriva jedna rampa; razmotriti dva kraka i projektovati raspored.');
   let p,a,n;
   if(L<=5.5){p=add('FAAC B614','faac-b614.html');a=add('FAAC B680H','faac-b680h.html');n='B614 ima deklarisan krak do 6 m i kontinuirani rad.';}
   else if(L<=7.5){p=add('FAAC B680H','faac-b680h.html');a=add('Nice L9BAR','proizvod-nice-l9bar-l-bar.html');n='B680H je deklarisana za krak 2–8 m i kontinuirani rad.';}
   else{p=add('Nice L9BAR','proizvod-nice-l9bar-l-bar.html');n='Krak 7–9 m, uz proveru oslonca, konfiguracije i korisne širine.';}
   return result('Za prolaz od '+L+' m preporučujem '+p+'. '+(a?'Alternativa: '+a+'. ':'')+n+' Korisna širina nije isto što i nominalna dužina kraka. Predvideti zaštitne fotoćelije, detekciju vozila (petlja/radar prema projektu), pristupni čitač ili daljinske.'+end,true);
 }
 if(d.kind==='garage'){
   if(d.door==='rolo')return result('Za rolo vrata se ne koristi standardni plafonski lančani/kaišni pogon. Potrebni su podaci o osovini, masi i postojećem pogonu.');
   if(!d.width||!d.height){return result('Da li su vrata sekciona ili kip i koje su širina i visina (npr. 2,5 x 2,2 m)?')}
   let area=d.width*d.height;if(area>24||d.height>4)return result('Za ovu veliku površinu treba proveriti industrijski pogon i balans vrata; ne mogu pouzdano preporučiti kućni plafonski motor.');
   let p,a,n;
   if(d.day>150||d.hour>40)return result('Radni režim prevazilazi potvrđenu klasu kućnih motora u katalogu; neophodan je industrijski proračun.');
   if(d.day>40||d.hour>20||area>12){p=add('Nice Spider 1200BLW','proizvod-nice-spider-1200blw.html');n='1200 N, do 150 ciklusa dnevno i ugrađen Wi-Fi.';}
   else if(d.wifi||area>7){p=add('Nice Spider 800W','proizvod-nice-spider-800-800w.html');a=add('Nice Spider 1200BLW','proizvod-nice-spider-1200blw.html');n='800 N; verzija 800W ima ugrađen Wi-Fi (običan 800 nema).';}
   else{p=add('Nice Spido 600','proizvod-nice-spido-600.html');a=add('FAAC D600','proizvod-faac-d600.html');n='Klasa 600 N; Spido 600 ima deklarisanih 40 ciklusa dnevno.';}
   return result('Za garažna vrata '+d.width+' × '+d.height+' m kandidat je '+p+'. '+(a?'Alternativa: '+a+'. ':'')+n+' Proveriti tip vrata, balans opruga, tačnu dozvoljenu površinu i odgovarajuću šinu. '+end,true);
 }
 return null;
}
function productLinks(links){
 if(!links?.length)return;
 const row=document.createElement('div');row.className='models';
 for(const [label,path] of links){const link=document.createElement('a');link.href='/'+path;link.target='_blank';link.rel='noopener';link.textContent=label+' ↗';row.append(link)}
 const examples={'nice-road-400.html':'nice-road-400','nice-robo-600.html':'nice-robo-600','faac-740.html':'faac-740','nice-too-3024-4500-4524.html':'nice-too-3024','proizvod-nice-spido-600.html':'nice-spido','proizvod-genius-g-bat-300-324-faac.html':'faac-g-bat'};
 const model=links.find(([,path])=>examples[path]);
 if(model){
   const demo=document.createElement('a');
   const clip=model[1]==='nice-robo-600.html'&&links.some(x=>x[1]==='proizvod-nice-bidi-wifi.html')?'nice-robo-600-bidi':examples[model[1]];
   demo.href='/video-'+clip+'.html';demo.textContent='▶ Snimak · '+model[0];demo.target='_blank';demo.rel='noopener';row.append(demo)
 }
 log.append(row);log.scrollTop=log.scrollHeight
}
async function send(t){
 if(!t||busy)return
 
 const id=run;busy=true;choices([]);input.value='';input.disabled=true;say(t,true);say('Pišem odgovor…');const pending=log.lastChild
 try{
 const data=[...history,t];
 let a=serviceReply(data.filter((_,i)=>i%2===0).join(' '))||PSRecommend(data);
 // Catalog-backed recommendations do not depend on the remote AI or a lead form.
 if(!a){
   const remote=data.slice(-21);
   const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(remote),signal:AbortSignal.timeout(25000)});
   if(id!==run)return;
   if(!r.ok)throw Error(String(r.status));
   a=await r.json();
   if(typeof a.odgovor!=='string'||!a.odgovor.trim())throw Error('Prazan odgovor');
   // Do not present a lead collection prompt as a recommendation.
   a.ready=false;
   if(/whatsapp|pošaljite (?:upit|fotografiju)/i.test(a.odgovor)&&!/(?:ponud|upit|whats|cena|koliko košta)/i.test(t)&&!a.model){
     a.odgovor='Mogu pomoći pri izboru konkretnog modela. Opišite šta želite da saznate (vrstu ulaza, dimenzije i masu ili oznaku postojećeg motora/centrale). Za tehničku proveru ne morate odmah slati upit.';
   }
   if(/ponud|upit|whats/i.test(t)&&a.sazetak)a.ready=true;
   const shield=serviceReply([a.odgovor,a.sazetak||''].join(' '),true);
   if(shield)a=shield;
   else a.links=[];
 }
 if(id!==run)return;
 pending.remove();log.querySelector('.quote')?.remove();say(a.odgovor);history.push(t,a.odgovor);productLinks(a.links);
 if(a.ready&&a.sazetak)contact(a.sazetak);
 }catch(err){if(id===run){pending.remove();say(err.message==='429'?'Previše poruka u jednom minutu. Sačekajte minut pa pokušajte ponovo.':'AI veza trenutno nije dostupna. Možete ipak dobiti izbor motora ako navedete vrstu ulaza, dimenzije i masu.');input.value=t}}

 finally{if(id===run){busy=false;input.disabled=false}}
}
form.onsubmit=e=>{e.preventDefault();send(input.value.trim())}
function toggle(open){$('article').hidden=!open;$('#start').hidden=open;$('#start').setAttribute('aria-expanded',String(open));$(open?'#close':'#start').focus()}
$('#start').onclick=()=>toggle(true);$('#close').onclick=()=>toggle(false);$('#new').onclick=reset;root.onkeydown=e=>{if(e.key==='Escape')toggle(false)};reset()
})()
