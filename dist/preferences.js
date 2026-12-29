// Run before CSS to paint the right theme on the first frame.
const preferences = (() => {
  const root = document.documentElement;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const supported = {language: ['en','de','uk'], theme: ['light','dark']};
  const choice = {};
  const key = name => 'portfolio.' + name;
  function read(name) {
    try {
      const value = localStorage.getItem(key(name));
      if (supported[name].includes(value)) return value;
    } catch { /* Private browsing may disable storage. */ }
    return 'auto';
  }
  function browserLanguage() {
    const list = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const locale of list) {
      const lang = locale?.toLowerCase().split('-')[0];
      if (supported.language.includes(lang)) return lang;
    }
    return 'en';
  }
  function apply() {
    const before = root.lang;
    root.lang = choice.language === 'auto' ? browserLanguage() : choice.language;
    root.dataset.theme = choice.theme === 'auto' ? (dark.matches ? 'dark' : 'light') : choice.theme;
    root.style.colorScheme = root.dataset.theme;
    if (before !== root.lang) window.dispatchEvent(new Event('portfolio-language'));
    window.dispatchEvent(new Event('portfolio-preferences'));
  }
  function set(name, value) {
    if (value !== 'auto' && !supported[name].includes(value)) return;
    choice[name] = value;
    try {
      if (value === 'auto') localStorage.removeItem(key(name));
      else localStorage.setItem(key(name), value);
    } catch { /* Keep the choice in this tab. */ }
    apply();
  }
  function restore() {
    for (const name in supported) choice[name] = read(name);
    apply();
  }
  restore();
  dark.addEventListener('change', apply);
  window.addEventListener('languagechange', apply);
  window.addEventListener('storage', e => {
    if (!e.key || Object.keys(supported).some(name => key(name) === e.key)) restore();
  });
  function toggleTheme() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    // Switching back to the device setting also restores automatic changes.
    set('theme', next === (dark.matches ? 'dark' : 'light') ? 'auto' : next);
  }
  return {choice, set, browserLanguage, dark, toggleTheme};
})();
