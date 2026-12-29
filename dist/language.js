// Translate presentation text only. Project IDs, paths, input values and source code stay intact.
function tr(text) {
  const lang = document.documentElement.lang;
  return lang === 'en' ? text : translations[text]?.[lang] ?? text;
}
function bindPage() {
  const bindings = [];
  function bind(node, key) {
    const source = node[key];
    const text = source.trim();
    if (Object.hasOwn(translations, text)) {
      bindings.push(() => { node[key] = source.replace(text, () => tr(text)); });
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('[translate=no], pre, code, svg, #map, #details, #guide, #count, #filterButton, #localeCode, #motion')) {
      bind(node, 'nodeValue');
    }
  }
  for (const el of document.querySelectorAll('[aria-label], [alt]')) {
    if (el.closest('#map')) continue;
    for (const attr of ['aria-label','alt']) if (el.hasAttribute(attr)) bind(el.getAttributeNode(attr),'value');
  }
  for (const id of ['prev','next','repo']) bind($(id),'textContent');
  bind(document.querySelector('title'),'textContent');
  bind(document.querySelector('meta[name=description]'),'content');
  function translatePage() {
    bindings.forEach(update => update());
    setMode(mode);
    if (dialog.open) route(pos);
    updateDemos();
  }
  function sync() {
    $('language').value = preferences.choice.language;
    $('localeCode').textContent = document.documentElement.lang.toUpperCase();
    $('language').options[0].textContent = 'Auto (' + preferences.browserLanguage().toUpperCase() + ')';
    const dark = document.documentElement.dataset.theme === 'dark';
    $('theme').setAttribute('aria-checked', String(dark));
    $('theme').title = tr(dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  $('language').onchange = e => preferences.set('language', e.target.value);
  $('theme').onclick = preferences.toggleTheme;
  window.addEventListener('portfolio-language', translatePage);
  window.addEventListener('portfolio-preferences', sync);
  translatePage();
  sync();

  const menu = $('menu');
  const closeMenu = () => menu.setAttribute('aria-expanded','false');
  menu.onclick = event => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', open);
    if (open && event.detail === 0) $('links').querySelector('a').focus();
  };
  document.addEventListener('click', e => { if (!menu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => { if (!e.target.closest('nav')) closeMenu(); });
}
window.addEventListener('DOMContentLoaded', bindPage, {once:true});
