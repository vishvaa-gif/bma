import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PageRoute, getServiceWhatsAppUrl } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  focusServiceId?: string;
}

export function ServicesPage({ onNavigate, focusServiceId }: ServicesPageProps) {
  useEffect(() => {
    if (!focusServiceId) return;
    const el = document.getElementById(focusServiceId);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [focusServiceId]);

  return (
    <div className="bg-[#fef9ef]">
      {/* Page Header */}
      <section className="bg-[#18164e] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/70">
              Official Brochure Catalogue · 12 Categories
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
              Signage &amp; Visual Branding Solutions.
            </h1>
            <p className="text-[16px] leading-[1.7] text-[#fef9ef]/75 max-w-2xl">
              Organized according to our official brochure catalogue—spanning Auto Glow, LED, directional, reflective, wayfinding, warehouse, industrial, corporate, hotel, architectural, metal, and commercial print solutions.
            </p>
          </motion.div>

          {/* Quick jump anchors */}
          <div className="mt-12 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#fef9ef]/15 pt-5">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(service.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-[13px] font-medium text-[#fef9ef]/75 hover:text-[#fef9ef] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="tabular-nums text-[#fef9ef]/45 mr-1">{service.brochureNumber}</span>
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[#e7e2d9]">
        {SERVICES_DATA.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-20 ${isEven ? 'bg-white' : 'bg-[#fef9ef]'}`}
            >
              <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Image */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5 }}
                    className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="overflow-hidden rounded-xl border border-[#202328]/12 bg-[#202328]">
                      <SafeImage
                        src={service.image}
                        alt={service.alt}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: 0.06 }}
                    className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-[36px] sm:text-[42px] font-extrabold tracking-[-0.04em] text-[#18164e]/20 tabular-nums leading-none">
                          {service.brochureNumber}
                        </span>
                        <p className="text-[12.5px] font-semibold tracking-wide text-[#666666]">
                          {service.category}
                        </p>
                      </div>
                      <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#18164e]">
                        {service.title}
                      </h2>
                      <p className="text-[15.5px] leading-[1.7] text-[#202328]/80">
                        {service.fullDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h3 className="text-[13px] font-bold text-[#18164e] mb-3">
                          Key Features
                        </h3>
                        <ul className="space-y-2">
                          {service.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-[13.5px] leading-snug text-[#666666]"
                            >
                              <Check className="w-4 h-4 text-[#18164e] shrink-0 mt-0.5 stroke-[2.2]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[13px] font-bold text-[#18164e] mb-3">
                          Applications
                        </h3>
                        <ul className="space-y-2 text-[13.5px] leading-snug text-[#666666]">
                          {service.applications.map((app) => (
                            <li key={app} className="flex items-start gap-2">
                              <span
                                className="w-1 h-1 rounded-full bg-[#18164e]/55 mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={getServiceWhatsAppUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#18164e] text-[#fef9ef] text-[13.5px] font-semibold whitespace-nowrap transition-colors hover:bg-[#202328]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-md border-2 border-[#18164e] text-[#18164e] text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:bg-[#18164e] hover:text-[#fef9ef]"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
