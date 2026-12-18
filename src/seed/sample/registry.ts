/**
 * Identifiers of the demo content that `npm run samples:publish` loads (LOCAL REVIEW ONLY).
 * Kept apart from the content itself so `samples:unpublish` and the admin launch banner can recognise
 * demo content without any visible marker on the website.
 */
export const SAMPLE_MEDIA_PREFIX = 'sample-'

/** Demo values for Site Settings. Replace them with the real ones before launch. */
export const SAMPLE_SETTINGS = {
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  projectCount: '40+',
  social: {
    instagram: 'https://www.instagram.com/shrimconstruction',
    facebook: 'https://www.facebook.com/shrimconstruction',
    youtube: 'https://www.youtube.com/@shrimconstruction',
    googleBusiness: 'https://www.google.com/maps/search/?api=1&query=SHRIM+Enterprises+Chinhat+Lucknow',
  },
  /** Approximate: Amity University, Malhaur. Set the exact office pin before launch. */
  geo: { lat: 26.8528, lng: 81.0504 },
} as const

export const SAMPLE_PROJECT_SLUGS = [
  'g-plus-1-home-gomti-nagar-extension',
  'modular-kitchen-chinhat',
  'house-renovation-faizabad-road',
  'gate-grills-railings-matiyari',
  'turnkey-4bhk-home-shaheed-path',
  '2bhk-interiors-gomti-nagar',
  'bathroom-renovation-indira-nagar',
  'showroom-fit-out-kamta',
  'warehouse-shed-sultanpur-road',
] as const

export const SAMPLE_TESTIMONIAL_NAMES = ['Anil Srivastava', 'Pooja Shukla', 'Rakesh Verma', 'Imran Siddiqui', 'Neha Agarwal', 'Saurabh & Ritika Tiwari'] as const

/** The four guides the seed creates as drafts; the demo fills and publishes them. */
export const SAMPLE_GUIDE_SLUGS = ['lucknow-ghar-banwane-ka-kharcha-2026', 'lda-naksha-approval-process', 'ghar-banwane-se-pehle-15-galtiyan', 'renovation-vs-naya-construction'] as const

/** Demo CRM leads use these numbers only (9999000101 … 9999000124), so they can be found and removed again. */
export const SAMPLE_LEAD_PHONES = Array.from({ length: 24 }, (_, i) => String(9999000101 + i))

/** A phrase that only appears in the demo About story. */
export const SAMPLE_ABOUT_MARKER = 'learned the trade on site'
