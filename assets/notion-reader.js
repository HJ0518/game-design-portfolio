(() => {
  const links = [...document.querySelectorAll('.notion-reader .deck-index a')];
  const nodes = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  let pending = false;
  function update() {
    pending = false;
    const viewport = document.documentElement.clientHeight;
    const line = Math.min(170, viewport * .38);
    let index = 0;
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i]?.getBoundingClientRect().top <= line) index = i;
    }
    if (scrollY + viewport >= document.documentElement.scrollHeight - 3) index = links.length - 1;
    for (const [i, link] of links.entries()) {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(update); } }
  function revealHash() {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    const disclosure = target.matches('details') ? target : target.closest('details') ?? (target.classList.contains('notion-alias') && target.nextElementSibling?.matches('details') ? target.nextElementSibling : null);
    if (disclosure && !disclosure.open) { disclosure.open = true; target.scrollIntoView(); }
    schedule();
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('hashchange',revealHash);
  new ResizeObserver(schedule).observe(document.querySelector('.notion-page'));
  revealHash();
  schedule();
})();
