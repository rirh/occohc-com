export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  authors: { name: string }[];
  ogImage: string;
  favicon: string;
  language: string;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  features: string[];
}

export interface NavigationItem {
  label: string;
  href: string;
  active?: boolean;
  submenu?: NavigationItem[];
}

export interface NavigationConfig {
  logo: {
    text: string;
    image: string;
    alt: string;
  };
  mainMenu: NavigationItem[];
  actionButton: {
    text: string;
    href: string;
    style: string;
  };
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  items: FooterLink[];
}

export interface SocialPlatform {
  name: string;
  icon: string;
  url: string;
}

export interface Certification {
  name: string;
  icon: string;
}

export interface FooterConfig {
  companyInfo: {
    logo: string;
    description: string;
    foundedYear: number;
    slogan: string;
  };
  links: {
    products: FooterSection;
    support: FooterSection;
    company: FooterSection;
    legal: FooterSection;
  };
  social: {
    title: string;
    platforms: SocialPlatform[];
  };
  contact: {
    title: string;
    company: string;
    email: string;
    supportEmail: string;
    phone: string;
    address: string;
    amazonStore?: string;
  };
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
  copyright: string;
  certifications: Certification[];
}

export interface Product {
  id: number;
  name: string;
  type: string;
  description: string;
  price: number;
  originalPrice: number;
  colors: string[];
  features: string[];
  ageRange: string;
  images: string[];
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  salesCount: number;
  weight: string;
  dimensions: {
    folded: string;
    unfolded: string;
  };
  material: string;
  safetyStandards: string[];
  warranty: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface Achievement {
  number: string;
  label: string;
}

export interface AboutUsConfig {
  title: string;
  subtitle: string;
  mission: string;
  vision: string;
  story: {
    title: string;
    content: string;
  };
  values: Value[];
  team: {
    title: string;
    description: string;
  };
  achievements: Achievement[];
}

export interface ContactInfo {
  title: string;
  address?: string;
  number?: string;
  hours?: string;
  response?: string;
  icon: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  required: boolean;
  placeholder: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  description: string;
  info: {
    headquarters: ContactInfo;
    phone: ContactInfo;
    email: ContactInfo;
    support: ContactInfo;
    store: {
      title: string;
      url: string;
      description: string;
      icon: string;
    };
  };
  form: {
    title: string;
    fields: FormField[];
    submitText: string;
    successMessage: string;
    errorMessage: string;
  };
  faq: {
    title: string;
    questions: FAQ[];
  };
}

export interface BrandConfig {
  name: string;
  description: string;
  founded: string;
  headquarters: string;
  certifications: string[];
}

export interface SafetyStandard {
  name: string;
  description: string;
}

export interface FeatureSection {
  title: string;
  description?: string;
  standards?: SafetyStandard[];
  items?: string[];
}

export interface FeaturesConfig {
  safety: FeatureSection;
  convenience: FeatureSection;
  comfort: FeatureSection;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  product: string;
  verified: boolean;
}

export interface PaymentInfo {
  bankName: string;
  bankAddress: string;
  routingNumber: string;
  swiftCode: string;
  accountNumber: string;
  accountType: string;
  beneficiaryName: string;
}

export interface CheckoutConfig {
  title: string;
  billingSection: {
    title: string;
    submitButtonText: string;
  };
  orderSummary: {
    title: string;
    totalLabel: string;
  };
  contactDialog: {
    title: string;
    description: string;
    paymentDeclaration: {
      title: string;
      content: string;
    };
    buttons: {
      cancel: string;
      confirm: string;
    };
  };
  paymentInfo: PaymentInfo;
  messages: {
    success: string;
    emptyCart: string;
  };
}

export interface SiteConfig {
  seo: SEOConfig;
  hero: HeroConfig;
  navigation: NavigationConfig;
  footer: FooterConfig;
  aboutUs: AboutUsConfig;
  contact: ContactConfig;
  brand: BrandConfig;
  categories: Category[];
  products: Product[];
  features: FeaturesConfig;
  testimonials: Testimonial[];
  checkout: CheckoutConfig;
  lastUpdated: string;
}
