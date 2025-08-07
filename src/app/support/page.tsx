import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig } from '@/config/site';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  ExternalLink,
  FileQuestion,
  Headphones,
  Mail,
  MessageSquare,
  Phone,
  ShoppingCart,
  Wrench,
} from 'lucide-react';

export default function SupportPage() {
  const supportOptions = [
    {
      id: 'general',
      title: 'General Inquiry',
      description: 'General questions about products or services',
      icon: <MessageSquare className="w-5 h-5" />,
      responseTime: '24 hours',
    },
    {
      id: 'technical',
      title: 'Technical Support',
      description: 'Help with assembly, usage, or troubleshooting',
      icon: <Wrench className="w-5 h-5" />,
      responseTime: '12 hours',
    },
    {
      id: 'warranty',
      title: 'Warranty Claim',
      description: 'Report defects or request warranty service',
      icon: <AlertCircle className="w-5 h-5" />,
      responseTime: '6 hours',
    },
    {
      id: 'order',
      title: 'Order Support',
      description: 'Questions about orders, shipping, or returns',
      icon: <ShoppingCart className="w-5 h-5" />,
      responseTime: '12 hours',
    },
  ];

  const contactMethods = [
    {
      method: 'Email Support',
      icon: <Mail className="w-6 h-6" />,
      primary: siteConfig.footer.contact.supportEmail,
      secondary: 'Response within 24 hours',
      description: 'Best for detailed questions and warranty claims',
      available: '24/7',
    },
    {
      method: 'Phone Support',
      icon: <Phone className="w-6 h-6" />,
      primary: siteConfig.footer.contact.phone,
      secondary: 'Monday - Friday, 9:00 AM - 6:00 PM PST',
      description: 'For urgent issues and immediate assistance',
      available: 'Business Hours',
    },
    {
      method: 'Order Inquiries',
      icon: <ShoppingCart className="w-6 h-6" />,
      primary: siteConfig.footer.contact.email,
      secondary: 'Order-related questions',
      description: 'For questions about your Amazon orders',
      available: '24/7',
    },
  ];

  const supportResources = [
    {
      title: 'User Guides',
      description:
        'Comprehensive guides for assembly, maintenance, and troubleshooting',
      link: '/guides',
      icon: <FileQuestion className="w-6 h-6" />,
    },
    {
      title: 'FAQ',
      description: 'Answers to the most commonly asked questions',
      link: '/faq',
      icon: <MessageSquare className="w-6 h-6" />,
    },
    {
      title: 'Warranty Information',
      description: 'Learn about our 2-year warranty and how to file claims',
      link: '/warranty',
      icon: <CheckCircle className="w-6 h-6" />,
    },
    {
      title: 'Amazon Store',
      description: 'Visit our official store for orders and reviews',
      link: siteConfig.footer.contact.amazonStore,
      icon: <ExternalLink className="w-6 h-6" />,
      external: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 box-border">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              Customer Support
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              We're Here to Help
            </h1>
            <p className="text-xl text-muted-foreground">
              Get expert support for your INPUSLIN stroller with our dedicated
              customer service team
            </p>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              How Can We Help You Today?
            </h2>
            <p className="text-muted-foreground">
              Choose the type of support you need for the fastest response
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {supportOptions.map((option) => (
              <Card
                key={option.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary">
                    {option.icon}
                    <CardTitle className="text-lg">{option.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    {option.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-green-500" />
                    <span className="text-green-600">
                      Response: {option.responseTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Contact Methods</h2>
            <p className="text-muted-foreground">
              Choose the best way to reach our support team
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {contactMethods.map((method, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {method.icon}
                    {method.method}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-lg">{method.primary}</p>
                      <p className="text-sm text-muted-foreground">
                        {method.secondary}
                      </p>
                    </div>
                    <p className="text-sm">{method.description}</p>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">
                        {method.available}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you as soon as
                possible
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Support Request Form</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="order">Order Number</Label>
                      <Input
                        id="order"
                        placeholder="Amazon order number (if applicable)"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Support Category *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="technical">
                          Technical Support
                        </SelectItem>
                        <SelectItem value="warranty">Warranty Claim</SelectItem>
                        <SelectItem value="order">Order Support</SelectItem>
                        <SelectItem value="return">
                          Returns & Exchanges
                        </SelectItem>
                        <SelectItem value="feedback">
                          Feedback & Suggestions
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="product">Product Model</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your stroller model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2in1-convertible">
                          2-in-1 Convertible Stroller
                        </SelectItem>
                        <SelectItem value="3in1-convertible">
                          3-in-1 Convertible Stroller
                        </SelectItem>
                        <SelectItem value="lightweight-travel">
                          Lightweight Travel Stroller
                        </SelectItem>
                        <SelectItem value="umbrella">
                          Umbrella Stroller
                        </SelectItem>
                        <SelectItem value="other">Other / Not Sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of your inquiry"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Please provide detailed information about your question or issue. Include any error messages, steps you've tried, and relevant details."
                      rows={6}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <p>* Required fields</p>
                      <p>
                        For warranty claims, please include photos of the issue
                        and your proof of purchase.
                      </p>
                    </div>

                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Self-Service Resources</h2>
            <p className="text-muted-foreground">
              Find quick answers and solutions in our comprehensive help center
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {supportResources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary">
                    {resource.icon}
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    {resource.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-2"
                    asChild
                  >
                    <a
                      href={resource.link}
                      target={resource.external ? '_blank' : undefined}
                      rel={
                        resource.external ? 'noopener noreferrer' : undefined
                      }
                    >
                      {resource.external ? 'Visit Store' : 'Learn More'}
                      {resource.external && (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Hours */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Support Hours</h2>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Phone Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-medium">9:00 AM - 6:00 PM PST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday - Sunday:</span>
                      <span className="text-muted-foreground">Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Available:</span>
                      <span className="font-medium">24/7</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Response Time:</span>
                      <span className="font-medium">Within 24 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                <Headphones className="w-5 h-5" />
                <span className="font-medium">Need Immediate Help?</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                For urgent safety concerns or immediate assistance, please call
                our phone support line during business hours.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
