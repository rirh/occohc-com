import { products } from './products';
import { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  seo: {
    title: 'INPUSLIN',
    description:
      "Discover INPUSLIN's premium baby strollers designed with 100 years of expertise. Shop convertible, travel, and lightweight strollers with superior safety standards and modern design.",
    keywords:
      'baby stroller, baby pram, convertible stroller, travel stroller, lightweight stroller, infant stroller, toddler stroller, INPUSLIN, baby gear, child safety',
    authors: [
      {
        name: 'INPUSLIN',
      },
    ],
    ogImage: '/images/og-image.jpg',
    favicon: '/favicon.ico',
    language: 'en-US',
  },
  hero: {
    title: 'Safe, Comfortable & Convenient Baby Strollers',
    subtitle:
      'INPUSLIN — Premium baby strollers designed for modern families with 100 years of expertise',
    description:
      'From newborns to toddlers, our versatile stroller collection grows with your baby every step of the way. Crafted with premium materials and advanced safety standards to provide the most caring protection for your little angel.',
    ctaText: 'Shop Now',
    ctaLink: '/products',
    image: '/products/4/1.jpg',
    features: [
      'ASTM & CPSC Safety Standards Compliant',
      'Lightweight & Portable Design',
      'Multi-Age Range (0-48 months)',
      'High-Quality Aluminum Alloy Frame',
    ],
  },
  navigation: {
    logo: {
      text: 'INPUSLIN',
      image: '/pwa-512x512.png',
      alt: 'INPUSLIN Logo',
    },
    mainMenu: [
      {
        label: 'Products',
        href: '/products',
      },
      {
        label: 'About Us',
        href: '/about',
      },
      {
        label: 'Safety Standards',
        href: '/safety',
      },
      {
        label: 'Contact',
        href: '/contact',
      },
    ],
    actionButton: {
      text: 'Shop Now',
      href: '/products',
      style: 'primary',
    },
  },
  footer: {
    companyInfo: {
      logo: '/pwa-512x512.png',
      description:
        'INPUSLIN is committed to providing safe, comfortable, and convenient baby stroller products for modern families. Each of our products integrates advanced design concepts with strict safety standards.',
      foundedYear: 2018,
      slogan: 'Safe Travel, Caring Protection',
    },
    links: {
      products: {
        title: 'Product Lines',
        items: [
          {
            label: '2-in-1 Convertible Strollers',
            href: '/products/1',
          },
          {
            label: '3-in-1 All-in-One Strollers',
            href: '/products/2',
          },
          {
            label: 'Lightweight Travel Strollers',
            href: '/products/3',
          },
          {
            label: 'Umbrella Strollers',
            href: '/products/4',
          },
        ],
      },
      support: {
        title: 'Customer Support',
        items: [
          {
            label: 'Product Warranty',
            href: '/warranty',
          },
          {
            label: 'User Guides',
            href: '/guides',
          },
          {
            label: 'FAQ',
            href: '/faq',
          },
          {
            label: 'Customer Service',
            href: '/support',
          },
        ],
      },
      company: {
        title: 'Company Info',
        items: [
          {
            label: 'About Us',
            href: '/about',
          },
          {
            label: 'Safety Certifications',
            href: '/safety',
          },
        ],
      },
      legal: {
        title: 'Legal Terms',
        items: [
          {
            label: 'Privacy Policy',
            href: '/privacy',
          },
          {
            label: 'Terms of Service',
            href: '/terms',
          },
          {
            label: 'Return Policy',
            href: '/returns',
          },
          {
            label: 'Shipping Info',
            href: '/shipping',
          },
        ],
      },
    },
    social: {
      title: 'Follow Us',
      platforms: [
        {
          name: 'Facebook',
          icon: 'facebook',
          url: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
        },
        {
          name: 'Instagram',
          icon: 'instagram',
          url: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
        },
        {
          name: 'Twitter',
          icon: 'twitter',
          url: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
        },
        {
          name: 'YouTube',
          icon: 'youtube',
          url: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
        },
      ],
    },
    contact: {
      title: 'Contact Info',
      company: 'CORELIFT INC',
      email: 'qishengchen11@gmail.com',
      supportEmail: 'lxqvrhmdex3951@outlook.com',
      phone: '+1 (209) 717-7456',
      address: '1416 Salem Ct, College Station, TX 77845, United States',
      amazonStore: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
    },
    newsletter: {
      title: 'Subscribe to Our Newsletter',
      description: 'Get the latest product information and parenting tips',
      placeholder: 'Enter your email address',
      buttonText: 'Subscribe',
    },
    copyright:
      '@ 2025 INPUSLIN. The trademarks INPUSLIN and the INPUSLIN design are registered with the Us Patent and Trademark Office. All Rights Reserved.',
    certifications: [
      {
        name: 'JPMA Certified',
        icon: '/images/cert-jpma.png',
      },
      {
        name: 'ASTM Standards',
        icon: '/images/cert-astm.png',
      },
      {
        name: 'CPSC Certified',
        icon: '/images/cert-cpsc.png',
      },
      {
        name: 'EN 1888 Standards',
        icon: '/images/cert-en1888.png',
      },
    ],
  },
  aboutUs: {
    title: 'About INPUSLIN',
    subtitle: 'Professional Baby Stroller Manufacturer',
    mission:
      'Our mission is to provide the safest and most comfortable baby travel solutions for every family',
    vision: "To become the world's most trusted baby stroller brand",
    story: {
      title: 'Our Story',
      content:
        "Since our establishment in 2018, INPUSLIN has always focused on the design and manufacturing of baby strollers. We understand every parent's emphasis on baby safety, so in the product development process, we always put safety first. Through continuous technological innovation and quality improvement, we have become the trusted choice of many families.",
    },
    values: [
      {
        title: 'Safety First',
        description:
          'Strictly follow international safety standards, every product undergoes rigorous testing',
        icon: 'shield',
      },
      {
        title: 'Innovative Design',
        description:
          'Combining modern technology with user-friendly design to enhance user experience',
        icon: 'lightbulb',
      },
      {
        title: 'Quality Assurance',
        description:
          'Using premium materials to ensure product durability and reliability',
        icon: 'award',
      },
      {
        title: 'Caring Service',
        description:
          'Providing comprehensive customer service and after-sales support',
        icon: 'heart',
      },
    ],
    team: {
      title: 'Professional Team',
      description:
        'We have an experienced design and engineering team dedicated to creating the finest baby stroller products',
    },
    achievements: [
      {
        number: '100000+',
        label: 'Satisfied Customers',
      },
      {
        number: '15+',
        label: 'Product Lines',
      },
      {
        number: '4',
        label: 'International Certifications',
      },
      {
        number: '2 Years',
        label: 'Warranty Period',
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'We Look Forward to Serving You',
    description:
      'If you have any questions about our products or need any assistance, please feel free to contact us. Our professional team will be happy to serve you.',
    info: {
      headquarters: {
        title: 'Headquarters',
        address: '1416 Salem Ct, College Station, TX 77845, United States',
        icon: 'map-pin',
      },
      phone: {
        title: 'Customer Service',
        number: '+1 (209) 717-7456',
        hours: 'Monday - Friday 9:00 AM - 6:00 PM',
        icon: 'phone',
      },
      email: {
        title: 'Order Inquiries',
        address: 'qishengchen11@gmail.com',
        response: 'Response within 24 hours',
        icon: 'mail',
      },
      support: {
        title: 'Customer Support',
        address: 'lxqvrhmdex3951@outlook.com',
        response: 'Response within 24 hours',
        icon: 'mail',
      },
      store: {
        title: 'Amazon Store',
        url: 'https://www.amazon.com/sp?seller=A2KOUZVC6Q59DF',
        description: 'Visit our official Amazon store',
        icon: 'external-link',
      },
    },
    form: {
      title: 'Send Message',
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Enter your name',
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          required: true,
          placeholder: 'Enter your email address',
        },
        {
          name: 'phone',
          label: 'Phone',
          type: 'tel',
          required: false,
          placeholder: 'Enter your phone number',
        },
        {
          name: 'subject',
          label: 'Subject',
          type: 'text',
          required: true,
          placeholder: 'Enter message subject',
        },
        {
          name: 'message',
          label: 'Message',
          type: 'textarea',
          required: true,
          placeholder: 'Please describe your question or need in detail',
        },
      ],
      submitText: 'Send Message',
      successMessage:
        'Thank you for your message, we will reply to you as soon as possible!',
      errorMessage: 'Failed to send, please try again later',
    },
    faq: {
      title: 'Frequently Asked Questions',
      questions: [
        {
          question: 'What is the warranty period for the strollers?',
          answer: 'All our products come with a 2-year manufacturer warranty.',
        },
        {
          question: 'How do I choose the right stroller model?',
          answer:
            "You can choose based on your baby's age, weight, and your usage needs. Our customer service team is also happy to provide professional advice.",
        },
        {
          question: 'Do the strollers meet safety standards?',
          answer:
            'Yes, all our products strictly comply with international safety standards such as ASTM F833, CPSC, and EN 1888.',
        },
      ],
    },
  },
  brand: {
    name: 'INPUSLIN',
    description:
      'Premium baby strollers designed for modern families, combining safety, comfort and convenience in every product.',
    founded: '2018',
    headquarters: 'California, USA',
    certifications: ['JPMA', 'ASTM', 'CPSC', 'EN 1888'],
  },
  categories: [
    {
      id: 'convertible',
      name: 'Convertible Strollers',
      description: 'Versatile strollers that grow with your child',
    },
    {
      id: 'travel',
      name: 'Travel Strollers',
      description: 'Lightweight and compact strollers perfect for travel',
    },
    {
      id: 'umbrella',
      name: 'Umbrella Strollers',
      description: 'Ultra-portable strollers for quick trips',
    },
    {
      id: 'specialty',
      name: 'Specialty Items',
      description: 'Unique and specialized stroller products',
    },
  ],
  products,
  features: {
    safety: {
      title: 'Safety Assurance',
      description:
        'Our products strictly follow international safety standards to provide the most comprehensive protection for your baby',
      standards: [
        {
          name: 'ASTM F833',
          description:
            'American Society for Testing and Materials baby stroller safety standards',
        },
        {
          name: 'CPSC',
          description: 'U.S. Consumer Product Safety Commission certification',
        },
        {
          name: 'EN 1888',
          description: 'European baby stroller safety standards',
        },
        {
          name: 'JPMA',
          description:
            'Juvenile Products Manufacturers Association certification',
        },
      ],
    },
    convenience: {
      title: 'Convenient Design',
      items: [
        'One-click folding system',
        'Lightweight and portable',
        'Large storage capacity',
        'Adjustable canopy',
        'Multi-position recline adjustment',
      ],
    },
    comfort: {
      title: 'Comfort Experience',
      items: [
        'Soft breathable seat',
        'Shock-absorbing wheel design',
        'Ergonomic handle',
        'Five-point safety harness',
        'Reversible seat direction',
      ],
    },
  },
  testimonials: [
    {
      id: 1,
      name: 'Sarah M.',
      location: 'California, USA',
      rating: 5,
      comment:
        "INPUSLIN's stroller quality is really excellent. The folding is very convenient and my baby sits comfortably. Most importantly, the safety is very high, which gives me great peace of mind.",
      product: '2-in-1 Convertible Stroller',
      verified: true,
    },
    {
      id: 2,
      name: 'David L.',
      location: 'New York, USA',
      rating: 5,
      comment:
        "Buying this 3-in-1 stroller was really worth it! We've been using it from newborn to now 2 years old, full-featured and great value for money.",
      product: '3-in-1 Convertible Stroller',
      verified: true,
    },
    {
      id: 3,
      name: 'Emily W.',
      location: 'Texas, USA',
      rating: 4,
      comment:
        "The lightweight stroller is perfect for taking baby out. After folding, it doesn't take up much space in the car, and it pushes very smoothly.",
      product: 'Lightweight Travel Stroller',
      verified: true,
    },
  ],
  checkout: {
    title: 'Checkout',
    billingSection: {
      title: 'Billing Information',
      submitButtonText: 'Place Order',
    },
    orderSummary: {
      title: 'Order Summary',
      totalLabel: 'Total',
    },
    contactDialog: {
      title: 'Contact for Payment',
      description:
        'Thank you for your order! To complete the payment, please contact us at:',
      paymentDeclaration: {
        title: 'Payment and Purchase Declaration',
        content:
          'To make a purchase and proceed with payment, please contact our customer service team by email, providing the product model you wish to purchase. We will offer personalized 1:1 assistance and provide you with the relevant payment instructions.',
      },
      buttons: {
        cancel: 'Cancel',
        confirm: "I'll Contact Support",
      },
    },
    paymentInfo: {
      bankName: 'Citibank',
      bankAddress: '111 Wall Street New York, NY 10043 USA',
      routingNumber: '031100209',
      swiftCode: 'CITIUS33',
      accountNumber: '70588110001288503',
      accountType: 'CHECKING',
      beneficiaryName: 'FARIZ ZEYNALOV',
    },
    messages: {
      success: 'Order request submitted successfully',
      emptyCart: 'Your cart is empty',
    },
  },
  lastUpdated: '2025-08-03T09:08:20Z',
};
