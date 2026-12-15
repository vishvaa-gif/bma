import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PageRoute, SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleSelect = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-3.5 sm:top-5 left-0 right-0 z-50 px-3.5 sm:px-6 pointer-events-none"
    >
      <div
        className="pointer-events-auto max-w-[1040px] mx-auto rounded-full px-5 sm:px-6 h-14 sm:h-[64px] flex items-center justify-between gap-4 sm:gap-6 backdrop-blur-2xl backdrop-saturate-150 bg-[#202328]/24 border border-[#fef9ef]/32 shadow-[0_14px_38px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.34)] transition-all duration-200"
      >
        {/* Zone 1: Brand logo + delicate vertical divider */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center justify-center shrink-0 cursor-pointer focus-visible:rounded-full logo-on-dark overflow-hidden w-[92px] sm:w-[116px] h-10 sm:h-12"
            aria-label="BALA ARTS — Go to Home"
          >
            <img
              src={SITE_CONFIG.logoDarkBg}
              alt="BALA MAHENDRA ARTS"
              className="h-[150px] sm:h-[188px] w-auto max-w-none shrink-0 pointer-events-none select-none"
            />
          </button>
          <span
            aria-hidden="true"
            className="hidden md:block h-5 w-px bg-[#fef9ef]/25"
          />
        </div>

        {/* Zone 2: Floating glass desktop navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-[#fef9ef]'
                    : 'text-[#fef9ef]/72 hover:text-[#fef9ef]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#fef9ef] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Crisp Warm Ivory pill CTA + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#fef9ef] text-[#18164e] text-[13px] font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 hover:bg-white active:scale-[0.97]"
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#fef9ef] hover:bg-[#fef9ef]/12 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile liquid-glass dropdown */}
      <div
        id="mobile-nav-menu"
        className={`md:hidden pointer-events-auto max-w-[1040px] mx-auto mt-2.5 overflow-hidden rounded-3xl backdrop-blur-xl backdrop-saturate-150 bg-[#18164e]/88 border border-[#fef9ef]/22 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.55)] transition-all duration-200 ease-out ${
          mobileOpen
            ? 'max-h-[420px] opacity-100 translate-y-0'
            : 'max-h-0 opacity-0 -translate-y-2 border-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fef9ef]/14 text-[#fef9ef]'
                    : 'text-[#fef9ef]/80 hover:bg-[#fef9ef]/10 hover:text-[#fef9ef]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#fef9ef]/15">
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="w-full py-3 px-4 rounded-full bg-[#fef9ef] text-[#18164e] text-[15px] font-bold cursor-pointer transition-colors hover:bg-white"
            >
              Contact Us
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
