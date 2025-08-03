import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertTriangle,
  Award,
  CheckCircle,
  FileText,
  Globe,
  Shield,
  Star,
  Target,
  Users,
} from 'lucide-react';

const safetyStandards = {
  title: 'Safety Standards',
  subtitle: "Your Baby's Safety is Our Priority",
  description:
    'INPUSLIN products meet and exceed international safety standards, ensuring the highest level of protection for your precious cargo.',

  certifications: [
    {
      name: 'ASTM F833',
      description:
        'Standard Consumer Safety Specification for Carriages and Strollers',
      authority: 'ASTM International',
      logo: '/images/astm-logo.png',
      year: '2023',
    },
    {
      name: 'CPSC 16 CFR 1227',
      description: 'Safety Standard for Carriages and Strollers',
      authority: 'U.S. Consumer Product Safety Commission',
      logo: '/images/cpsc-logo.png',
      year: '2023',
    },
    {
      name: 'EN 1888',
      description:
        'European Standard for Child Use and Care Articles - Wheeled Child Conveyances',
      authority: 'European Committee for Standardization',
      logo: '/images/en-logo.png',
      year: '2023',
    },
    {
      name: 'ISO 9001',
      description: 'Quality Management Systems Requirements',
      authority: 'International Organization for Standardization',
      logo: '/images/iso-logo.png',
      year: '2023',
    },
  ],

  testingProcedures: [
    {
      title: 'Structural Integrity Testing',
      description:
        'Rigorous testing of frame strength and durability under various stress conditions',
      icon: 'shield',
    },
    {
      title: 'Brake System Testing',
      description:
        'Comprehensive testing of parking brakes and wheel locks for reliability',
      icon: 'target',
    },
    {
      title: 'Stability Testing',
      description:
        'Testing stroller stability with maximum weight loads and various terrains',
      icon: 'users',
    },
    {
      title: 'Restraint System Testing',
      description:
        'Testing of harness systems and safety straps for child security',
      icon: 'alert-triangle',
    },
    {
      title: 'Material Safety Testing',
      description:
        'Testing all materials for harmful substances and chemical safety',
      icon: 'file-text',
    },
    {
      title: 'Age Appropriateness Testing',
      description:
        'Ensuring products are suitable for specific age ranges and weight limits',
      icon: 'star',
    },
  ],

  safetyFeatures: [
    'Multi-point safety harness system',
    'Reliable parking brake mechanism',
    'Anti-tip design and stability control',
    'Smooth-edge construction',
    'Non-toxic materials and finishes',
    'Secure locking mechanisms',
    'Weather-resistant components',
    'Easy-to-clean surfaces',
  ],
};

export default function SafetyStandardsPage() {
  return (
    <div className="min-h-screen px-4 md:px-0">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              <Shield className="h-3 w-3 mr-1" />
              Safety & Quality
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {safetyStandards.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              {safetyStandards.subtitle}
            </p>
            <p className="text-lg text-muted-foreground">
              {safetyStandards.description}
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              International Certifications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our products are certified by leading international safety
              organizations
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {safetyStandards.certifications.map((cert, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{cert.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {cert.description}
                  </p>
                  <p className="text-xs font-medium">{cert.authority}</p>
                  <Badge variant="outline">{cert.year}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Procedures */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Comprehensive Testing Procedures
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every INPUSLIN product undergoes rigorous testing to ensure
              maximum safety
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {safetyStandards.testingProcedures.map((test, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {test.icon === 'shield' && (
                        <Shield className="h-5 w-5 text-primary" />
                      )}
                      {test.icon === 'target' && (
                        <Target className="h-5 w-5 text-primary" />
                      )}
                      {test.icon === 'users' && (
                        <Users className="h-5 w-5 text-primary" />
                      )}
                      {test.icon === 'alert-triangle' && (
                        <AlertTriangle className="h-5 w-5 text-primary" />
                      )}
                      {test.icon === 'file-text' && (
                        <FileText className="h-5 w-5 text-primary" />
                      )}
                      {test.icon === 'star' && (
                        <Star className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <CardTitle className="text-lg">{test.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{test.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Built-in Safety Features
              </h2>
              <p className="text-muted-foreground mb-8">
                Every INPUSLIN stroller comes equipped with multiple safety
                features designed to protect your child and give you peace of
                mind.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {safetyStandards.safetyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <img
                  src="/products/3/1.jpg"
                  alt="Safety Features"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm border rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  <span className="font-semibold text-sm">
                    Safety Certified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold">
              Our Quality Assurance Promise
            </h2>
            <p className="text-lg text-muted-foreground">
              We are committed to providing products that not only meet but
              exceed safety standards. Every INPUSLIN stroller undergoes
              multiple quality checks before reaching your family.
            </p>
            <div className="grid gap-6 sm:grid-cols-3 mt-12">
              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Global Standards</h3>
                <p className="text-sm text-muted-foreground">
                  Compliant with international safety regulations
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Certified Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Third-party tested and certified products
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Parent Approved</h3>
                <p className="text-sm text-muted-foreground">
                  Trusted by thousands of families worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold">Safety You Can Trust</h2>
            <p className="text-muted-foreground">
              Experience the peace of mind that comes with INPUSLIN&apos;s
              commitment to safety and quality
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Shop Safe Products
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Download Certificates
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
