import { useEffect } from 'react';
import type Lenis from 'lenis';

interface WindowWithLenis extends Window {
  lenis?: Lenis;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    let destroyed = false;
    let rafId = 0;
    let lenisInstance: Lenis | undefined;

    const handleAnchor = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor && lenisInstance) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          const el = document.querySelector(href);
          if (el) {
            e.preventDefault();
            lenisInstance.scrollTo(el as HTMLElement, { offset: -80 });
          }
        }
      }
    };

    const initLenis = async () => {
      const { default: LenisCtor } = await import('lenis');
      if (destroyed) return;
      lenisInstance = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
      });
      (window as WindowWithLenis).lenis = lenisInstance;

      const raf = (time: number) => {
        if (destroyed || !lenisInstance) return;
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
      document.addEventListener('click', handleAnchor);
    };

    const timer = window.setTimeout(initLenis, 250);

    return () => {
      destroyed = true;
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
      (window as WindowWithLenis).lenis = undefined;
      document.removeEventListener('click', handleAnchor);
    };
  }, []);

  return <>{children}</>;
}
