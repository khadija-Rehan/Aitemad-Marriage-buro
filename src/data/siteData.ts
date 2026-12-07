export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  iconName:
    | 'IdCard'
    | 'HeartHandshake'
    | 'Users'
    | 'ShieldCheck'
    | 'Globe'
    | 'MessageCircleHeart';
  title: string;
  description: string;
  ariaLabel: string;
}

export interface StatItem {
  iconName: 'Users' | 'Heart' | 'Award' | 'Headphones';
  target: number;
  suffix: string;
  label: string;
}

export interface TestimonialItem {
  initials: string;
  couple: string;
  meta: string;
  quote: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export const HERO_MEDIA_CONFIG = {
  /**
   * Optional local video path inside /public (e.g. "/video/hero-showcase.mp4").
   */
  videoSrc: '',
  audioSrc: '/audio/romantic-wedding-music.wav',
  audioTitle: 'Aitemad Romantic Ambience',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/hero-editorial-1.jpg',
    alt: 'South Asian bride and groom hands gently clasped during a sunlit Nikah ceremony',
    caption: 'Grace & Dignity',
  },
  {
    src: '/images/hero-editorial-2.jpg',
    alt: 'Minimalist ivory floral Nikah ceremony arch in warm sunlight',
    caption: 'Sacred Ceremonies',
  },
  {
    src: '/images/hero-editorial-3.jpg',
    alt: 'Graceful wedding couple walking through a sunlit marble courtyard',
    caption: 'Lifelong Companionship',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'verified-profiles',
    iconName: 'IdCard',
    title: 'Verified Rishta Profiles',
    description:
      'Every family and candidate bio is personally verified for genuine, trustworthy proposals.',
    ariaLabel: 'Learn more about Verified Rishta Profiles',
  },
  {
    id: 'personalized-matchmaking',
    iconName: 'HeartHandshake',
    title: 'Dedicated Matchmaking',
    description:
      'Personal rishta selection by Mr. Rehan tailored to your family values and preferences.',
    ariaLabel: 'Learn more about Dedicated Matchmaking',
  },
  {
    id: 'family-consultation',
    iconName: 'Users',
    title: 'Boys & Girls — All Ages',
    description:
      'Respectful rishta proposals for grooms and brides of every age, with no age restriction.',
    ariaLabel: 'Learn more about Boys and Girls Rishtas for all ages',
  },
  {
    id: 'privacy-security',
    iconName: 'ShieldCheck',
    title: '100% Privacy & Trust',
    description:
      'Your bio data and family photographs are shared strictly with your prior consent.',
    ariaLabel: 'Learn more about Privacy and Trust',
  },
  {
    id: 'overseas-proposals',
    iconName: 'Globe',
    title: 'Lahore & Overseas Rishtas',
    description:
      'Compatible proposals from Lahore, across Pakistan, UK, USA, UAE, and Canada.',
    ariaLabel: 'Learn more about Lahore and Overseas Rishtas',
  },
  {
    id: 'relationship-support',
    iconName: 'MessageCircleHeart',
    title: 'Family Meetings',
    description:
      'Coordinated, dignified meetings between both families from first call to Nikah.',
    ariaLabel: 'Learn more about Family Meetings',
  },
];

export const STATS: StatItem[] = [
  {
    iconName: 'Users',
    target: 5000,
    suffix: '+',
    label: 'Verified Rishtas',
  },
  {
    iconName: 'Heart',
    target: 1200,
    suffix: '+',
    label: 'Blessed Marriages',
  },
  {
    iconName: 'Award',
    target: 10,
    suffix: '+',
    label: 'Years of Trust',
  },
  {
    iconName: 'Headphones',
    target: 24,
    suffix: '/7',
    label: 'Family Support',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'AR',
    couple: 'Ahmed & Rabia',
    meta: 'Lahore • 2024',
    quote:
      '"Mr. Rehan understood our family expectations from day one and introduced us to a wonderful, respectful family."',
  },
  {
    initials: 'ZF',
    couple: 'Zaid & Fatima',
    meta: 'Lahore • 2024',
    quote:
      '"No hassle, no fake profiles — Aitemad Marriage Consultancy handled everything with complete trust and dignity."',
  },
  {
    initials: 'HN',
    couple: 'Hassan & Noor',
    meta: 'Islamabad • 2023',
    quote:
      '"We were worried about finding the right rishta for our daughter. Within two months, Allah blessed us with a perfect match."',
  },
  {
    initials: 'OM',
    couple: 'Omar & Maryam',
    meta: 'Dubai • 2023',
    quote:
      '"Their personal attention and verified family meetings gave both families complete peace of mind."',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/images/hero-editorial-1.jpg',
    alt: 'Bride and groom hands gently clasped during Nikah ceremony',
    caption: 'Sacred Union',
  },
  {
    src: '/images/gallery1.png',
    alt: 'Romantic engagement ceremony with floral decorations',
    caption: 'Engagement Moments',
  },
  {
    src: '/images/hero-editorial-2.jpg',
    alt: 'Minimalist ivory floral ceremony arch in sunlit garden',
    caption: 'Ceremony Elegance',
  },
  {
    src: '/images/gallery2.png',
    alt: 'Wedding reception hall with golden chandeliers and white roses',
    caption: 'Reception Celebration',
  },
  {
    src: '/images/hero-editorial-3.jpg',
    alt: 'Wedding couple walking through a sunlit marble courtyard',
    caption: 'Timeless Grace',
  },
  {
    src: '/images/about.png',
    alt: 'Happy wedding couple smiling together in a garden setting',
    caption: 'Joyful Beginnings',
  },
];
