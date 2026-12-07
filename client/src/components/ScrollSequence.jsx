import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { SEQUENCE, STAGES } from '../config/sequence.js';
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function ScrollSequence() {
  const [cfg] = useState(() => (window.matchMedia('(max-width: 767px)').matches ? SEQUENCE.mobile : SEQUENCE.desktop));
  const root = useRef(null), canvas = useRef(null), bar = useRef(null);
  const frames = useRef([]), shown = useRef(-1), last = useRef(0);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);

  const draw = (i) => {
    const img = frames.current[i], c = canvas.current;
    if (!img || !c || !img.naturalWidth || i === shown.current) return;
    const ctx = c.getContext('2d');
    const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight); // cover
    ctx.drawImage(img, (c.width - img.naturalWidth * s) / 2, (c.height - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
    shown.current = i;
  };

  // Preload every frame before enabling scroll so playback never stutters.
  useEffect(() => {
    let dead = false, done = 0;
    frames.current = Array.from({ length: cfg.count }, (_, i) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = im.onerror = () => { done++; if (dead) return; setLoaded(done / cfg.count); if (done === cfg.count) setReady(true); };
      im.src = cfg.path(i + 1);
      return im;
    });
    return () => { dead = true; };
  }, [cfg]);

  useLayoutEffect(() => {
    if (!ready) return;
    const c = canvas.current;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
      shown.current = -1; draw(last.current);
    };
    size();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: () => `+=${window.innerHeight * cfg.scrollScreens}`,
        pin: true, scrub: 0.6, anticipatePin: 1,
        onUpdate: (self) => {
          const i = Math.round(self.progress * (cfg.count - 1));
          last.current = i; requestAnimationFrame(() => draw(i));
          setStage(Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length)));
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      });
    }, root);
    window.addEventListener('resize', size);
    return () => { window.removeEventListener('resize', size); ctx.revert(); };
  }, [ready, cfg]);

  const s = STAGES[stage];
  return (
    <section ref={root} aria-label="How our brownies are made" className="relative h-[100svh] w-full bg-choc overflow-hidden text-cream">
      <canvas ref={canvas} className="absolute inset-0 w-full h-full" role="img" aria-label={`Brownie being made: ${s.title}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-choc/90 via-choc/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-10 left-5 right-5 md:left-16 md:bottom-16 max-w-md">
        <AnimatePresence mode="wait">
          <motion.div key={stage} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
            <p className="text-caramel text-sm tracking-[0.3em] uppercase">Step {stage + 1} / {STAGES.length}</p>
            <h2 className="h-display text-4xl md:text-6xl mt-2">{s.title}</h2>
            <p className="mt-3 text-vanilla/90">{s.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-1 bg-cocoa"><div ref={bar} className="h-full bg-caramel origin-left" style={{ transform: 'scaleX(0)' }} /></div>
      {!ready && (
        <div className="absolute inset-0 grid place-items-center bg-choc" role="status" aria-live="polite">
          <div className="text-center"><p className="font-display text-2xl">Preheating the oven…</p>
            <div className="mt-4 w-56 h-1 bg-cocoa mx-auto"><div className="h-full bg-caramel" style={{ width: `${loaded * 100}%` }} /></div></div>
        </div>
      )}
    </section>
  );
}
