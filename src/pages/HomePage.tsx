import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../data/siteConfig';
import {
  BUSINESS_STATS,
  CLIENTELE_INTRO,
  CLIENTELE_LIST,
  PROJECTS_DATA,
  SERVICES_DATA,
  WHY_CHOOSE_ITEMS,
  WHO_WE_ARE,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';
import { AnimatedStatValue } from '../components/AnimatedStatValue';
import { FadeIn } from '../components/FadeIn';

interface HomePageProps {
  onNavigate: (page: PageRoute, serviceFilter?: string) => void;
}

const FEATURED_PROJECT_IDS = [
  'writer-halo-led',
  'hotel-room-1116',
  'hilton-steel-plaque',
  'outdoor-totem',
  'mindspace-wall-graphic',
];

const FEATURED_SERVICE_IDS = [
  'auto-glow-signage',
  'led-signage',
  'wayfinding-signage',
  'corporate-signage',
  'metal-signages',
  'commercial-print-display',
];

const MARQUEE_SERVICES = SERVICES_DATA.map((s) => s.title);

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = FEATURED_SERVICE_IDS.map((id) =>
    SERVICES_DATA.find((s) => s.id === id)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const featuredProjects = FEATURED_PROJECT_IDS.map((id) =>
    PROJECTS_DATA.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#fef9ef]">
      {/* Section 1: Monumental Editorial Hero (sits beneath floating glass nav) */}
      <section className="relative bg-[#14131c] min-h-[92svh] sm:min-h-[100svh] max-h-[940px] flex flex-col justify-between overflow-hidden">
        {/* Full-bleed atmospheric signage backdrop */}
        <SafeImage
          src="/assets/aistudio/file_0000000037548207b3e29ada03e7d22f_00e90f97.png"
          alt="WRITER backlit diamond emblem and dimensional letters mounted on a modern corporate reception wall"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />

        {/* Measured atmospheric scrims for warm halo glow + crisp bottom legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#18164e]/40 via-[#202328]/15 to-[#14131c]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14131c]/75 via-[#14131c]/15 to-[#14131c]/65"
        />

        {/* Top quiet brand line positioned below floating glass nav */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1280px] mx-auto flex items-center justify-between gap-6 px-6 sm:px-10 pt-24 sm:pt-28"
        >
          <p className="text-[12.5px] sm:text-[13px] font-medium tracking-wide text-[#fef9ef]/75">
            Est. {SITE_CONFIG.establishedYear} · {SITE_CONFIG.cityLabel}
          </p>
          <p className="hidden sm:block text-[12.5px] font-medium tracking-wide text-[#fef9ef]/75">
            {SITE_CONFIG.tagline}
          </p>
        </motion.div>

        {/* Bottom Editorial Copy & CTA */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 pb-8 sm:pb-12 pt-20 flex flex-col lg:flex-row lg:items-end justify-start gap-8 lg:gap-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xs sm:max-w-[340px] space-y-5 lg:pb-2"
          >
            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#fef9ef]/80 font-medium">
              {SITE_CONFIG.fullBrandName} crafts Auto Glow, LED, wayfinding, corporate, hotel, and metal signage since {SITE_CONFIG.establishedYear} — built to make every brand impossible to miss.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#fef9ef] text-[#18164e] text-[14px] font-bold tracking-tight whitespace-nowrap cursor-pointer transition-all duration-150 hover:bg-white active:scale-[0.98]"
              >
                <span>Explore work</span>
                <span className="w-9 h-9 rounded-full bg-[#202328] text-[#fef9ef] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center px-4 py-2.5 text-[13.5px] font-semibold text-[#fef9ef]/85 hover:text-[#fef9ef] underline underline-offset-4 decoration-[#fef9ef]/40 hover:decoration-[#fef9ef] transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a quote
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bold Contrast Stats Bar */}
      <section className="bg-[#202328] text-[#fef9ef] border-t border-[#fef9ef]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {BUSINESS_STATS.map((stat, idx) => (
              <FadeIn key={stat.label} delay={idx * 0.06} y={14} className="space-y-1.5">
                <AnimatedStatValue
                  value={stat.value}
                  className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-extrabold tracking-[-0.035em] text-[#fef9ef] tabular-nums leading-none"
                />
                <p className="text-[13.5px] font-medium text-[#fef9ef]/65">
                  {stat.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Indigo Capabilities Marquee Ribbon */}
      <section
        aria-label="Core signage categories"
        className="bg-[#18164e] text-[#fef9ef] overflow-hidden border-y border-[#fef9ef]/10 py-4"
      >
        <div className="animate-marquee items-center">
          {[...MARQUEE_SERVICES, ...MARQUEE_SERVICES].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center text-[13.5px] sm:text-[14px] font-semibold tracking-wide text-[#fef9ef]/90 whitespace-nowrap"
            >
              <span className="px-6">{item}</span>
              <span aria-hidden="true" className="text-[#fef9ef]/35">
                /
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* Section 2: Introduction / Who We Are */}
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="overflow-hidden rounded-xl border border-[#202328]/10 bg-[#fef9ef]">
                <SafeImage
                  src="/assets/aistudio/IMG-20261028-WA0023_f0d9bc8e.jpg"
                  alt="Yashwardhan C-1110 dimensional script lettering on brushed brass plate"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-1 lg:order-2 space-y-6"
            >
              <p className="text-[13px] font-semibold tracking-wide text-[#18164e]">
                Who We Are
              </p>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#18164e]">
                Crafted to Be Seen.
                <br />
                Built to Last.
              </h2>
              <p className="text-[17px] leading-[1.65] font-medium text-[#202328] max-w-xl">
                {WHO_WE_ARE.lead}
              </p>
              <p className="text-[15px] leading-[1.75] text-[#666666] max-w-xl">
                {WHO_WE_ARE.body}
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#18164e] text-[#fef9ef] text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:bg-[#202328]"
                >
                  <span>About BALA ARTS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={SITE_CONFIG.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#18164e] hover:underline whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Company Brochure (PDF)</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Bold Asymmetric Services Bento Grid */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <FadeIn className="space-y-3 max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#18164e]">
                Official Catalogue · 12 Categories
              </p>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#18164e]">
                Solutions That Command Attention.
              </h2>
            </FadeIn>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border-2 border-[#18164e] text-[#18164e] text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:bg-[#18164e] hover:text-[#fef9ef] shrink-0 self-start sm:self-auto"
            >
              <span>View all 12 services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {featuredServices.map((service, idx) => {
              const isMarquee = idx < 2;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => onNavigate('services', service.id)}
                  className={`group relative overflow-hidden rounded-xl bg-[#202328] cursor-pointer flex flex-col justify-end ${
                    isMarquee
                      ? 'md:col-span-6 aspect-[16/11]'
                      : 'md:col-span-6 lg:col-span-3 aspect-[4/5]'
                  }`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#202328]/92 via-[#202328]/35 to-transparent"
                  />
                  <div className="relative z-10 p-6 sm:p-7 flex flex-col gap-2 text-[#fef9ef]">
                    <p className="font-display text-[13px] font-bold tracking-wide text-[#fef9ef]/70 tabular-nums">
                      {service.brochureNumber}
                    </p>
                    <h3
                      className={`font-display font-extrabold tracking-[-0.025em] leading-[1.12] ${
                        isMarquee ? 'text-[26px] sm:text-[30px]' : 'text-[21px]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    {isMarquee && (
                      <p className="text-[14px] leading-[1.55] text-[#fef9ef]/75 max-w-md line-clamp-2">
                        {service.shortDescription}
                      </p>
                    )}
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#fef9ef] group-hover:gap-2.5 transition-all duration-150">
                      <span>Explore</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Dark Editorial Selected Work Showcase */}
      <section className="bg-[#202328] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <FadeIn className="space-y-3 max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/60">
                Portfolio Exhibition
              </p>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#fef9ef]">
                Selected Work.
                <br />
                Real Impact.
              </h2>
            </FadeIn>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#fef9ef] text-[#18164e] text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:bg-white self-start sm:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {featuredProjects[0] && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                onClick={() => onNavigate('projects')}
                className="group md:col-span-7 relative overflow-hidden rounded-xl border border-[#fef9ef]/10 cursor-pointer aspect-[16/11]"
              >
                <SafeImage
                  src={featuredProjects[0].image}
                  alt={featuredProjects[0].alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202328]/90 via-[#202328]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#fef9ef]">
                  <p className="text-[12.5px] font-medium text-[#fef9ef]/70 mb-1 tabular-nums">
                    {featuredProjects[0].subCategory} · {featuredProjects[0].finish}
                  </p>
                  <h3 className="font-display text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em]">
                    {featuredProjects[0].title}
                  </h3>
                </div>
              </motion.div>
            )}

            {featuredProjects[1] && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                onClick={() => onNavigate('projects')}
                className="group md:col-span-5 relative overflow-hidden rounded-xl border border-[#fef9ef]/10 cursor-pointer aspect-[4/3] md:aspect-auto"
              >
                <SafeImage
                  src={featuredProjects[1].image}
                  alt={featuredProjects[1].alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202328]/90 via-[#202328]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-[#fef9ef]">
                  <p className="text-[12.5px] font-medium text-[#fef9ef]/70 mb-1 tabular-nums">
                    {featuredProjects[1].subCategory}
                  </p>
                  <h3 className="font-display text-[21px] font-extrabold tracking-[-0.02em]">
                    {featuredProjects[1].title}
                  </h3>
                </div>
              </motion.div>
            )}

            {featuredProjects.slice(2).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onNavigate('projects')}
                className="group md:col-span-4 relative overflow-hidden rounded-xl border border-[#fef9ef]/10 cursor-pointer aspect-[4/3]"
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202328]/90 via-[#202328]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-[#fef9ef]">
                  <p className="text-[12px] font-medium text-[#fef9ef]/70 mb-1 tabular-nums">
                    {project.subCategory}
                  </p>
                  <h3 className="font-display text-[18px] font-bold tracking-[-0.015em]">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Bold Typographic Manifesto (Why Choose Us) */}
      <section className="bg-white border-t border-[#e7e2d9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <FadeIn className="max-w-2xl mb-14 space-y-3">
            <p className="text-[13px] font-semibold tracking-wide text-[#18164e]">
              Why Choose {SITE_CONFIG.brandName}
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#18164e]">
              Built Around Precision and Presence.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                className="pt-6 border-t-2 border-[#18164e] space-y-3"
              >
                <p className="font-display text-[32px] font-extrabold text-[#18164e]/18 tabular-nums leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-[19px] font-extrabold text-[#18164e]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#666666]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Our Valuable Clientele (exact brochure page 11 design) */}
      <section className="relative overflow-hidden bg-[#18164e] text-[#fef9ef] border-t border-[#fef9ef]/10">
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12 sm:space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <FadeIn className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.35rem,4.6vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[0.98] uppercase text-[#fef9ef]">
                Our
                <br />
                Valuable
                <br />
                Clientele
              </h2>
            </FadeIn>
            <FadeIn delay={0.08} className="lg:col-span-7 lg:pt-2">
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#fef9ef]/85 max-w-2xl">
                {CLIENTELE_INTRO}
              </p>
            </FadeIn>
          </div>

          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {CLIENTELE_LIST.slice(0, 12).map((client, idx) => (
                <FadeIn
                  key={client.name}
                  delay={(idx % 4) * 0.04}
                  y={12}
                  className="rounded-2xl border border-[#fef9ef]/45 bg-[#fef9ef]/[0.03] px-5 py-6 sm:px-6 sm:py-7 aspect-[16/9] flex items-center justify-center transition-colors duration-200 hover:bg-[#fef9ef]/[0.08] hover:border-[#fef9ef]/70"
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain select-none"
                  />
                </FadeIn>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-full md:max-w-[calc(50%-0.625rem)] mx-auto">
              {CLIENTELE_LIST.slice(12).map((client, idx) => (
                <FadeIn
                  key={client.name}
                  delay={idx * 0.05}
                  y={12}
                  className="rounded-2xl border border-[#fef9ef]/45 bg-[#fef9ef]/[0.03] px-5 py-6 sm:px-6 sm:py-7 aspect-[16/9] flex items-center justify-center transition-colors duration-200 hover:bg-[#fef9ef]/[0.08] hover:border-[#fef9ef]/70"
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain select-none"
                  />
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Section 7: Monumental Deep Indigo CTA */}
      <section className="bg-[#18164e] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-24 sm:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="font-display text-[clamp(2.5rem,5.4vw,4.2rem)] font-extrabold tracking-[-0.04em] leading-[1.02]">
              Ready to Make Your Brand Impossible to Miss?
            </h2>
            <p className="text-[16.5px] leading-relaxed text-[#fef9ef]/75 max-w-lg mx-auto">
              Let’s craft signage that represents your business and commands attention from day one.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md bg-[#fef9ef] text-[#18164e] text-[14.5px] font-bold tracking-wide whitespace-nowrap cursor-pointer transition-all duration-150 hover:bg-white active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
