import { useEffect } from 'react';
import Lenis from 'lenis';

interface WindowWithLenis extends Window {
  lenis?: Lenis;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    (window as WindowWithLenis).lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Allow smooth scroll from anchor links
    const handleAnchor = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          const el = document.querySelector(href);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el as HTMLElement, { offset: -80 });
          }
        }
      }
    };
    document.addEventListener('click', handleAnchor);

    return () => {
      lenis.destroy();
      (window as WindowWithLenis).lenis = undefined;
      document.removeEventListener('click', handleAnchor);
    };
  }, []);

  return <>{children}</>;
}
