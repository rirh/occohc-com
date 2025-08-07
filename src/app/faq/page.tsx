'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Baby,
  CreditCard,
  HelpCircle,
  Search,
  Shield,
  ShoppingCart,
  Truck,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      id: 'general',
      title: 'General Questions',
      icon: <HelpCircle className="w-5 h-5" />,
      questions: [
        {
          question:
            'What makes INPUSLIN strollers different from other brands?',
          answer:
            'INPUSLIN strollers are designed with 100 years of expertise, focusing on safety, comfort, and convenience. All our products meet or exceed international safety standards including ASTM F833, CPSC, and EN 1888. We use premium materials like high-quality aluminum alloy frames and provide comprehensive 2-year warranties.',
        },
        {
          question: 'What age range are INPUSLIN strollers suitable for?',
          answer:
            'Our strollers are designed for children from birth (0 months) up to 48 months, with a maximum weight capacity of 50 lbs. Different models offer various configurations including newborn-compatible positions and toddler-friendly features.',
        },
        {
          question: 'Where are INPUSLIN strollers manufactured?',
          answer:
            'INPUSLIN strollers are manufactured in certified facilities that meet international quality standards. All products undergo rigorous quality control testing before shipping to ensure they meet our high safety and quality standards.',
        },
        {
          question: 'Are INPUSLIN strollers available in stores?',
          answer:
            'Currently, INPUSLIN strollers are primarily available through our official Amazon store and select authorized retailers. This allows us to maintain quality control and provide competitive pricing directly to customers.',
        },
      ],
    },
    {
      id: 'safety',
      title: 'Safety & Standards',
      icon: <Shield className="w-5 h-5" />,
      questions: [
        {
          question: 'What safety certifications do INPUSLIN strollers have?',
          answer:
            'All INPUSLIN strollers are certified to meet ASTM F833 (American safety standards), CPSC (Consumer Product Safety Commission), EN 1888 (European standards), and JPMA (Juvenile Products Manufacturers Association) requirements.',
        },
        {
          question: 'How do I know if my stroller is safe to use?',
          answer:
            'Before each use, check that all locks are engaged, wheels are secure, brakes function properly, and the safety harness operates correctly. Regular maintenance checks as outlined in our user guide will ensure continued safe operation.',
        },
        {
          question: 'What is the weight limit for INPUSLIN strollers?',
          answer:
            'The maximum weight capacity is 50 lbs for the child, plus up to 10 lbs in the storage basket. Exceeding these limits can compromise safety and void the warranty.',
        },
        {
          question: 'Are the materials used safe for babies?',
          answer:
            'Yes, all materials used in INPUSLIN strollers are baby-safe and non-toxic. Fabrics are tested for harmful substances and the aluminum alloy frame is lead-free and safe for children.',
        },
      ],
    },
    {
      id: 'features',
      title: 'Product Features',
      icon: <Baby className="w-5 h-5" />,
      questions: [
        {
          question: 'Can I use the stroller from birth?',
          answer:
            'Yes, our convertible strollers can be used from birth when the seat is in the fully reclined position. Some models also include a newborn insert for extra comfort and support for very young babies.',
        },
        {
          question: 'How easy is it to fold the stroller?',
          answer:
            'INPUSLIN strollers feature a one-handed folding mechanism that allows for quick and easy folding. The process typically takes just seconds and the stroller will automatically lock in the folded position.',
        },
        {
          question: 'Are the wheels suitable for different terrains?',
          answer:
            'Our strollers come with all-terrain wheels that can handle various surfaces including sidewalks, grass, gravel, and light off-road conditions. The front wheels swivel for easy maneuvering and can be locked for stability on rough terrain.',
        },
        {
          question: 'How much storage space is available?',
          answer:
            'Most INPUSLIN strollers feature a large under-seat storage basket that can hold up to 10 lbs of items, plus additional storage pockets on the back of the seat and in the canopy for smaller items.',
        },
        {
          question: 'Can the seat face both directions?',
          answer:
            'Select INPUSLIN models feature reversible seats that can face both forward (for older babies to explore) and rearward (for younger babies to maintain eye contact with parents). Check your specific model specifications for this feature.',
        },
      ],
    },
    {
      id: 'maintenance',
      title: 'Care & Maintenance',
      icon: <Wrench className="w-5 h-5" />,
      questions: [
        {
          question: 'How do I clean my INPUSLIN stroller?',
          answer:
            'The frame can be wiped down with a damp cloth and mild soap. Fabric components are removable and machine washable on a gentle cycle with cold water. Air dry all components before reassembling. Detailed cleaning instructions are provided in the user manual.',
        },
        {
          question: 'How often should I perform maintenance?',
          answer:
            'Perform a basic safety check before each use. Deep cleaning and maintenance should be done monthly, including checking wheel bearings, brake function, and fabric condition. Lubricate moving parts every 6 months.',
        },
        {
          question: 'What should I do if a wheel gets stuck?',
          answer:
            'First, check for debris around the wheel and axle. Clean any hair, string, or dirt that may be wrapped around the wheel. If the problem persists, the wheel bearing may need lubrication or replacement - contact customer support for assistance.',
        },
        {
          question: 'Can I replace parts if they wear out?',
          answer:
            'Yes, many components including wheels, fabric parts, and hardware are available as replacement parts. Contact our customer service team with your model number and the specific part needed for ordering information.',
        },
      ],
    },
    {
      id: 'shipping',
      title: 'Shipping & Delivery',
      icon: <Truck className="w-5 h-5" />,
      questions: [
        {
          question: 'How long does shipping take?',
          answer:
            'Standard shipping typically takes 3-7 business days within the continental United States. Expedited shipping options are available for faster delivery. You will receive a tracking number once your order ships.',
        },
        {
          question: 'Do you ship internationally?',
          answer:
            'Currently, we primarily ship within the United States through our Amazon store. For international shipping inquiries, please contact our customer service team for assistance.',
        },
        {
          question: 'What if my stroller arrives damaged?',
          answer:
            'If your stroller arrives damaged, please contact us immediately with photos of the damage and your order information. We will arrange for a replacement or repair at no cost to you.',
        },
        {
          question: 'Can I track my order?',
          answer:
            "Yes, once your order ships you will receive a tracking number via email. You can use this to monitor your package's progress through the carrier's website.",
        },
      ],
    },
    {
      id: 'warranty',
      title: 'Warranty & Returns',
      icon: <CreditCard className="w-5 h-5" />,
      questions: [
        {
          question: 'What does the warranty cover?',
          answer:
            'Our 2-year warranty covers manufacturing defects and material failures under normal use. This includes frame, wheels, folding mechanisms, brakes, and safety harness components. Normal wear and tear, misuse, and accidents are not covered.',
        },
        {
          question: 'How do I file a warranty claim?',
          answer:
            'Contact our customer support team with your order information, photos of the issue, and a description of the problem. We will review your claim and provide repair or replacement options within 24 hours.',
        },
        {
          question: 'What is your return policy?',
          answer:
            'We offer a 30-day return policy for unused items in original packaging. Custom or personalized items may not be returnable. Return shipping costs are the responsibility of the customer unless the item was defective.',
        },
        {
          question: 'How long does warranty service take?',
          answer:
            'Most warranty claims are processed within 24 hours of submission. Repair or replacement typically takes 5-7 business days from approval. We strive to get you back to using your stroller as quickly as possible.',
        },
      ],
    },
  ];

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="container mx-auto px-4 box-border">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              Frequently Asked Questions
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              How Can We Help You?
            </h1>
            <p className="text-xl text-muted-foreground">
              Find answers to common questions about INPUSLIN strollers, safety,
              and support
            </p>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="py-8">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {faqCategories.map((category) => (
              <Card
                key={category.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {category.icon}
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {category.questions.length} questions
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Content */}
          <div className="max-w-4xl mx-auto space-y-8">
            {filteredCategories.map((category) => (
              <div key={category.id}>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  {category.icon}
                  {category.title}
                </h2>

                <Accordion type="single" collapsible className="space-y-2">
                  {category.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${category.id}-${index}`}
                      className="border rounded-lg px-4"
                    >
                      <AccordionTrigger className="text-left hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          {filteredCategories.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No results found</h3>
              <p className="text-muted-foreground mb-4">
                We couldn't find any questions matching "{searchTerm}"
              </p>
              <Button variant="outline" onClick={() => setSearchTerm('')}>
                Clear search
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-muted-foreground mb-8">
              Can't find the answer you're looking for? Our customer support
              team is here to help you with any questions about your INPUSLIN
              stroller.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h3 className="font-medium mb-2">Contact Support</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get personalized help from our support team
                    </p>
                    <Button size="sm">Contact Us</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="w-6 h-6" />
                    </div>
                    <h3 className="font-medium mb-2">Visit Our Store</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Browse our full collection on Amazon
                    </p>
                    <Button size="sm" variant="outline">
                      Shop Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
