/**
 * Portfolio items. To add your own work, put the image in /public/portfolio/ and add an entry below.
 * category: 'cv' | 'website' | 'social'. size: 'tall' (CV) | 'wide' (website) | 'square' (social post).
 * thumb (optional): a smaller copy of the image that phones load instead.
 */

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'cv', label: 'CV Design' },
  { id: 'website', label: 'Portfolio Website' },
  { id: 'social', label: 'Social Media Design' },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'cv-blue',
    title: 'Modern CV in Slate Blue',
    category: 'cv',
    size: 'tall',
    image: '/portfolio/cv-blue.jpg',
    thumb: '/portfolio/cv-blue-sm.jpg',
    description:
      'A clean two-column CV with a profile photo, bold name header and clearly sectioned experience and education.',
  },
  {
    id: 'cv-sage',
    title: 'Minimal CV in Sage & Grey',
    category: 'cv',
    size: 'tall',
    image: '/portfolio/cv-sage.jpg',
    thumb: '/portfolio/cv-sage-sm.jpg',
    description:
      'A calm, minimal CV with a soft sage header, circular photo and a clear sidebar for education, skills and languages.',
  },
  {
    id: 'web-developer',
    title: 'Developer Portfolio in Dark & Amber',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-developer.jpg',
    thumb: '/portfolio/web-developer-sm.jpg',
    description:
      'A dark, bold portfolio homepage for a software developer with a strong headline and featured project cards.',
  },
  {
    id: 'web-photographer',
    title: 'Editorial Photographer Portfolio',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-photographer.jpg',
    thumb: '/portfolio/web-photographer-sm.jpg',
    description:
      'A light, editorial portfolio homepage with an elegant serif headline and an asymmetric image grid.',
  },
  {
    id: 'social-korean',
    title: 'Language Class Post',
    category: 'social',
    size: 'square',
    image: '/portfolio/social-korean.jpg',
    thumb: '/portfolio/social-korean-sm.jpg',
    description:
      'A promotional post for an online language class with bold Sinhala headings, a schedule panel and a WhatsApp contact line.',
  },
  {
    id: 'social-geography',
    title: 'Class Promotion Post',
    category: 'social',
    size: 'square',
    image: '/portfolio/social-geography.jpg',
    thumb: '/portfolio/social-geography-sm.jpg',
    description:
      'A bilingual promotional post with bold Sinhala typography, a cut-out portrait and a clear WhatsApp call to action.',
  },
  {
    id: 'social-deal',
    title: 'Product Offer Post',
    category: 'social',
    size: 'square',
    image: '/portfolio/social-weekend-deal.jpg',
    thumb: '/portfolio/social-weekend-deal-sm.jpg',
    description:
      'A high-contrast product promotion with a strong headline, discount badge and order call to action.',
  },
  {
    id: 'web-designer',
    title: 'Designer Portfolio in Burgundy',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-designer.jpg',
    thumb: '/portfolio/web-designer-sm.jpg',
    description:
      'A bold creative-studio homepage in burgundy and cream with a collage of branding work.',
  },
  {
    id: 'web-cafe',
    title: 'Warm and Friendly Café Website',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-cafe.jpg',
    thumb: '/portfolio/web-cafe-sm.jpg',
    description:
      'A warm, inviting homepage for a local café with illustrated menu highlights and a clear order button.',
  },
  {
    id: 'cv-plum',
    title: 'Modern CV in Deep Plum',
    category: 'cv',
    size: 'tall',
    image: '/portfolio/cv-plum.jpg',
    thumb: '/portfolio/cv-plum-sm.jpg',
    description:
      'A structured CV with a bold header band, timeline-style sections and a sidebar for contact details and skills.',
  },
  {
    id: 'web-student',
    title: 'Student Portfolio in Terracotta',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-student.jpg',
    thumb: '/portfolio/web-student-sm.jpg',
    description:
      'A friendly one-page portfolio with about, skills, projects and contact sections in warm earthy tones.',
  },
  {
    id: 'web-fitness',
    title: 'Fitness Coach Website in Bold Orange',
    category: 'website',
    size: 'wide',
    image: '/portfolio/web-fitness.jpg',
    thumb: '/portfolio/web-fitness-sm.jpg',
    description:
      'A high-energy personal brand homepage with a condensed headline, diagonal shapes and clear program cards.',
  },
  {
    id: 'social-avurudu',
    title: 'Festive Sale Post',
    category: 'social',
    size: 'square',
    image: '/portfolio/social-avurudu.jpg',
    thumb: '/portfolio/social-avurudu-sm.jpg',
    description:
      'A bright festive-season sale creative with traditional patterns, a product collage and clear offer badges.',
  },
];

// IDs of the portfolio items shown in the hero.
export const HERO_SHOWCASE = {
  website: 'web-developer',
  cv: 'cv-blue',
  social: 'social-deal',
};
