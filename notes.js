/* Evidence notes. Wide screens show them in the margin; narrow ones open them in place. */
(() => {
  document.documentElement.classList.add('js');
  const wide = matchMedia('(min-width: 1180px)'), all = [...document.querySelectorAll('.ev')];
  all.forEach(b => {
    const note = b.nextElementSibling;
    b.type = 'button'; note.id = 'note-' + b.dataset.n; note.dataset.n = b.dataset.n;
    b.setAttribute('aria-describedby', note.id);
    for (const e of ['mouseenter', 'focus']) b.addEventListener(e, () => note.classList.add('lit'));
    for (const e of ['mouseleave', 'blur']) b.addEventListener(e, () => note.classList.remove('lit'));
    b.addEventListener('click', () => { if (!wide.matches) b.setAttribute('aria-expanded', note.classList.toggle('open')); });
  });
  const sync = () => all.forEach(b => {
    if (wide.matches) b.removeAttribute('aria-expanded');
    else b.setAttribute('aria-expanded', b.nextElementSibling.classList.contains('open'));
  });
  wide.addEventListener('change', sync); sync();

  // screenshots open larger; without JavaScript the link opens the picture itself
  const box = document.querySelector('#zoom'), big = box.querySelector('img');
  document.querySelectorAll('.zoom').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); big.src = a.href; big.alt = a.querySelector('img').alt; box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target !== big) box.close(); });
})();
