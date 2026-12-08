import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Longevity', href: '#longevity-district' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Master Layout', href: '#master-layout' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as Window & { lenis?: { stop: () => void; start: () => void; scrollTo: (el: Element, opts?: { offset?: number }) => void } }).lenis;
    if (mobileOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/' + href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      const lenis = (window as Window & { lenis?: { stop: () => void; start: () => void; scrollTo: (el: Element, opts?: { offset?: number }) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: scrolled ? '12px' : '20px',
          left: 0,
          right: 0,
          margin: '0 auto',
          zIndex: 1000,
          width: 'calc(100% - clamp(1.5rem, 6vw, 4.5rem))',
          maxWidth: 'var(--container-max)',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: scrolled ? '0.45rem 1.5rem' : '0.55rem 1.75rem',
            background: scrolled
              ? 'rgba(255, 253, 249, 0.95)'
              : 'rgba(251, 248, 243, 0.88)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: 'var(--radius-pill)',
            border: `1px solid ${scrolled ? 'rgba(180, 83, 9, 0.35)' : 'rgba(15, 23, 42, 0.12)'}`,
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: scrolled ? '0 12px 36px rgba(72, 52, 24, 0.14)' : '0 6px 20px rgba(72, 52, 24, 0.08)',
          }}
        >
          {/* Left - Brand (Equalized Flex) */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
            <a
              href="#"
              aria-label="Goel Ganga Legend County — Home"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div style={{
                padding: '6px 16px',
                background: '#ffffff',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(180, 83, 9, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(72, 52, 24, 0.1)',
                transition: 'all 0.3s ease',
              }}>
                <BrandLogo style={{ height: scrolled ? '54px' : '62px', width: 'auto', display: 'block', transition: 'height 0.3s ease' }} />
              </div>
            </a>
          </div>

          {/* Middle - Links (Visual Center) */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  fontFamily: '"Outfit", sans-serif',
                  opacity: 0.85,
                  transition: 'all 0.3s',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  color: 'var(--text-white)',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.opacity = '1';
                  (e.target as HTMLElement).style.color = 'var(--accent-gold)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.opacity = '0.85';
                  (e.target as HTMLElement).style.color = 'var(--text-white)';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right - Action (Equalized Flex) */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('openEnquiryModal'))}
              className="btn-primary hide-mobile" 
              style={{ padding: '0.65rem 1.75rem', fontSize: '0.70rem', letterSpacing: '0.12em', border: 'none', cursor: 'pointer' }}
            >
              BOOK VISIT
            </button>
            <button
              className="hide-desktop"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: 'var(--text-white)', padding: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'rgba(251, 248, 243, 0.98)',
              backdropFilter: 'blur(30px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2rem',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-white)',
                  transition: 'color 0.3s',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  fontFamily: '"Outfit", sans-serif',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ width: '80%' }}
            >
              <button
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new CustomEvent('openEnquiryModal'));
                }}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', border: 'none', cursor: 'pointer', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Phone size={18} />
                ENQUIRE NOW
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5 }}
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--text-white-muted)',
                textAlign: 'center',
                marginTop: '1rem'
              }}
            >
              MahaRERA No: <a href="https://maharera.maharashtra.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>P52100054578</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
