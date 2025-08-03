import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/config/site';
import {
  Award,
  CheckCircle,
  Globe,
  Handshake,
  Heart,
  Lightbulb,
  Shield,
  Star,
  Target,
  Users,
} from 'lucide-react';

const { aboutUs } = siteConfig;

export default function AboutPage() {
  return (
    <div className=" container mx-auto px-4 box-border">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              About INPUSLIN
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {aboutUs.title}
            </h1>
            <p className="text-xl text-muted-foreground">{aboutUs.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">{aboutUs.story.title}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{aboutUs.story.content}</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <img
                  src="/products/1/1.jpg"
                  alt="INPUSLIN Story"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-background border rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span className="font-semibold">6+ Years</span>
                </div>
                <p className="text-sm text-muted-foreground">of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Foundation</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at INPUSLIN
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{aboutUs.mission}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Lightbulb className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{aboutUs.vision}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Values</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {aboutUs.values.map((value, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {value.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Achievements</h2>
            <p className="text-muted-foreground">
              Milestones that showcase our commitment to excellence
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutUs.achievements.map((achievement, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2 text-2xl">
                    {achievement.number}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <img
                  src="/products/5/1.jpg"
                  alt="INPUSLIN Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose INPUSLIN?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Shield className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Safety First</h3>
                    <p className="text-muted-foreground">
                      Every product undergoes rigorous safety testing and meets
                      international standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Users className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Family-Focused</h3>
                    <p className="text-muted-foreground">
                      Designed by parents, for parents. We understand what
                      families need.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Globe className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Global Reach</h3>
                    <p className="text-muted-foreground">
                      Trusted by families worldwide with distribution in over 50
                      countries.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Handshake className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Customer Support</h3>
                    <p className="text-muted-foreground">
                      Dedicated support team ready to help you every step of the
                      way.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold">
              Ready to Experience INPUSLIN?
            </h2>
            <p className="text-muted-foreground">
              Join thousands of families who trust INPUSLIN for their daily
              adventures
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Shop Now
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
