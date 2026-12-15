import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FAQ_DATA } from '../data/content';
import { PageRoute, SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

interface SupportPageProps {
  onNavigate: (page: PageRoute) => void;
}

const ENQUIRY_STEPS = [
  {
    number: '01',
    title: 'Select your required service',
    description:
      'Choose from LED boards, acrylic plaques, 3D lettering, radium safety signs, flex printing, banners, or custom signage.',
  },
  {
    number: '02',
    title: 'Share design references',
    description:
      'Attach logo files, artwork, or inspiration photos you like so we understand your preferred style.',
  },
  {
    number: '03',
    title: 'Provide project dimensions',
    description:
      'Share approximate width, height, and whether the sign will be installed indoors or outdoors.',
  },
  {
    number: '04',
    title: 'Discuss your requirements',
    description:
      'Mention lighting preferences, mounting surface, quantity, and any specific colour or material notes.',
  },
  {
    number: '05',
    title: 'Request pricing',
    description:
      'Once details are clear, we can review suitable material options and prepare a quotation for your project.',
  },
];

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#fef9ef]">
      {/* Header */}
      <section className="bg-[#18164e] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/70">
              Customer Support
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.8vw,3.8rem)] font-extrabold tracking-[-0.035em] leading-[1.06]">
              How Can We Help You?
            </h1>
            <p className="text-[16px] leading-[1.7] text-[#fef9ef]/75 max-w-2xl">
              Find answers to common signage and enquiry questions, or learn how to share your project details for a smooth quotation process.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold tracking-[-0.02em] text-[#18164e]">
              Frequently Asked Questions
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#666666]">
              Quick guidance on services, custom designs, reference photos, and how to start an enquiry with {SITE_CONFIG.brandName}.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#e7e2d9] border-t border-b border-[#e7e2d9]">
            {FAQ_DATA.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-[16px] sm:text-[17px] font-semibold text-[#18164e] group-hover:text-[#232069] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#18164e]/70 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-[14.5px] leading-[1.7] text-[#666666]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry Assistance */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20">
          <div className="max-w-xl mb-12 space-y-2.5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] text-[#18164e]">
              Enquiry Assistance
            </h2>
            <p className="text-[15px] leading-relaxed text-[#666666]">
              Sharing a few details upfront makes it easier for us to recommend the right materials and finishes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ENQUIRY_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-white border border-[#e7e2d9] space-y-3"
              >
                <p className="text-[12px] font-semibold text-[#666666] tabular-nums">
                  {step.number}
                </p>
                <h3 className="font-display text-[16px] font-bold text-[#18164e] leading-snug">
                  {step.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#666666]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Contact Channels */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] text-[#18164e] mb-10">
            Reach Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-2xl border border-[#e7e2d9] bg-[#fef9ef] hover:border-[#18164e]/40 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-2.5">
                <MessageCircle className="w-5 h-5 text-[#18164e] stroke-[1.75]" />
                <h3 className="font-display text-[18px] font-bold text-[#18164e]">
                  WhatsApp Support
                </h3>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  Share site photos, dimensions, and service enquiries directly via WhatsApp.
                </p>
              </div>
              <span className="text-[13.5px] font-semibold text-[#18164e] inline-flex items-center gap-1.5">
                <span>Start a chat</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <div className="p-7 rounded-2xl border border-[#e7e2d9] bg-[#fef9ef] flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <Phone className="w-5 h-5 text-[#18164e] stroke-[1.75]" />
                <h3 className="font-display text-[18px] font-bold text-[#18164e]">
                  Phone Contact
                </h3>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  Prefer to talk through your signage project? Call our listed contact number.
                </p>
              </div>
              <div className="text-[14px] font-medium text-[#202328] space-y-0.5 tabular-nums">
                <p>{SITE_CONFIG.displayPhone}</p>
                {SITE_CONFIG.additionalPhones.map((phone) => (
                  <p key={phone}>{phone}</p>
                ))}
              </div>
            </div>

            <div className="p-7 rounded-2xl border border-[#e7e2d9] bg-[#fef9ef] flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <Mail className="w-5 h-5 text-[#18164e] stroke-[1.75]" />
                <h3 className="font-display text-[18px] font-bold text-[#18164e]">
                  Email &amp; Contact Form
                </h3>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  Send project briefs to {SITE_CONFIG.displayEmail} or use our enquiry form.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-[13.5px] font-semibold text-[#18164e] inline-flex items-center gap-1.5 cursor-pointer hover:gap-2.5 transition-all w-fit"
              >
                <span>Open contact form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
