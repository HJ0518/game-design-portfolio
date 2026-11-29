const slideStack = document.querySelector(":is(.blood-layout, .deck-reader-layout) .slide-stack");
const indexLinks = Array.from(document.querySelectorAll(":is(.blood-index, .deck-index) a"));
const sectionLinks = new Map(indexLinks.map(link => [link.hash.slice(1), link]));
const slides = Array.from(slideStack.children);

let currentSection;
const slideSections = slides.map(slide => {
  currentSection = sectionLinks.get(slide.id) ?? currentSection;
  return currentSection;
});

let activeLink = indexLinks.find(link => link.hasAttribute("aria-current"));
let frame = 0;

function updateCurrentSection() {
  frame = 0;
  const readingLine = Math.min(160, window.innerHeight / 3);
  let first = 0;
  let last = slides.length - 1;
  if (slides[last].getBoundingClientRect().bottom <= window.innerHeight + 1) {
    first = last;
  }
  while (first < last) {
    const middle = Math.floor((first + last + 1) / 2);
    if (slides[middle].getBoundingClientRect().top <= readingLine) {
      first = middle;
    } else {
      last = middle - 1;
    }
  }

  const nextLink = slideSections[first];
  if (nextLink === activeLink) return;
  activeLink?.removeAttribute("aria-current");
  nextLink.setAttribute("aria-current", "location");
  activeLink = nextLink;
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateCurrentSection);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
window.addEventListener("hashchange", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(slideStack);
scheduleUpdate();
