/* Prepare a local inquiry. No persistence or network call until a customer chooses a channel. */
(() => {
  "use strict";
  const form = document.getElementById("estimate-form");
  if (!form) return;
  const $ = id => document.getElementById(id);
  const model = $("estimate-model"), type = $("estimate-type");
  const selection = new URLSearchParams(location.search).get("model");
  const categories = {sliding:"Klizna kapija", barrier:"Automatska parking rampa", garage:"Garažna vrata – ugradnja motora"};
  const models = typeof PS_EQUIPMENT_CATALOG !== "undefined" ? PS_EQUIPMENT_CATALOG : [];
  for (const item of models) {
    const option = document.createElement("option");
    option.value = item.id; option.textContent = item.name;
    model.append(option);
  }
  const selected = models.find(item => item.id === selection);
  if (selected) {
    model.value = selected.id;
    type.value = selected.group === "swing" ? "" : categories[selected.group] || "Kupovina opreme bez ugradnje";
  }
  const preview = $("estimate-preview"), copy = $("estimate-copy"), status = $("estimate-status");
  const val = id => $(id).value.trim();
  const clear = () => {
    preview.hidden = true; copy.value = ""; status.textContent = "";
    $("estimate-wa").disabled = true; $("estimate-email").disabled = true;
  };
  form.addEventListener("input", clear); form.addEventListener("change", clear);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const choice = models.find(item => item.id === model.value);
    const lines = [
      "Poštovanje, želim početnu procenu i ponudu za automatiku ili elektroinstalacije.",
      "Tip sistema: " + val("estimate-type"),
      "Model: " + (choice?.name || "Potreban savet za izbor"),
      "Širina/dužina: " + (val("estimate-width") ? val("estimate-width") + " m" : "Nije poznato"),
      "Približna masa: " + (val("estimate-weight") ? val("estimate-weight") + " kg" : "Nije poznato"),
      "Broj otvaranja dnevno: " + (val("estimate-cycles") || "Nije poznato"),
      "Vrsta upita: " + val("estimate-service"),
      "Lokacija: " + val("estimate-city"),
      "Kontakt telefon: " + (val("estimate-phone") || "Nije naveden"),
      "Dodatni opis: " + (val("estimate-details") || "Nema dodatnog opisa"),
      "Fotografije kapije i postojeće opreme mogu poslati u razgovoru."
    ];
    const text = lines.join("\n");
    copy.value = text;
    $("estimate-wa").disabled = false; $("estimate-email").disabled = false;
    preview.hidden = false;
    status.textContent = "Upit je spreman, ali još nije poslat. Proverite tekst i izaberite kanal.";
    window.dispatchEvent(new CustomEvent("ps-tool-result", {detail:"estimate_completed"}));
    copy.focus();
  });
  $("estimate-wa").addEventListener("click", () => {
    if (!preview.hidden && copy.value) window.open("https://wa.me/381655764215?text=" + encodeURIComponent(copy.value), "_blank", "noopener,noreferrer");
  });
  $("estimate-email").addEventListener("click", () => {
    if (!preview.hidden && copy.value) location.href = "mailto:info@pericsistemi.rs?subject=" + encodeURIComponent("Upit za automatiku – Perić Sistemi") + "&body=" + encodeURIComponent(copy.value);
  });
  $("estimate-copy-button").addEventListener("click", async () => {
    copy.focus(); copy.select();
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(copy.value);
      status.textContent = "Tekst je kopiran. Otvorite Viber ili drugi kanal i nalepite poruku.";
    } catch (_) { status.textContent = "Tekst je označen. Kopirajte ga ručno i nalepite u razgovor."; }
  });
  clear();
  form.hidden = false;
})();
