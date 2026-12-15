import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent' }
  | { state: 'unconfigured'; whatsappUrl: string }
  | { state: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  service: 'LED Sign Boards',
  description: '',
};

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (!data.phone.trim()) {
      next.phone = 'Please enter a phone or WhatsApp number.';
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.service.trim()) {
      next.service = 'Please choose a service.';
    }
    if (!data.description.trim() || data.description.trim().length < 10) {
      next.description = 'Please describe your project (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.state !== 'idle') {
      setStatus({ state: 'idle' });
    }
  };

  const buildPrefilledMessage = (data: FormValues) =>
    [
      `Hello ${SITE_CONFIG.brandName}, I would like to submit a project enquiry:`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Service: ${data.service}`,
      `Project Details: ${data.description.trim()}`,
    ].join('\n');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Honest handling: only show a real submission success when a real endpoint is configured.
    if (!SITE_CONFIG.contactFormEndpoint.trim()) {
      setStatus({
        state: 'unconfigured',
        whatsappUrl: getWhatsAppUrl(buildPrefilledMessage(values)),
      });
      return;
    }

    setStatus({ state: 'submitting' });
    try {
      const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        throw new Error('Submission failed. Please try again or contact us on WhatsApp.');
      }
      setStatus({ state: 'sent' });
      setValues(INITIAL_VALUES);
    } catch {
      setStatus({
        state: 'error',
        message: 'We could not send your enquiry right now. Please try WhatsApp or call us directly.',
      });
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-lg bg-[#fef9ef] border text-[14.5px] text-[#202328] placeholder:text-[#666666]/60 transition-colors focus:outline-none focus:border-[#18164e]';

  return (
    <div className="bg-[#fef9ef]">
      {/* Page Header */}
      <section className="bg-[#202328] text-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-[13px] font-semibold tracking-wide text-[#fef9ef]/65">
              Contact Us
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.8vw,3.8rem)] font-extrabold tracking-[-0.035em] leading-[1.06]">
              Let’s Talk About Your Project.
            </h1>
            <p className="text-[16px] leading-[1.7] text-[#fef9ef]/75 max-w-2xl">
              Have an idea or need a signage solution? Get in touch with {SITE_CONFIG.brandName}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="border-t border-[#e7e2d9] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-[24px] font-bold text-[#18164e]">
                Contact Information
              </h2>
              <p className="text-[14px] text-[#666666] leading-relaxed">
                Reach {SITE_CONFIG.fullBrandName} directly by phone, WhatsApp, or email to discuss your signage requirements across India.
              </p>
            </div>

            <div className="space-y-5 divide-y divide-[#e7e2d9]">
              <div className="flex items-start gap-4 pt-1">
                <Phone className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5 stroke-[1.75]" />
                <div>
                  <p className="text-[12px] font-medium text-[#666666]">Phone Numbers</p>
                  <div className="mt-0.5 space-y-0.5 text-[15px] font-medium text-[#202328] tabular-nums">
                    <a
                      href={`tel:${SITE_CONFIG.displayPhone.replace(/\s+/g, '')}`}
                      className="block hover:text-[#18164e] transition-colors"
                    >
                      {SITE_CONFIG.displayPhone}
                    </a>
                    {SITE_CONFIG.additionalPhones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="block hover:text-[#18164e] transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5">
                <MessageCircle className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5 stroke-[1.75]" />
                <div>
                  <p className="text-[12px] font-medium text-[#666666]">WhatsApp</p>
                  <p className="text-[15px] font-medium text-[#202328] mt-0.5 tabular-nums">
                    {SITE_CONFIG.displayWhatsApp}
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-[13px] font-semibold text-[#18164e] hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5">
                <Mail className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5 stroke-[1.75]" />
                <div>
                  <p className="text-[12px] font-medium text-[#666666]">Email Address</p>
                  <a
                    href={`mailto:${SITE_CONFIG.displayEmail}`}
                    className="inline-block text-[15px] font-medium text-[#202328] mt-0.5 hover:text-[#18164e] transition-colors"
                  >
                    {SITE_CONFIG.displayEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5">
                <MapPin className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5 stroke-[1.75]" />
                <div>
                  <p className="text-[12px] font-medium text-[#666666]">Workspace Address</p>
                  <p className="text-[15px] font-medium text-[#202328] mt-0.5 leading-relaxed">
                    {SITE_CONFIG.displayAddress}
                  </p>
                </div>
              </div>

              {SITE_CONFIG.displayHours && (
                <div className="flex items-start gap-4 pt-5">
                  <Clock className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5 stroke-[1.75]" />
                  <div>
                    <p className="text-[12px] font-medium text-[#666666]">Business Hours</p>
                    <p className="text-[15px] font-medium text-[#202328] mt-0.5">
                      {SITE_CONFIG.displayHours}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-9 rounded-2xl bg-[#fef9ef] border border-[#e7e2d9] space-y-5"
            >
              <div className="space-y-1 pb-2">
                <h2 className="font-display text-[22px] font-bold text-[#18164e]">
                  Send an Enquiry
                </h2>
                <p className="text-[13.5px] text-[#666666]">
                  All fields marked with * are required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[13px] font-medium text-[#202328] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Enter your name"
                    className={`${inputBase} ${
                      errors.fullName ? 'border-red-600' : 'border-[#e7e2d9]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[13px] font-medium text-[#202328] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className={`${inputBase} ${
                      errors.phone ? 'border-red-600' : 'border-[#e7e2d9]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-[#202328] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`${inputBase} ${
                      errors.email ? 'border-red-600' : 'border-[#e7e2d9]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-[13px] font-medium text-[#202328] mb-1.5"
                  >
                    Service Required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className={`${inputBase} ${
                      errors.service ? 'border-red-600' : 'border-[#e7e2d9]'
                    }`}
                  >
                    {SERVICES_DATA.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other Signage / Printing">
                      Other Signage / Printing
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{errors.service}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-[13px] font-medium text-[#202328] mb-1.5"
                >
                  Project Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Share approximate dimensions, indoor/outdoor placement, quantity, or design ideas..."
                  className={`${inputBase} resize-y ${
                    errors.description ? 'border-red-600' : 'border-[#e7e2d9]'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-[12.5px] text-red-700">{errors.description}</p>
                )}
              </div>

              {/* Feedback Banners */}
              {status.state === 'sent' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-white border border-[#18164e]/25 flex items-start gap-3 text-[13.5px] text-[#202328]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5" />
                  <p>
                    Thank you. Your enquiry has been submitted to {SITE_CONFIG.brandName}.
                  </p>
                </div>
              )}

              {status.state === 'unconfigured' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-white border border-[#18164e]/25 space-y-3 text-[13.5px] text-[#202328]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-[#18164e] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Your details passed validation, however no live form backend endpoint has been connected yet (configure <span className="font-medium">contactFormEndpoint</span> in <span className="font-medium">src/data/siteConfig.ts</span>). To send this enquiry immediately, use the prefilled WhatsApp link below.
                    </p>
                  </div>
                  <a
                    href={status.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#18164e] text-[#fef9ef] text-[13px] font-medium hover:bg-[#232069] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Enquiry via WhatsApp</span>
                  </a>
                </div>
              )}

              {status.state === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-[13.5px] text-red-800"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{status.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#18164e] text-[#fef9ef] text-[14px] font-medium cursor-pointer transition-all hover:bg-[#232069] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span>
                  {status.state === 'submitting' ? 'Sending...' : 'Submit Enquiry'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="border-t border-[#e7e2d9] bg-[#fef9ef]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
          <h2 className="font-display text-[22px] font-bold text-[#18164e] mb-6">
            Business Location Map
          </h2>
          {SITE_CONFIG.googleMapsEmbedUrl ? (
            <div className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white aspect-[16/7]">
              <iframe
                src={SITE_CONFIG.googleMapsEmbedUrl}
                title={`${SITE_CONFIG.brandName} location on Google Maps`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#18164e]/25 bg-white p-10 sm:p-14 text-center space-y-2">
              <MapPin className="w-6 h-6 text-[#18164e]/60 mx-auto" />
              <p className="font-display text-[17px] font-semibold text-[#18164e]">
                Google Maps embed will appear here
              </p>
              <p className="text-[14px] text-[#666666] max-w-md mx-auto">
                Add your verified Google Maps embed URL to <span className="font-medium text-[#202328]">googleMapsEmbedUrl</span> in <span className="font-medium text-[#202328]">src/data/siteConfig.ts</span> so customers can view directions accurately.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
