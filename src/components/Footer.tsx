import { ArrowUp } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { Link, useNavigate } from 'react-router-dom';

const footerLinks = [
  { title: 'Quick Links', links: [
    { label: 'About', href: '#about' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Floor Plans', href: '#floor-plans' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ]},
  { title: 'Configurations', links: [
    { label: '3 BHK — ₹1.77 Cr*', href: '#floor-plans' },
    { label: '3.5 BHK — ₹2.10 Cr*', href: '#floor-plans' },
  ]},
  { title: 'Proximity', links: [
    { label: 'Chandni Chowk — 3 min', href: '#location' },
    { label: 'Kothrud — 8 min', href: '#location' },
    { label: 'Hinjewadi IT — 22 min', href: '#location' },
  ]},
];

export default function Footer() {
  const navigate = useNavigate();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/' + href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      const lenis = (window as Window & { lenis?: { scrollTo: (el: Element, opts?: { offset?: number }) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-light)', position: 'relative' }}>
      <div className="container" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: '2rem' }}>
        
        {/* Top section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <BrandLogo style={{ height: '58px', width: 'auto', display: 'block' }} />
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'var(--text-white-muted)', maxWidth: 280 }}>
              Pune's premier 30-acre sports-first township. Luxury 3 & 3.5 BHK residences in Bavdhan.
            </p>
          </div>

          {/* West Pune Luxury Corridors */}
          <div>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>West Pune Corridors</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/pune-real-estate-market" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Pune Real Estate</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/west-pune-real-estate-market" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>West Pune Market</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-real-estate-baner-pashan-link-road" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Baner Pashan Link Road</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-apartments-chandni-chowk" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Chandni Chowk Link</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/schools-hospitals-near-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Infrastructure & Schools</Link></li>
            </ul>
          </div>

          {/* Comparative Hub */}
          <div>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>Comparative Hub</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-flats-kharadi-vs-bavdhan-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Kharadi vs Bavdhan</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-homes-koregaon-park-vs-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Koregaon Park vs Bavdhan</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-apartments-baner-vs-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Baner vs Bavdhan</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-flats-kothrud-vs-bavdhan-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Kothrud vs Bavdhan</Link></li>
            </ul>
          </div>

          {/* Configurations */}
          <div>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>Configurations</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/2bhk-flats-bavdhan-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>2 BHK Residences</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/3bhk-flats-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>3 BHK Residences</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/3.5-bhk-flats-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>3.5 BHK Residences</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-3bhk-flats-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Luxury 3 BHK Pune</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/investment-flats-bavdhan-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Investment Properties</Link></li>
            </ul>
          </div>

          {/* Elite Sports & Legal */}
          <div>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>Experience & Legal</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Goel Ganga Legend Bavdhan</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-price-list" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>2026 Price List &amp; Cost Sheet</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-county-floor-plans" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Floor Plans (2–5 BHK)</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-county-amenities" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Township Amenities</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-county-location-connectivity" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Location &amp; Connectivity</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/goel-ganga-legend-reviews-possession" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Reviews &amp; Possession</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/sports-township-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Sports Township</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/sports-township-pune-stadium-life" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Sports Stadium Life</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/michael-phelps-swimming-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Phelps Swimming</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/tagda-raho-dhoni-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Tagda Raho Center</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/luxury-projects-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Luxury Projects</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/best-investment-property-pune" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>Best Investment Property</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><Link to="/rera-legal-compliance-bavdhan" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)' }}>MahaRERA Status</Link></li>
              <li style={{ marginBottom: '0.75rem' }}><a href="/sitemap.xml" className="footer-link" style={{ fontSize: '0.88rem', color: 'var(--accent)' }}>Digital Sitemap</a></li>
            </ul>
          </div>

          {/* Goel Ganga Portfolio */}
          <div>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>Goel Ganga Estates</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-white)' }}>Ganga Platino (Kharadi)</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-white-muted)', lineHeight: '1.4', marginTop: '0.15rem' }}>Award-winning premium residences featuring luxury waterfront parks.</p>
              </li>
              <li style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-white)' }}>Ganga Dham Towers (Market Yard)</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-white-muted)', lineHeight: '1.4', marginTop: '0.15rem' }}>Ultra-luxury sky-mansions with 360-degree scenic Pune views.</p>
              </li>
              <li style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-white)' }}>Ganga Asmi (Wakad)</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-white-muted)', lineHeight: '1.4', marginTop: '0.15rem' }}>Premium high-rise tower homes situated in the Wakad IT corridor.</p>
              </li>
              <li style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-white)' }}>Ganga Trueno (Viman Nagar)</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-white-muted)', lineHeight: '1.4', marginTop: '0.15rem' }}>Landmark Grade-A retail and corporate commercial structure.</p>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h2 style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.25rem' }}>{col.title}</h2>
              <div style={{ display: 'grid', gap: '0.25rem' }}>
                {col.links.map((link) => (
                  <a key={link.label} href={link.href} onClick={(e) => handleClick(e, link.href)}
                    className="footer-link"
                    style={{ fontSize: '0.88rem', color: 'var(--text-white-muted)', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-white)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-white-muted)')}
                  >{link.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: '1.5rem' }} />

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <div style={{ background: '#fff', padding: '6px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
              <img src="/rera-qr-official.jpg" alt="MahaRERA QR Code P52100054578" width={600} height={170} loading="lazy" decoding="async" style={{ width: 112, height: 'auto', objectFit: 'contain' }} />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-white-subtle)', lineHeight: 1.6 }}>
              <div>© {new Date().getFullYear()} Goel Ganga Developments. All rights reserved.</div>
              <div>MahaRERA Registered: <a href="https://maharera.maharashtra.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>P52100054578</a> (Scan QR to verify)</div>
            </div>
          </div>
          <button onClick={scrollTop} aria-label="Scroll to top" style={{
            width: 44, height: 44, minWidth: 44, minHeight: 44, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-white-muted)', transition: 'all 0.3s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--bg-primary)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-white-muted)'; }}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
