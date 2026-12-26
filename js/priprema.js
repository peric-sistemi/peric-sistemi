(() => {
  'use strict';
  const guide = document.getElementById('priprema');
  if (!guide) return;

  // Keep the entered values readable on paper even when longer than their inputs.
  function prepareSheet() {
    guide.querySelectorAll('#lista input[type="text"], #lista textarea').forEach(field => {
      field.nextElementSibling.textContent = field.value;
    });
  }
  window.addEventListener('beforeprint', prepareSheet);
  window.addEventListener('afterprint', () => guide.classList.remove('sheet-only'));
  guide.querySelectorAll('[data-print]').forEach(button => {
    button.addEventListener('click', () => {
      guide.classList.toggle('sheet-only', button.dataset.print === 'sheet');
      prepareSheet();
      window.print();
    });
  });

  // PDF links also work without scripting. Load one original only when requested.
  const dialog = guide.querySelector('.pl-pdf');
  if (!dialog || typeof dialog.showModal !== 'function' || navigator.pdfViewerEnabled === false) return;
  const target = document.getElementById('pl-frame');
  const title = document.getElementById('pl-doc-title');
  const original = document.getElementById('pl-full');
  document.getElementById('pl-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => target.replaceChildren());
  guide.querySelectorAll('.pl-source a').forEach(link => {
    const button = document.createElement('button');
    const label = link.querySelector('strong').textContent + ' · ' +
      link.querySelector('span').textContent + ' · PDF str. ' + link.hash.slice(6);
    button.type = 'button';
    button.textContent = 'Pregled ovde';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', 'Pregled na stranici · ' + label);
    button.addEventListener('click', () => {
      title.textContent = label;
      original.href = link.href;
      dialog.showModal();
      const frame = document.createElement('object');
      frame.title = label;
      frame.type = 'application/pdf';
      frame.data = link.href;
      const fallback = original.cloneNode(true);
      fallback.removeAttribute('id');
      fallback.textContent = 'Otvori šemu · ' + label + ' ↗';
      frame.append(fallback);
      target.replaceChildren(frame);
    });
    link.after(button);
  });
})();