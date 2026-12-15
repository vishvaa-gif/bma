import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`w-11 h-11 rounded-full bg-[#fef9ef] text-[#18164e] border border-[#e7e2d9] shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-[#18164e] hover:text-[#fef9ef] hover:border-[#18164e] ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BALA ARTS on WhatsApp"
        className="group inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#18164e] text-[#fef9ef] shadow-lg transition-all duration-200 hover:bg-[#232069] hover:scale-[1.03] active:scale-[0.98]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-[13px] font-medium whitespace-nowrap hidden sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
