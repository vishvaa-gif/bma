export type PageRoute = 'home' | 'about' | 'services' | 'projects' | 'support' | 'contact';

/**
 * Editable business configuration for BALA ARTS.
 * Replace the placeholder strings below with your verified business details
 * before deploying to production.
 */
export const SITE_CONFIG = {
  brandName: 'BALA ARTS',
  fullBrandName: 'BALA MAHENDRA ARTS',
  tagline: 'Your Vision. Our Signs.',
  subtitle: 'Signage, Fabrication, Printing & Visual Branding',
  establishedYear: '1992',
  founderName: 'Arikrishnan N. Nadar',
  founderTitle: 'Founder & Owner, Bala Mahendra Arts',
  cityLabel: 'Sakinaka, Mumbai',
  brochureUrl: '/assets/aistudio/BALA_MAHENDRA_1-1_c50fbb51.pdf',
  logoLightBg: '/assets/aistudio/Bala_Maahendra_logo-02_f6be7229.png',
  logoDarkBg: '/assets/aistudio/Bala_Maahendra_logo-01_adade14e.png',
  logoIndigoBg: '/assets/aistudio/Bala_Maahendra_logo-01_cb2cfb63.jpg',

  // Primary WhatsApp number from the official brochure (with India country code 91).
  whatsappNumber: '919322296577',
  displayPhone: '+91 93222 96577',
  additionalPhones: ['+91 99307 06577', '+91 84338 82338'],
  displayWhatsApp: '+91 93222 96577',
  displayEmail: 'balaarts.official@gmail.com',
  displayAddress:
    'No. 8, Snehadeep Co-op. Hsg. Soc, Mohilli village, Sakinaka, Mumbai-400072.',
  displayHours: '',

  // Optional verified Google Maps embed URL (https://www.google.com/maps/embed?pb=...)
  googleMapsEmbedUrl: '',

  // Optional real backend or trusted form service endpoint (e.g. Formspree / custom API route).
  // When empty, the contact form validates inputs and provides direct WhatsApp / email handoff instead of a fake success message.
  contactFormEndpoint: '',

  socialLinks: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },

  defaultWhatsAppMessage:
    'Hello BALA MAHENDRA ARTS, I am interested in your signage services. I would like to discuss my project.',
};

/**
 * Builds an official WhatsApp click-to-chat URL.
 * When no business number is configured yet, it uses the universal wa.me share URL
 * so the prefilled message remains usable without inventing a fake phone number.
 */
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || SITE_CONFIG.defaultWhatsAppMessage);
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (digits.length >= 8) {
    return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export function getServiceWhatsAppUrl(serviceName: string): string {
  return getWhatsAppUrl(
    `Hello BALA ARTS, I am interested in your ${serviceName} service. Please share more details.`
  );
}

export const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Our Projects' },
  { id: 'support', label: 'Customer Support' },
];
