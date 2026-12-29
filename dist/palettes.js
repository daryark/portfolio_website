// Temporary preview. Keep the selection in this URL so tabs can be compared independently.
(() => {
  const root = document.documentElement;
  const colors = ['blue','green'];
  function readPalette() {
    const value = new URLSearchParams(location.search).get('palette');
    root.dataset.palette = colors.includes(value) ? value : 'blue';
  }
  readPalette();
  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.getElementById('palettePanel');
    const trigger = document.getElementById('paletteButton');
    const picker = trigger.parentNode;
    const items = [...panel.querySelectorAll('button')];
    function mark() {
      items.forEach(item => item.setAttribute('aria-pressed', item.dataset.color === root.dataset.palette));
    }
    function toggle(open, focus=false) {
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (focus) (open ? panel.querySelector('[aria-pressed=true]') : trigger).focus({preventScroll:true});
    }
    function choose(item) {
      const color = item.dataset.color;
      if (!colors.includes(color)) return;
      root.dataset.palette = color;
      mark();
      const url = new URL(location.href);
      if (color === 'blue') url.searchParams.delete('palette');
      else url.searchParams.set('palette',color);
      history.replaceState(history.state,'',url);
      toggle(false,true);
    }
    mark();
    trigger.addEventListener('click', () => toggle(panel.hidden,true));
    panel.addEventListener('click', e => {
      const item = e.target.closest('button');
      if (item) choose(item);
    });
    picker.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        toggle(false,true);
      }
      if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      if (panel.hidden) return toggle(true,true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      items[(items.indexOf(document.activeElement)+step+items.length)%items.length].focus();
    });
    const outside = e => { if (!picker.contains(e.target)) toggle(false); };
    document.addEventListener('click',outside);
    document.addEventListener('focusin',outside);
    window.addEventListener('popstate', () => {readPalette();mark();});
  },{once:true});
})();
