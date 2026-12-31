// The section Soukolí: parts of the works, kinds of drawings, the drawing that can be zoomed and moved, the record on demand. The text pages hold the section, the viewers load it into a dialog (okno.html).
import { diagramView } from './diagram-view.js?v=56a2819d41';

export function live(section) {
  const lang = section.lang, parts = [...section.querySelectorAll('.cast')], views = new Map();
  const wake = part => {                                                // a drawing gets its controls when it is first shown
    const image = part.querySelector('.stage img');
    if (!views.has(part)) views.set(part, diagramView(part.querySelector('.stage')));
    views.get(part)(lang, image.getAttribute('src'));
  };
  const pressed = (box, button) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button));
  const show = n => { parts.forEach(p => { p.hidden = p.dataset.cast !== n; }); wake(parts.find(p => !p.hidden)); };
  const pick = section.querySelector('.casti');
  pick?.querySelector('select')?.addEventListener('change', e => show(e.target.value));
  pick?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pressed(pick, b); show(b.dataset.cast); } });
  for (const part of parts) {
    const kinds = part.querySelector('.druhy'), image = part.querySelector('.stage img');
    kinds?.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      pressed(kinds, b);
      Object.assign(image, { width: b.dataset.w, height: b.dataset.h, alt: `${image.dataset.nazev}: ${b.textContent}`, src: b.dataset.src });
      image.closest('.stage').style.setProperty('--tvar', b.dataset.w / b.dataset.h);
      part.querySelectorAll('span[data-kind]').forEach(s => { s.hidden = s.dataset.kind !== b.dataset.kind; });
      wake(part);
    });
    const record = part.querySelector('.zapis');
    record?.addEventListener('toggle', async () => {
      if (!record.open || record.dataset.hotovo) return;
      const pre = record.querySelector('pre');
      try { const r = await fetch(record.dataset.zapis); if (!r.ok) throw r.status; pre.textContent = await r.text(); record.dataset.hotovo = 1; }
      catch { pre.textContent = section.dataset.chyba; }
    });
  }
  wake(parts.find(p => !p.hidden));
}
document.querySelectorAll('main .soukoli').forEach(live);
