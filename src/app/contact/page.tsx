import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig } from '@/config/site';
import {
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Users,
} from 'lucide-react';

const { contact } = siteConfig;

export default function ContactPage() {
  return (
    <div className="min-h-screen px-4 md:px-0">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              Get in Touch
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {contact.title}
            </h1>
            <p className="text-xl text-muted-foreground">{contact.subtitle}</p>
            <p className="text-lg text-muted-foreground">
              {contact.description}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{contact.info.headquarters.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {contact.info.headquarters.address}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Visit us at our headquarters for product demonstrations and
                  consultations
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{contact.info.phone.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg">
                  {contact.info.phone.number}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {contact.info.phone.hours}
                </p>
                <div className="mt-3 flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Available Monday to Friday</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{contact.info.email.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg">
                  {contact.info.email.address}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {contact.info.email.response}
                </p>
                <Button variant="outline" size="sm" className="mt-3" asChild>
                  <a href={`mailto:${contact.info.email.address}`}>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{contact.info?.support.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg">
                  {contact.info.support.address}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {contact.info.support.response}
                </p>
                <Button variant="outline" size="sm" className="mt-3" asChild>
                  <a href={`mailto:${contact.info.support.address}`}>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Amazon Store Link */}
          {contact.info.store && (
            <div className="mt-8 text-center">
              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <ExternalLink className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>{contact.info.store.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {contact.info.store.description}
                  </p>
                  <Button asChild>
                    <a
                      href={contact.info.store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Visit Amazon Store
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold mb-6">{contact.form.title}</h2>
              <p className="text-muted-foreground mb-8">
                Have a question about our products or need assistance? Fill out
                the form below and our team will get back to you within 24
                hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MessageSquare className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Product Support</h3>
                    <p className="text-muted-foreground text-sm">
                      Get help with product selection, assembly instructions,
                      and troubleshooting
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Globe className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      International Shipping
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Questions about shipping to your country and delivery
                      times
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Users className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      Partnership Opportunities
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Interested in becoming a retailer or distributor?
                      Let&apos;s talk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="What is this regarding?"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      className="min-h-[120px]"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about our products and services
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  What is your warranty policy?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All INPUSLIN products come with a 2-year manufacturer warranty
                  covering defects in materials and workmanship. We also offer
                  extended warranty options.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Do you ship internationally?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yes, we ship to over 50 countries worldwide. Shipping costs
                  and delivery times vary by location. Contact us for specific
                  shipping information to your country.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  How do I assemble my stroller?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Each stroller comes with detailed assembly instructions and QR
                  codes linking to video tutorials. Most strollers can be
                  assembled in under 30 minutes without tools.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  What safety standards do you meet?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our products meet ASTM, CPSC, and EN safety standards. All
                  strollers undergo rigorous testing for safety, durability, and
                  performance before release.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Support */}
      {/* <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold">Need Immediate Assistance?</h2>
            <p className="text-muted-foreground">
              Our customer support team is ready to help you with any questions
              or concerns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                <MessageSquare className="h-4 w-4 mr-2" />
                Live Chat
              </Button>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}
