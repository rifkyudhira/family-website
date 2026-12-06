'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

function reducedMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

export function PageMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window)) return;

    // Animate individual details, with local stagger order for each component.
    // Already-visible content stays readable during hydration.
    const candidates = Array.from(document.querySelectorAll<HTMLElement>([
      '.why-copy h2', '.why-copy p', '.why-art',
      '.features > .section-title', '.feature-art', '.feature-copy h3', '.feature-copy p',
      '.spotlight-copy h2', '.spotlight-copy p', '.media-tags > span', '.wallet-tags > span', '.spotlight-copy > .button', '.spotlight-art',
      '.banner-copy h2', '.banner-copy p', '.banner-copy > .button', '.pocket-art', '.final-art',
      '.articles > .section-title', '.article-card > img', '.article-copy h3', '.article-copy time', '.article-copy p', '.article-copy > .button', '.carousel-controls',
      '.testimonials > .section-title',
      '.footer-brand > a', '.socials > a', '.footer-column h4', '.footer-column > a',
    ].join(', ')));
    // Batch geometry reads before applying classes; avoid nested reveal targets.
    const measured = candidates.map(element => ({ element, rect: element.getBoundingClientRect() }));
    const groups = new Map<Element, typeof measured>();
    measured.forEach(item => {
      const owner = item.element.closest('.media-tags, .wallet-tags, .feature, .article-card, .spotlight, .why, .pocket, .final-cta, .footer-column, .footer-brand, .hero, .articles, .features, .testimonials') || item.element;
      const items = groups.get(owner) || []; items.push(item); groups.set(owner, items);
    });
    const orders = new Map<HTMLElement, number>();
    groups.forEach(items => {
      items.sort((a, b) => Math.abs(a.rect.top - b.rect.top) < 24 ? a.rect.left - b.rect.left : a.rect.top - b.rect.top);
      items.forEach((item, index) => orders.set(item.element, Math.min(index, 5)));
    });
    const blocks = preference.matches ? [] : measured.filter(({ rect }) => rect.top >= window.innerHeight + 24 && rect.width > 0).map(({ element }) => element);
    blocks.forEach(block => {
      block.style.setProperty('--reveal-order', String(orders.get(block) || 0));
      block.setAttribute('data-reveal-detail', '');
      block.classList.add('reveal-pending');
    });
    const finish = (block: HTMLElement) => block.classList.remove('reveal-pending', 'reveal-enter');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const block = entry.target as HTMLElement;
        block.classList.remove('reveal-pending');
        block.classList.add('reveal-enter');
        observer.unobserve(block);
      });
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });
    blocks.forEach(block => observer.observe(block));
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName === 'detail-reveal') finish(event.target as HTMLElement);
    };
    const onFocus = (event: FocusEvent) => {
      const block = (event.target as HTMLElement).closest<HTMLElement>('[data-reveal-detail]');
      if (block) { finish(block); observer.unobserve(block); }
    };

    const marquee = document.querySelector<HTMLElement>('.review-marquee');
    let marqueeVisible = false;
    const syncMarquee = () => marquee?.setAttribute('data-motion-active', String(marqueeVisible && !document.hidden && !preference.matches));
    const marqueeObserver = new IntersectionObserver(entries => {
      marqueeVisible = entries.some(entry => entry.isIntersecting);
      syncMarquee();
    });
    if (marquee) marqueeObserver.observe(marquee);
    const onPreference = () => {
      if (preference.matches) { blocks.forEach(finish); observer.disconnect(); }
      syncMarquee();
    };
    document.addEventListener('focusin', onFocus);
    document.addEventListener('animationend', onAnimationEnd);
    document.addEventListener('visibilitychange', syncMarquee);
    preference.addEventListener('change', onPreference);
    return () => {
      observer.disconnect();
      marqueeObserver.disconnect();
      marquee?.removeAttribute('data-motion-active');
      blocks.forEach(block => { finish(block); block.removeAttribute('data-reveal-detail'); block.style.removeProperty('--reveal-order'); });
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('animationend', onAnimationEnd);
      document.removeEventListener('visibilitychange', syncMarquee);
      preference.removeEventListener('change', onPreference);
    };
  }, []);
  return null;
}

export function NavDropdown({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = `nav-${label.toLowerCase()}`;
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const keyboard = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', keyboard);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', keyboard); };
  }, [open]);
  return <div className="nav-dropdown" ref={root} data-open={open} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <button className="nav-trigger" ref={trigger} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{label}<span className="chevron" /></button>
    <div id={id} className="dropdown-panel" inert={!open} onClick={() => setOpen(false)}>{children}</div>
  </div>;
}

export function Carousel({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ previous: false, next: false });
  function cancel() {
    const el = track.current;
    if (el) el.scrollTo({ left: el.scrollLeft, behavior: 'instant' });
  }
  useEffect(() => {
    const el = track.current!;
    const update = () => {
      const maximum = Math.max(0, el.scrollWidth - el.clientWidth);
      const previous = el.scrollLeft > 2;
      const next = el.scrollLeft < maximum - 2;
      setPosition(current => current.previous === previous && current.next === next ? current : { previous, next });
    };
    update();
    const observer = new ResizeObserver(update); observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => { observer.disconnect(); el.removeEventListener('scroll', update); cancel(); };
  }, []);
  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.offsetWidth + (parseFloat(getComputedStyle(el).gap) || 0);
    // Let the browser coordinate smooth scrolling, scroll snap, and user input.
    el.scrollBy({ left: step * direction, behavior: reducedMotion() ? 'instant' : 'smooth' });
  }
  return <div className="carousel" role="region" aria-label={label} aria-roledescription="carousel">
    <div id={id} className="card-track" ref={track} tabIndex={0} aria-label={`${label}. Use left and right arrow keys to browse.`} onPointerDown={cancel} onWheel={cancel} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); }
    }}>{children}</div>
    <div className="track-footer container"><span /><div className="carousel-controls"><button className="carousel-control" aria-label={`Previous ${label.toLowerCase()}`} aria-controls={id} disabled={!position.previous} onClick={() => move(-1)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg></button><button className="carousel-control" aria-label={`Next ${label.toLowerCase()}`} aria-controls={id} disabled={!position.next} onClick={() => move(1)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button></div></div>
  </div>;
}

// Each sequence alternates background colors, including the loop boundary.
const whyColumns = [[11, 13, 1, 6, 8], [7, 3, 4, 9], [12, 2, 10, 14, 5]];
const whyCardHeights: Record<number, number> = { 3: 170, 6: 150, 10: 150, 11: 150, 12: 150 };

export function WhyMarquee() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    let visible = false;
    const sync = () => el.setAttribute('data-motion-active', String(visible && desktop.matches && !document.hidden && !preference.matches));
    const observer = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); });
    observer.observe(el);
    // Match pixel speed across columns with different card heights.
    const resize = new ResizeObserver(entries => entries.forEach(entry => {
      const group = entry.target as HTMLElement;
      group.parentElement?.style.setProperty('--column-duration', `${Math.max(1, group.getBoundingClientRect().height / 22)}s`);
    }));
    el.querySelectorAll('.why-card-group:first-child').forEach(group => resize.observe(group));
    document.addEventListener('visibilitychange', sync);
    preference.addEventListener('change', sync);
    desktop.addEventListener('change', sync);
    return () => {
      observer.disconnect(); resize.disconnect();
      document.removeEventListener('visibilitychange', sync);
      preference.removeEventListener('change', sync);
      desktop.removeEventListener('change', sync);
    };
  }, []);
  return <div className="why-marquee" ref={root}>
    <div className="why-columns" aria-hidden="true">
      {whyColumns.map((cards, column) => <div className={`why-column why-column-${column}`} key={column}>
        <div className="why-card-track">
          {[0, 1].map(copy => <div className="why-card-group" key={copy}>
            {cards.map(card => <img key={card} src={`/images/Components on 2nd Section/${card}.svg`} width={252} height={whyCardHeights[card] || 300} alt="" decoding="async" />)}
          </div>)}
        </div>
      </div>)}
    </div>
  </div>;
}

export function FeatureArt({ name }: { name: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const running = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [markup, setMarkup] = useState<string | null>(null);
  const sync = () => {
    artwork.current?.querySelector('svg')?.setAttribute('data-running', String(running.current));
  };
  useEffect(() => {
    const el = frame.current!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => { running.current = visible && !document.hidden && !preference.matches; sync(); };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) setLoaded(true);
      update();
    });
    observer.observe(el);
    document.addEventListener('visibilitychange', update);
    preference.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect(); running.current = false; sync();
      document.removeEventListener('visibilitychange', update);
      preference.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (!loaded) return;
    const controller = new AbortController();
    // Only our generated, local SVG assets enter this container.
    fetch(`/images/animated-features/${encodeURIComponent(name)}.svg`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Artwork unavailable'); return response.text(); })
      .then(setMarkup)
      .catch(() => { /* Retain the static artwork if loading fails. */ });
    return () => controller.abort();
  }, [loaded, name]);
  useEffect(() => { sync(); }, [markup]);
  return <div className="feature-art feature-art-animated" ref={frame}>
    {markup ? <div ref={artwork} className="feature-svg" role="img" aria-label={`${name} illustration`} dangerouslySetInnerHTML={{ __html: markup }} /> : <img className="feature-art-fallback" src={`/images/${name}.png`} alt={`${name} illustration`} loading="lazy" decoding="async" />}
  </div>;
}

export function ParallaxArtwork({ name }: { name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [markup, setMarkup] = useState<string | null>(null);
  useEffect(() => {
    if (!loaded) return;
    const controller = new AbortController();
    fetch(`/images/parallax-spotlights/${encodeURIComponent(name)}.svg`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Artwork unavailable'); return response.text(); })
      .then(setMarkup).catch(() => { /* Keep the static fallback. */ });
    return () => controller.abort();
  }, [loaded, name]);
  useEffect(() => {
    const el = root.current!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame: number | null = null;
    const paint = () => {
      frame = null;
      if (document.hidden) return;
      const rect = el.getBoundingClientRect();
      const progress = preference.matches ? 0 : Math.max(-1, Math.min(1, (window.innerHeight / 2 - rect.top - rect.height / 2) / ((window.innerHeight + rect.height) / 2)));
      const strength = window.innerWidth < 768 ? 1.2 : 2.4;
      el.querySelectorAll<SVGGElement>('.spotlight-diamond').forEach(layer => {
        const x = progress * Number(layer.dataset.driftX) * strength;
        const y = progress * Number(layer.dataset.driftY) * strength;
        // Native SVG transforms render consistently across browser engines.
        layer.style.removeProperty('transform');
        layer.setAttribute('transform', `translate(${x.toFixed(3)} ${y.toFixed(3)})`);
      });
    };
    // No continuous render loop: at most one update per scroll/resize frame.
    const schedule = () => { if (visible && frame === null && !document.hidden) frame = requestAnimationFrame(paint); };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) { setLoaded(true); schedule(); }
    }, { rootMargin: '160px 0px' });
    observer.observe(el);
    document.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('visibilitychange', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      observer.disconnect(); if (frame !== null) cancelAnimationFrame(frame);
      document.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, [markup]);
  return <div ref={root} className="spotlight-art parallax-art" role="img" aria-label={`${name} illustration`}>
    {markup ? <div className="parallax-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} /> : <img src={`/images/${name}.png`} alt="" loading="lazy" decoding="async" />}
  </div>;
}

type HeroLayer = { name: string; kind: string; left: number; top: number; width: number; height: number; origin: string; angle: number; delay: number };

export function HeroArtwork() {
  const root = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState<HeroLayer[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/images/hero-layers/manifest.json', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Artwork unavailable'); return response.json() as Promise<HeroLayer[]>; })
      .then(async manifest => {
        // Keep the complete static hero visible until every small vector layer is ready.
        const urls = ['base', ...manifest.map(layer => layer.name)];
        await Promise.all(urls.map(name => new Promise<void>((resolve, reject) => {
          const image = new Image(); image.decoding = 'async';
          image.onload = () => resolve(); image.onerror = reject;
          image.src = `/images/hero-layers/${name}.svg`;
        })));
        if (!controller.signal.aborted) setLayers(manifest);
      }).catch(() => { /* Retain the static hero if loading fails. */ });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const el = root.current!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => el.setAttribute('data-motion-active', String(visible && !document.hidden && !preference.matches));
    const observer = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); sync(); });
    observer.observe(el);
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return <div data-intro="illustration" className="hero-art hero-art-animated" ref={root}>
    <div className="hero-illustration" role="img" aria-label="Family wallet app with three phones and playful characters">
      {layers ? <div className="hero-layer-scene" aria-hidden="true">
        <img className="hero-static-base" src="/images/hero-layers/base.svg" alt="" />
        {layers.map(layer => <img key={layer.name} className={`hero-sprite hero-motion hero-${layer.kind}`} src={`/images/hero-layers/${layer.name}.svg`} alt="" draggable={false} style={{ left: `${layer.left}%`, top: `${layer.top}%`, width: `${layer.width}%`, height: `${layer.height}%`, transformOrigin: layer.origin, animationDelay: `${layer.delay}s`, '--hero-wave-angle': `${layer.angle}deg`, '--hero-arrow-x': `${layer.angle * 12}px`, '--hero-arrow-y': `${layer.angle * 10}px` } as CSSProperties} />)}
      </div> : <img src="/images/illustration hero.png" alt="" fetchPriority="high" />}
    </div>
  </div>;
}
