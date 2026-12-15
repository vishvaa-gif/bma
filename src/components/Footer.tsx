import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, PageRoute, SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/content';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#202328] text-[#fef9ef]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#fef9ef]/12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block cursor-pointer focus-visible:rounded"
              aria-label="BALA ARTS — Back to Home"
            >
              <img
                src={SITE_CONFIG.logoDarkBg}
                alt="BALA MAHENDRA ARTS"
                className="h-14 w-auto object-contain logo-on-dark"
              />
            </button>
            <p className="text-[14px] leading-relaxed text-[#fef9ef]/70 max-w-xs">
              {SITE_CONFIG.tagline} Signage, fabrication, printing, and visual branding crafted in Sakinaka, Mumbai since {SITE_CONFIG.establishedYear}.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#fef9ef] hover:text-[#fef9ef]/80 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={SITE_CONFIG.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] text-[#fef9ef]/75 hover:text-[#fef9ef] transition-colors"
              >
                <span>Brochure (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#fef9ef] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#fef9ef]/70">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#fef9ef] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#fef9ef] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#fef9ef] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#fef9ef]/70">
              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-[#fef9ef] transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold tracking-wide text-[#fef9ef] mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-[14px] text-[#fef9ef]/70 leading-relaxed">
              <li>
                <span className="block text-[12px] text-[#fef9ef]/45">Phone</span>
                <span className="block tabular-nums">{SITE_CONFIG.displayPhone}</span>
                {SITE_CONFIG.additionalPhones.map((phone) => (
                  <span key={phone} className="block tabular-nums">
                    {phone}
                  </span>
                ))}
              </li>
              <li>
                <span className="block text-[12px] text-[#fef9ef]/45">Email</span>
                <a
                  href={`mailto:${SITE_CONFIG.displayEmail}`}
                  className="hover:text-[#fef9ef] transition-colors"
                >
                  {SITE_CONFIG.displayEmail}
                </a>
              </li>
              <li>
                <span className="block text-[12px] text-[#fef9ef]/45">Location</span>
                <span>{SITE_CONFIG.displayAddress}</span>
              </li>
              {SITE_CONFIG.displayHours && (
                <li>
                  <span className="block text-[12px] text-[#fef9ef]/45">Hours</span>
                  <span>{SITE_CONFIG.displayHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#fef9ef]/55">
          <p>© {currentYear} {SITE_CONFIG.fullBrandName}. All rights reserved.</p>
          <p>Est. {SITE_CONFIG.establishedYear} · {SITE_CONFIG.cityLabel}</p>
        </div>
      </div>
    </footer>
  );
}
