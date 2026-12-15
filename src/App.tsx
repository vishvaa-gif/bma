import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SupportPage } from './pages/SupportPage';
import { ContactPage } from './pages/ContactPage';
import { PageRoute, SITE_CONFIG } from './data/siteConfig';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: `${SITE_CONFIG.brandName} — Signage, Printing & Visual Branding`,
  about: `About Us | ${SITE_CONFIG.brandName}`,
  services: `Services | ${SITE_CONFIG.brandName}`,
  projects: `Our Projects | ${SITE_CONFIG.brandName}`,
  support: `Customer Support | ${SITE_CONFIG.brandName}`,
  contact: `Contact Us | ${SITE_CONFIG.brandName}`,
};

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'home' ||
    hash === 'about' ||
    hash === 'services' ||
    hash === 'projects' ||
    hash === 'support' ||
    hash === 'contact'
  ) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [focusServiceId, setFocusServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, serviceId?: string) => {
    setFocusServiceId(serviceId);
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', page === 'home' ? '#' : `#${page}`);
    }
    if (!serviceId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#fef9ef] text-[#202328]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#18164e] focus:text-[#fef9ef]"
        >
          Skip to main content
        </a>

        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
              {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {currentPage === 'services' && (
                <ServicesPage
                  onNavigate={handleNavigate}
                  focusServiceId={focusServiceId}
                />
              )}
              {currentPage === 'projects' && <ProjectsPage />}
              {currentPage === 'support' && <SupportPage onNavigate={handleNavigate} />}
              {currentPage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
