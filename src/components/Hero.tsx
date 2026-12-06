import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, MapPin, Building, Trophy, ShieldCheck, Star } from 'lucide-react';

const stats = [
  { icon: <MapPin size={18} />, value: '30', unit: 'Acres', label: 'Sprawling Estate' },
  { icon: <Building size={18} />, value: '12.5', unit: 'Acres', label: 'Sports Arena' },
  { icon: <Trophy size={18} />, value: '9+', unit: '', label: 'Pro Academies' },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 200]);
  const textY = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'clamp(7.5rem, 12vh, 9.5rem)',
        paddingBottom: 'clamp(11rem, 20vh, 14rem)',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: imgY }}
        className="hero-bg"
      >
        <img
          src="/hero-aerial.webp"
          alt="Goel Ganga Legend County Grand Entrance — Luxury Sports Township in Bavdhan Pune"
          fetchPriority="high"
          loading="eager"
          width={1024}
          height={1024}
          decoding="sync"
          style={{
            width: '100%',
            height: '120%',
            objectFit: 'cover',
            objectPosition: 'center 40%',
            opacity: 0.38,
            filter: 'saturate(1.12) contrast(1.04)',
          }}
        />
        {/* Warm Beige High-Contrast Gradient Overlays */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(245,239,230,0.82) 0%, rgba(245,239,230,0.48) 45%, rgba(245,239,230,0.96) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(245,239,230,0.92) 0%, rgba(245,239,230,0.55) 55%, rgba(245,239,230,0.35) 100%)',
        }} />
      </motion.div>

      {/* Decorative Orb */}
      <div className="orb orb-gold" style={{
        width: 600, height: 600,
        top: '10%', right: '-10%',
        position: 'absolute',
      }} />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="container"
      >
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 840 }}>
          {/* Prominent Trust, MahaRERA & Google 5-Star Rating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}
          >
            <span className="badge-titanium">
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 10px #10B981',
                animation: 'pulse-glow 2s infinite',
              }} />
              30-Acre Sports Township • Bavdhan
            </span>

            {/* Prominent Official MahaRERA Government Trust Badge */}
            <a
              href="https://maharera.maharashtra.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.55rem 1.25rem',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(13, 21, 39, 0.95) 100%)',
                border: '1px solid rgba(52, 211, 153, 0.55)',
                borderRadius: 'var(--radius-pill)',
                color: '#FFFFFF',
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(16, 185, 129, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
              }}
            >
              <ShieldCheck size={16} style={{ color: '#34D399' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                MahaRERA: <span style={{ color: '#FCD34D', textDecoration: 'underline', textUnderlineOffset: '3px' }}>P52100054578</span>
              </span>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#34D399',
                boxShadow: '0 0 8px #34D399',
                animation: 'pulse-glow 2s infinite',
              }} />
            </a>

            {/* Google 5-Star Rich Snippet Trust Badge */}
            <a
              href="#testimonials"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.15rem',
                background: 'rgba(13, 21, 39, 0.85)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                borderRadius: 'var(--radius-pill)',
                color: '#F8FAFC',
                textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FCD34D' }}>
                4.9★
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-white-muted)', fontWeight: 600 }}>
                (184 Reviews)
              </span>
            </a>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display heading-xl"
            style={{ marginBottom: '1.5rem', color: 'var(--text-white)', lineHeight: 0.95 }}
          >
            Goel Ganga <br />
            <span className="gradient-text-gold" style={{
              fontStyle: 'italic',
              fontWeight: 500,
              display: 'inline-block',
              paddingBottom: '0.2rem'
            }}>
              Legend County
            </span>
            <span style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0, 0, 0, 0)',
              whiteSpace: 'nowrap',
              border: 0
            }}>
              - Premium 2, 3 & 3.5 BHK Flats & Apartments for Sale in Bavdhan Pune Sports Township near Chandni Chowk
            </span>
          </motion.h1>

          {/* Subtitle with Price Callout */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <p
              className="body-lg"
              style={{
                color: 'var(--text-white-muted)',
                maxWidth: 620,
                lineHeight: 1.65,
                fontSize: '1.15rem',
              }}
            >
              Experience West Pune's premier 30-acre sports-first sanctuary near Chandni Chowk.
              Ultra-luxury 3 & 3.5 BHK hill-view residences with 9+ international academies.
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginTop: '1rem',
              padding: '0.5rem 1.15rem',
              background: '#FFFFFF',
              border: '1px solid rgba(180, 83, 9, 0.35)',
              borderRadius: '10px',
              boxShadow: '0 6px 20px rgba(72, 52, 24, 0.08)',
            }}>
              <span style={{ color: '#92400E', fontSize: '0.85rem', fontWeight: 800 }}>
                3 & 3.5 BHK Luxury Residences
              </span>
              <span style={{ color: 'rgba(15,23,42,0.3)' }}>•</span>
              <span style={{ color: '#0F172A', fontSize: '0.85rem', fontWeight: 800 }}>
                Starting ₹1.77 Cr*
              </span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}
          >
            <motion.button 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.dispatchEvent(new CustomEvent('openEnquiryModal'))}
              className="btn-primary"
              style={{ border: 'none', cursor: 'pointer' }}
            >
              Book VIP Site Visit
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#floor-plans"
              className="btn-outline"
            >
              Explore Floor Plans
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          width: 'min(92%, 760px)',
        }}
      >
        <div
          className="glass-card-bold"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 0,
            overflow: 'hidden',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              transition={{ duration: 0.25 }}
              style={{
                flex: 1,
                padding: '1.25rem 1.5rem',
                textAlign: 'center',
                borderRight: i < stats.length - 1 ? '1px solid var(--border-light)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  color: 'var(--accent-gold)',
                  marginBottom: '0.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38, height: 38,
                  borderRadius: '50%',
                  background: 'rgba(251, 191, 36, 0.18)',
                  boxShadow: '0 0 18px rgba(251, 191, 36, 0.25)',
                }}
              >
                {stat.icon}
              </motion.div>
              <div style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: 'var(--text-white)',
                lineHeight: 1.1,
              }}>
                {stat.value}
                <span style={{ fontSize: '0.7em', fontWeight: 700, color: 'var(--accent-gold-light)', marginLeft: '0.2em' }}>
                  {stat.unit}
                </span>
              </div>
              <div style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--text-white-muted)',
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0.3,
          zIndex: 10,
        }}
        className="hide-mobile"
      >
        <ArrowDown size={18} />
      </motion.div>

      <style>{`
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
      `}</style>
    </section>
  );
}
