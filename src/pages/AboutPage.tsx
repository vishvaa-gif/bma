import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../data/siteConfig';
import {
  BUSINESS_STATS,
  CLIENTELE_INTRO,
  CLIENTELE_LIST,
  FOUNDER_STORY,
  IN_HOUSE_CAPABILITIES,
  MISSION_VISION,
  WHO_WE_ARE,
  WHY_CHOOSE_ITEMS,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';
import { AnimatedStatValue } from '../components/AnimatedStatValue';
import { FadeIn } from '../components/FadeIn';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#fef9ef]">
      {/* Page Intro */}
      <section className="bg-[#18164e] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/70">
              About {SITE_CONFIG.brandName} · Est. {SITE_CONFIG.establishedYear}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
              Thoughtful Signage for Businesses That Care About Details.
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#fef9ef]/75 max-w-2xl">
              {SITE_CONFIG.brandName} focuses on signage, printing, and visual branding that brings clarity and distinction to commercial, retail, hospitality, and industrial spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#18164e]">
              Who We Are
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#202328]/85">
              {WHO_WE_ARE.lead}
            </p>
            <p className="text-[15px] leading-[1.75] text-[#666666]">
              {WHO_WE_ARE.body}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#18164e] hover:underline"
              >
                <Download className="w-4 h-4" />
                <span>Download Company Brochure (PDF)</span>
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-[#fef9ef]">
              <SafeImage
                src="/assets/aistudio/IMG-20261028-WA0019_6475e2d1.jpg"
                alt="Architectural outdoor arched wayfinding totem sign set in greenery"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Founder Story */}
      <section className="border-t border-[#e7e2d9] bg-[#18164e] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <FadeIn className="max-w-3xl space-y-6">
            <p className="text-[13px] font-medium tracking-wide text-[#fef9ef]/70">
              Founder’s Story
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold tracking-[-0.025em] leading-[1.15]">
              {FOUNDER_STORY.heading}
            </h2>
            <blockquote className="text-[16px] sm:text-[17px] leading-[1.8] text-[#fef9ef]/85">
              “{FOUNDER_STORY.quote}”
            </blockquote>
            <div className="pt-2 border-t border-[#fef9ef]/15 max-w-sm">
              <p className="font-display text-[16px] font-bold text-[#fef9ef]">
                {FOUNDER_STORY.founderName}
              </p>
              <p className="text-[13.5px] text-[#fef9ef]/70">
                {FOUNDER_STORY.founderRole}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-6 order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white">
              <SafeImage
                src="/assets/aistudio/file_00000000b40c8208aff025dba13a3a4c_e4edceea.png"
                alt="Precision-cut 3D matte black Office 2 and HR Department wall signage"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#18164e]">
              Our Approach
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#202328]/80">
              We begin with your space, viewing distance, and brand identity before recommending materials, lighting, or printing techniques. That keeps the finished piece legible, proportionate, and cohesive with its surroundings.
            </p>
            <div className="pt-2 space-y-3 text-[14px] text-[#666666]">
              <p className="pb-3 border-b border-[#e7e2d9]">
                <span className="font-semibold text-[#18164e]">01. Understand the brief</span> — Site location, dimensions, lighting conditions, and reference preferences.
              </p>
              <p className="pb-3 border-b border-[#e7e2d9]">
                <span className="font-semibold text-[#18164e]">02. Select the right medium</span> — LED, acrylic, 3D lettering, etched metal, radium, or large-format print.
              </p>
              <p>
                <span className="font-semibold text-[#18164e]">03. Craft with precision</span> — Clean edges, consistent colour, and balanced mounting hardware.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <FadeIn className="p-8 rounded-2xl bg-[#fef9ef] border border-[#e7e2d9] space-y-3">
              <h2 className="font-display text-[24px] font-bold text-[#18164e]">
                Our Mission
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#202328]/80">
                {MISSION_VISION.mission}
              </p>
            </FadeIn>
            <FadeIn delay={0.08} className="p-8 rounded-2xl bg-[#fef9ef] border border-[#e7e2d9] space-y-3">
              <h2 className="font-display text-[24px] font-bold text-[#18164e]">
                Our Vision
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#202328]/80">
                {MISSION_VISION.vision}
              </p>
            </FadeIn>
          </div>

          {/* In-House Capabilities */}
          <div className="pt-8 border-t border-[#e7e2d9]">
            <FadeIn>
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2rem)] font-bold tracking-[-0.02em] text-[#18164e] mb-8">
                In-House Capabilities
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {IN_HOUSE_CAPABILITIES.map((cap, idx) => (
                <FadeIn key={cap.title} delay={idx * 0.06} y={14} className="space-y-2">
                  <h3 className="font-display text-[17px] font-bold text-[#18164e]">
                    {cap.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#666666]">
                    {cap.description}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Craftsmanship */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#18164e]">
              Quality and Craftsmanship
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#202328]/80">
              A sign is often the first physical detail someone sees. Clean letter edges, balanced spacing, durable inks, and thoughtful standoff or halo-lighting hardware separate refined signage from ordinary boards.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#666666]">
              Whether fabricating a single residence nameplate or outfitting a full commercial interior with wayfinding and safety displays, we treat finish quality consistently.
            </p>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white">
              <SafeImage
                src="/assets/aistudio/Hilton_Pool_Rules_Plaque_c2545915.png"
                alt="Brushed stainless steel etched rules plaque with standoff mounts"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20">
          <FadeIn>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#18164e] mb-10">
              Why Choose Us
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <FadeIn
                key={item.title}
                delay={(idx % 3) * 0.05}
                y={14}
                className="pt-5 border-t border-[#e7e2d9] space-y-2"
              >
                <h3 className="font-display text-[17px] font-bold text-[#18164e]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#666666]">
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {BUSINESS_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <AnimatedStatValue
                  value={stat.value}
                  className="font-display text-[clamp(1.85rem,3.4vw,2.5rem)] font-bold tracking-[-0.03em] text-[#18164e] tabular-nums leading-none"
                />
                <p className="text-[14px] text-[#666666]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Valuable Clientele (exact brochure page 11 design) */}
      <section className="relative overflow-hidden bg-[#18164e] text-[#fef9ef] border-t border-[#fef9ef]/10">
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <FadeIn className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.03em] leading-[0.98] uppercase text-[#fef9ef]">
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

          <FadeIn delay={0.1} className="pt-8 border-t border-[#fef9ef]/15">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center">
              <div className="flex items-center gap-3.5">
                <AnimatedStatValue
                  value="500+"
                  className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.03em] text-[#fef9ef] tabular-nums leading-none"
                />
                <span className="font-display text-[13px] sm:text-[14px] font-bold tracking-[0.06em] uppercase text-[#fef9ef]/90 text-left leading-tight">
                  Finished
                  <br />
                  Projects
                </span>
              </div>
              <span
                aria-hidden="true"
                className="hidden sm:block w-px h-10 bg-[#fef9ef]/30"
              />
              <div className="flex items-center gap-3.5">
                <AnimatedStatValue
                  value="150+"
                  className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.03em] text-[#fef9ef] tabular-nums leading-none"
                />
                <span className="font-display text-[13px] sm:text-[14px] font-bold tracking-[0.06em] uppercase text-[#fef9ef]/90 text-left leading-tight">
                  Happy
                  <br />
                  Clients
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#18164e] text-[#fef9ef]">
        <FadeIn className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 text-center space-y-5">
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em]">
            Have a Signage Project in Mind?
          </h2>
          <p className="text-[15px] text-[#fef9ef]/75 max-w-md mx-auto">
            Share your requirements or reference photos and let’s plan a signage solution for your space.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#fef9ef] text-[#18164e] text-[14px] font-semibold cursor-pointer hover:bg-white transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
