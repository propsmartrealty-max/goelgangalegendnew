import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import ErrorBoundary from './components/ErrorBoundary';
import SEO from './components/SEO';

const Overview = lazy(() => import('./components/Overview'));
const About = lazy(() => import('./components/About'));
const Amenities = lazy(() => import('./components/Amenities'));
const LivingBlueprintLongevity = lazy(() => import('./components/LivingBlueprintLongevity'));
const SportsAcademies = lazy(() => import('./components/SportsAcademies'));
const Gallery = lazy(() => import('./components/Gallery'));
const MasterLayout = lazy(() => import('./components/MasterLayout'));
const FloorPlans = lazy(() => import('./components/FloorPlans'));
const ROIHub = lazy(() => import('./components/ROIHub'));
const Location = lazy(() => import('./components/Location'));
const InfrastructureTracker = lazy(() => import('./components/InfrastructureTracker'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Developer = lazy(() => import('./components/Developer'));
const ProjectMonograph = lazy(() => import('./components/ProjectMonograph'));
const BlogSection = lazy(() => import('./components/BlogSection'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const StickyCTA = lazy(() => import('./components/StickyCTA'));
const EnquiryModal = lazy(() => import('./components/EnquiryModal'));
const ConstructionTracker = lazy(() => import('./components/ConstructionTracker'));
const Specifications = lazy(() => import('./components/Specifications'));
const ProjectCinema = lazy(() => import('./components/ProjectCinema'));
const ComparisonMatrix = lazy(() => import('./components/ComparisonMatrix'));
const EMICalculator = lazy(() => import('./components/EMICalculator'));
const OnRoadPriceCalculator = lazy(() => import('./components/OnRoadPriceCalculator'));
const ArchitecturalSpecs = lazy(() => import('./components/ArchitecturalSpecs'));
const SiteVisitBooking = lazy(() => import('./components/SiteVisitBooking'));
const DownloadCenter = lazy(() => import('./components/DownloadCenter'));
const SiloPage = lazy(() => import('./pages/SiloPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AIChatConcierge = lazy(() => import('./components/AIChatConcierge'));
const SocialProofToast = lazy(() => import('./components/ConversionEngine').then(m => ({ default: m.SocialProofToast })));
const ExitIntent = lazy(() => import('./components/ConversionEngine').then(m => ({ default: m.ExitIntent })));
const TimedCTA = lazy(() => import('./components/ConversionEngine').then(m => ({ default: m.TimedCTA })));

type WindowWithLenis = Window & {
  lenis?: {
    scrollTo: (target: Element | number, opts?: { offset?: number; immediate?: boolean }) => void;
  };
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        const timer = setTimeout(() => {
          const lenis = (window as WindowWithLenis).lenis;
          if (lenis) {
            lenis.scrollTo(el, { offset: -80, immediate: false });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
        return () => clearTimeout(timer);
      }
    } else {
      const lenis = (window as WindowWithLenis).lenis;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [pathname, hash]);
  return null;
}

const homepageFAQs = [
  {
    question: "What is the concept of Goel Ganga Legend County Bavdhan?",
    answer: "Goel Ganga Legend County Bavdhan is a premium 30-acre integrated sports township in Bavdhan, Pune, featuring 12.5 acres of dedicated sports infrastructure and 9+ professional sports academies."
  },
  {
    question: "What apartment configurations are available at Goel Ganga Legend County Bavdhan?",
    answer: "We offer luxury 2 BHK, 3 BHK, and spacious 3.5 BHK configurations starting from ₹1.77 Cr*."
  },
  {
    question: "Which sports academies are active in Goel Ganga Legend County Bavdhan?",
    answer: "Active academies include the Michael Phelps Swimming Academy, South United Football Academy, and MS Dhoni's Tagda Raho functional fitness center."
  },
  {
    question: "Is Goel Ganga Legend County Bavdhan RERA compliant?",
    answer: "Yes, the project is fully RERA registered and compliant. The MahaRERA registration number is P52100054578."
  },
  {
    question: "What is the commute time from Goel Ganga Legend County Bavdhan to Hinjewadi IT Park?",
    answer: "Located just 3 minutes from Chandni Chowk, Goel Ganga Legend County Bavdhan offers quick 15-20 minute connectivity to Hinjewadi IT Park, Kothrud, and Baner."
  }
];

const Home = () => (
  <>
    <SEO 
      title="Goel Ganga Legend County Bavdhan | 3 & 3.5 BHK ₹1.77 Cr*"
      description="4.9★ Rated 30-acre sports township in Bavdhan, Pune. Luxury 3 & 3.5 BHK from ₹1.77 Cr* with Michael Phelps Swimming & Dhoni's Tagda Raho. MahaRERA P52100054578."
      keywords="Goel Ganga Legend County Bavdhan, Goel Ganga Legend County, Luxury Flats Bavdhan, 3 BHK Pune, Sports Township Pune, Stadium Life Bavdhan"
      canonical="/"
      faq={homepageFAQs}
    />
    <Hero />
    <Trust />
    <Suspense fallback={null}>
      <Overview />
      <About />
      <Amenities />
      <LivingBlueprintLongevity />
      <SportsAcademies />
      <Gallery />
      <ProjectCinema />
      <MasterLayout />
      <FloorPlans />
      <ArchitecturalSpecs />
      <Specifications />
      <ComparisonMatrix />
      <ROIHub />
      <EMICalculator />
      <OnRoadPriceCalculator />
      <Location />
      <InfrastructureTracker />
      <ConstructionTracker />
      <Testimonials />
      <SiteVisitBooking />
      <ProjectMonograph />
      <DownloadCenter />
      <BlogSection />
      <Developer />
      <Contact />
    </Suspense>
  </>
);

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <Router>
          <ScrollToTop />
          <SmoothScroll>
            <ScrollProgress />
            <div className="grain" />
            <Navbar />
            <main>
              <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/insights/:slug" element={<ArticlePage />} />
                  <Route path="/:slug" element={<SiloPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />

              {/* Conversion Layer */}
              <StickyCTA />
              <EnquiryModal />
              <SocialProofToast />
              <ExitIntent />
              <TimedCTA />
              <AIChatConcierge />
            </Suspense>
          </SmoothScroll>
        </Router>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
