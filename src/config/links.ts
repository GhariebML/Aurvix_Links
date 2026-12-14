/**
 * GHARIEB TECHNOLOGIES — CENTRALIZED LINK HUB CONFIGURATION
 *
 * Every bilingual label, corporate text, capability, and URL lives here.
 * QR code continuity: root route `/` on https://aurvix-links.vercel.app/
 */

import aurvixLogo from '../assets/brand/aurvix-emblem.webp';
import ceoPortrait from '../assets/brand/ceo-portrait.webp';
import cfoPortrait from '../assets/brand/cfo-portrait.webp';

export type IconName =
  | 'globe'
  | 'layers'
  | 'whatsapp'
  | 'cpu'
  | 'platform'
  | 'automation'
  | 'data'
  | 'linkedin'
  | 'briefcase'
  | 'arrow';

export interface BilingualText {
  ar: string;
  en: string;
}

export type LinkVariant = 'default' | 'flagship' | 'whatsapp';

export interface LinkItem {
  id: string;
  variant: LinkVariant;
  label: BilingualText;
  subtitle?: BilingualText;
  description: BilingualText;
  cta: BilingualText;
  badge?: BilingualText;
  endorsement?: BilingualText;
  meta?: string;
  url: string;
  icon?: IconName;
  logo?: ImageMetadata;
  logoAlt?: string;
}

export interface CapabilityItem {
  id: string;
  icon: IconName;
  title: BilingualText;
  description: BilingualText;
}

export const BRAND = {
  primaryName: 'Gharieb',
  companyName: 'GHARIEB TECHNOLOGIES',
  arabicName: 'غريب للتقنيات',
  tagline: {
    en: 'ENGINEERING INTELLIGENT DIGITAL SYSTEMS.',
    ar: 'هندسة الأنظمة الرقمية الذكية.',
  },
  intro: {
    en: 'We engineer intelligent digital systems, AI-powered products, and enterprise solutions that help businesses operate smarter.',
    ar: 'نطوّر أنظمة رقمية ذكية ومنتجات مدعومة بالذكاء الاصطناعي وحلولاً مؤسسية تساعد الشركات على العمل بكفاءة ونمو أسرع.',
  },
  pillars: [
    { ar: 'ذكاء اصطناعي تطبيقي', en: 'Applied AI' },
    { ar: 'أنظمة ومنصات مؤسسية', en: 'Enterprise Systems' },
    { ar: 'أتمتة رقمية ذكية', en: 'Smart Automation' },
  ],
  meta: {
    title: 'Gharieb | GHARIEB TECHNOLOGIES',
    description:
      'GHARIEB TECHNOLOGIES — Engineering Intelligent Digital Systems. Explore our official website, AURVIX AI customer support platform, enterprise solutions, and contact channels.',
    descriptionAr:
      'غريب للتقنيات — هندسة الأنظمة الرقمية الذكية. استكشف موقعنا الرسمي ومنصة AURVIX لأتمتة خدمة العملاء وحلولنا التقنية وقنوات التواصل.',
  },
  sections: {
    linksLabel: {
      ar: 'الروابط الرئيسية لغريب للتقنيات',
      en: 'GHARIEB TECHNOLOGIES primary links',
    },
    capabilitiesHeading: {
      ar: 'مجالات التركيز التقني',
      en: 'Our Technology Focus',
    },
    leadershipHeading: {
      ar: 'القيادة التنفيذية',
      en: 'Executive Leadership',
    },
    footerRights: {
      ar: '© غريب للتقنيات — جميع الحقوق محفوظة',
      en: '© GHARIEB TECHNOLOGIES — All rights reserved',
    },
  },
  a11y: {
    opensNewTab: {
      ar: '(يفتح في نافذة جديدة)',
      en: '(opens in a new tab)',
    },
    langGroup: 'تبديل اللغة / Switch language',
  },
} as const;

/** Four mandatory primary destinations in exact required order. */
export const LINKS: LinkItem[] = [
  {
    id: 'official-website',
    variant: 'default',
    label: {
      en: 'Official Website',
      ar: 'الموقع الرسمي',
    },
    subtitle: {
      en: 'GHARIEB TECHNOLOGIES',
      ar: 'غريب للتقنيات',
    },
    description: {
      en: 'Explore GHARIEB TECHNOLOGIES, our corporate identity, capabilities, products, and digital solutions.',
      ar: 'اكتشف غريب للتقنيات، ومنتجاتنا الرقمية وحلولنا وخدماتنا التقنية.',
    },
    cta: {
      en: 'Visit Website',
      ar: 'زيارة الموقع',
    },
    url: 'https://www.ghariebtech.com/',
    meta: 'ghariebtech.com',
    icon: 'globe',
  },
  {
    id: 'aurvix-platform',
    variant: 'flagship',
    badge: {
      en: 'FLAGSHIP AI PRODUCT',
      ar: 'منتج ذكاء اصطناعي رائد',
    },
    label: {
      en: 'AURVIX — Customer Support Platform',
      ar: 'منصة AURVIX لأتمتة خدمة العملاء',
    },
    subtitle: {
      en: 'AI-Powered Customer Support Automation',
      ar: 'أتمتة خدمة العملاء بالذكاء الاصطناعي',
    },
    description: {
      en: 'Discover AURVIX, our AI-powered platform for intelligent customer support automation, knowledge-grounded conversations, and human-assisted operations.',
      ar: 'اكتشف AURVIX، منصة ذكية لأتمتة خدمة العملاء وإدارة المحادثات باستخدام الذكاء الاصطناعي.',
    },
    endorsement: {
      en: 'A Product by GHARIEB TECHNOLOGIES',
      ar: 'أحد منتجات غريب للتقنيات',
    },
    cta: {
      en: 'Explore Platform',
      ar: 'استكشف المنصة',
    },
    url: 'https://www.aurvix.online/',
    meta: 'aurvix.online',
    logo: aurvixLogo,
    logoAlt: 'AURVIX logo',
  },
  {
    id: 'our-solutions',
    variant: 'default',
    label: {
      en: 'Our Solutions',
      ar: 'حلولنا التقنية',
    },
    description: {
      en: 'Explore our AI solutions, software engineering, enterprise automation, digital platforms, and technology services.',
      ar: 'استكشف حلولنا في الذكاء الاصطناعي وتطوير البرمجيات والأتمتة والمنصات الرقمية والأنظمة المؤسسية.',
    },
    cta: {
      en: 'View Solutions',
      ar: 'تصفح الحلول',
    },
    url: 'https://www.ghariebtech.com/solutions',
    meta: 'ghariebtech.com/solutions',
    icon: 'layers',
  },
  {
    id: 'whatsapp',
    variant: 'whatsapp',
    label: {
      en: 'Contact Us on WhatsApp',
      ar: 'تواصل معنا عبر واتساب',
    },
    meta: '+20 102 248 7565',
    description: {
      en: "Have a project, partnership opportunity, or business inquiry? Let's connect.",
      ar: 'لديك مشروع أو فرصة تعاون؟ تواصل معنا مباشرة.',
    },
    cta: {
      en: 'Start Chat',
      ar: 'ابدأ المحادثة',
    },
    url: 'https://wa.me/201022487565',
    icon: 'whatsapp',
  },
];

/** Compact 4-pillar Technology Focus section. */
export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'artificial-intelligence',
    icon: 'cpu',
    title: {
      en: 'Artificial Intelligence',
      ar: 'الذكاء الاصطناعي',
    },
    description: {
      en: 'Applied AI systems and knowledge-grounded conversational agents.',
      ar: 'أنظمة ذكاء اصطناعي تطبيقية ووكلاء محادثة مبنيون على المعرفة.',
    },
  },
  {
    id: 'digital-platforms',
    icon: 'platform',
    title: {
      en: 'Digital Platforms',
      ar: 'المنصات الرقمية',
    },
    description: {
      en: 'Scalable SaaS products and high-performance web applications.',
      ar: 'منتجات SaaS قابلة للتوسع وتطبيقات ويب عالية الأداء.',
    },
  },
  {
    id: 'intelligent-automation',
    icon: 'automation',
    title: {
      en: 'Intelligent Automation',
      ar: 'الأتمتة الذكية',
    },
    description: {
      en: 'Automated workflows that accelerate operations and support.',
      ar: 'أتمتة العمليات وسير العمل لتسريع الأداء ورفع الكفاءة.',
    },
  },
  {
    id: 'data-enterprise-systems',
    icon: 'data',
    title: {
      en: 'Data & Enterprise Systems',
      ar: 'البيانات والأنظمة المؤسسية',
    },
    description: {
      en: 'Reliable enterprise architectures and integrated data pipelines.',
      ar: 'بنية مؤسسية موثوقة وتكامل أنظمة وقواعد بيانات متقدمة.',
    },
  },
];

export interface LeaderLink {
  id: string;
  label: BilingualText;
  url: string;
  icon: IconName;
}

export interface Leader {
  id: string;
  badge: string;
  name: BilingualText;
  role: BilingualText;
  photo: ImageMetadata;
  links: LeaderLink[];
}

/** Executive Leadership — CEO & CFO only. */
export const LEADERSHIP: Leader[] = [
  {
    id: 'ceo',
    badge: 'CEO',
    name: {
      en: 'Mohamed Gharieb',
      ar: 'محمد غريب',
    },
    role: {
      en: 'Chief Executive Officer',
      ar: 'الرئيس التنفيذي',
    },
    photo: ceoPortrait,
    links: [
      {
        id: 'ceo-portfolio',
        label: { en: 'Portfolio', ar: 'معرض الأعمال' },
        url: 'https://mohamed-gharieb-portfolio.vercel.app/',
        icon: 'briefcase',
      },
      {
        id: 'ceo-linkedin',
        label: { en: 'LinkedIn', ar: 'لينكدإن' },
        url: 'https://www.linkedin.com/in/ghariebml/',
        icon: 'linkedin',
      },
    ],
  },
  {
    id: 'cfo',
    badge: 'CFO',
    name: {
      en: 'Eslam Gharieb',
      ar: 'إسلام غريب',
    },
    role: {
      en: 'Chief Financial Officer',
      ar: 'المدير المالي',
    },
    photo: cfoPortrait,
    links: [
      {
        id: 'cfo-linkedin',
        label: { en: 'LinkedIn', ar: 'لينكدإن' },
        url: 'https://www.linkedin.com/in/eslam-gharieb-9a3725325/',
        icon: 'linkedin',
      },
    ],
  },
];

export const FOOTER_LINKS = [
  {
    id: 'footer-website',
    label: { en: 'Official Website', ar: 'الموقع الرسمي' },
    url: 'https://www.ghariebtech.com/',
  },
  {
    id: 'footer-aurvix',
    label: { en: 'AURVIX', ar: 'AURVIX' },
    url: 'https://www.aurvix.online/',
  },
  {
    id: 'footer-solutions',
    label: { en: 'Our Solutions', ar: 'حلولنا التقنية' },
    url: 'https://www.ghariebtech.com/solutions',
  },
  {
    id: 'footer-whatsapp',
    label: { en: 'WhatsApp', ar: 'واتساب' },
    url: 'https://wa.me/201022487565',
  },
] as const;
