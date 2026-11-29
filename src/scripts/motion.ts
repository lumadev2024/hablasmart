import { animate, inView, stagger, scroll } from 'framer-motion/dom';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const GROUPS: Array<[string, string]> = [
  ['.a-head', ':scope'],
  ['.a-pains', ':scope > li'],
  ['.a-steps', ':scope > .a-step'],
  ['.a-defs', ':scope > div'],
  ['.a-ticks', ':scope > li'],
  ['.a-faq', ':scope > details'],
  ['.a-cards', ':scope > *'],
  ['.a-plans', ':scope > *'],
];
const SINGLES = '.a-work, .a-band, .a-formcard, .a-block, .a-calc, .a-aside, .a-cta-inner, .a-pains-cta';

let stopScroll: (() => void) | null = null;
const stopsView: Array<() => void> = [];
document.addEventListener('astro:before-swap', () => { stopsView.splice(0).forEach((f) => f()); stopScroll?.(); stopScroll = null; });

function reveal() {
  if (reduce()) return;
  const done = (els: Element[]) => els.forEach((e) => ((e as HTMLElement).style.cssText += ';opacity:1;transform:none'));

  GROUPS.forEach(([parent, child]) => {
    document.querySelectorAll<HTMLElement>(parent).forEach((p) => {
      const items = child === ':scope' ? [p] : Array.from(p.querySelectorAll<HTMLElement>(child));
      if (!items.length) return;
      items.forEach((i) => i.setAttribute('data-m', ''));
      stopsView.push(inView(p, () => {
        animate(items, { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0px)'] },
          { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: stagger(0.07) })
          .finished.then(() => items.forEach((i) => { i.style.opacity = ''; i.style.transform = ''; i.removeAttribute('data-m'); }));
      }, { amount: 0.15 }));
    });
  });

  document.querySelectorAll<HTMLElement>(SINGLES).forEach((el) => {
    if (el.hasAttribute('data-m')) return;
    el.setAttribute('data-m', '');
    stopsView.push(inView(el, () => {
      animate(el, { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0px)'] },
        { duration: 0.7, ease: [0.22, 1, 0.36, 1] })
        .finished.then(() => { el.style.opacity = ''; el.style.transform = ''; el.removeAttribute('data-m'); });
    }, { amount: 0.12 }));
  });
}

function parallaxAndProgress() {
  stopScroll?.();
  stopScroll = null;
  if (reduce()) return;
  const bar = document.getElementById('scroll-progress');
  const frames = document.querySelector<HTMLElement>('.a-hero .a-frames');
  const stops: Array<() => void> = [];
  if (bar) stops.push(scroll(animate(bar, { transform: ['scaleX(0)', 'scaleX(1)'] }, { ease: 'linear' })));
  if (frames && window.innerWidth > 900) {
    stops.push(scroll(animate(frames, { transform: ['translateY(0px)', 'translateY(-36px)'] }, { ease: 'linear' }),
      { target: frames, offset: ['start start', 'end start'] }));
  }
  stopScroll = () => stops.forEach((s) => s());
}

function faq() {
  document.querySelectorAll<HTMLDetailsElement>('.a-faq details').forEach((d) => {
    if (d.dataset.mfaq) return;
    d.dataset.mfaq = '1';
    const sum = d.querySelector('summary')!;
    sum.addEventListener('click', (ev) => {
      if (reduce()) return;
      ev.preventDefault();
      const body = Array.from(d.children).filter((c) => c !== sum) as HTMLElement[];
      if (d.open) {
        animate(body, { opacity: [1, 0] }, { duration: 0.18 }).finished.then(() => { d.open = false; body.forEach((b) => (b.style.opacity = '')); });
      } else {
        d.open = true;
        animate(body, { opacity: [0, 1], transform: ['translateY(-6px)', 'translateY(0px)'] }, { duration: 0.35, ease: [0.22, 1, 0.36, 1] });
      }
    });
  });
}

export function initMotion() {
  document.documentElement.classList.add('m-ready');
  reveal();
  parallaxAndProgress();
  faq();
}

/** Anima un numero (usato dal calcolatore). Il testo finale è sempre garantito. */
let tick = 0;
export function tweenText(el: HTMLElement, from: number, to: number, fmt: (n: number) => string) {
  const id = ++tick;
  if (reduce() || from === to) { el.textContent = fmt(to); return; }
  animate(from, to, { duration: 0.45, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { if (id === tick) el.textContent = fmt(Math.round(v)); } });
  setTimeout(() => { if (id === tick) el.textContent = fmt(to); }, 520);
}
(window as any).__tweenText = tweenText;
