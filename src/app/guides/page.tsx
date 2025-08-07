import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AlertTriangle,
  Baby,
  BookOpen,
  Car,
  Download,
  Home,
  Play,
  Settings,
  Shield,
  Wrench,
} from 'lucide-react';

export default function GuidesPage() {
  const guides = [
    {
      id: 'setup',
      title: 'Initial Setup & Assembly',
      icon: <Settings className="w-5 h-5" />,
      description:
        'Complete guide to assembling and setting up your INPUSLIN stroller',
      downloadUrl: '/guides/setup-guide.pdf',
      videoUrl: 'https://youtube.com/watch?v=setup-guide',
    },
    {
      id: 'safety',
      title: 'Safety Guidelines',
      icon: <Shield className="w-5 h-5" />,
      description:
        'Important safety information and best practices for stroller use',
      downloadUrl: '/guides/safety-guide.pdf',
      videoUrl: 'https://youtube.com/watch?v=safety-guide',
    },
    {
      id: 'maintenance',
      title: 'Care & Maintenance',
      icon: <Wrench className="w-5 h-5" />,
      description: 'How to clean, maintain, and store your stroller properly',
      downloadUrl: '/guides/maintenance-guide.pdf',
      videoUrl: 'https://youtube.com/watch?v=maintenance-guide',
    },
    {
      id: 'travel',
      title: 'Travel Tips',
      icon: <Car className="w-5 h-5" />,
      description:
        'Guidelines for traveling with your stroller on planes, trains, and cars',
      downloadUrl: '/guides/travel-guide.pdf',
      videoUrl: 'https://youtube.com/watch?v=travel-guide',
    },
  ];

  const quickTips = [
    {
      category: 'Daily Use',
      icon: <Home className="w-5 h-5" />,
      tips: [
        'Always engage the brake when the stroller is stationary',
        'Check the harness is properly secured before each use',
        'Ensure the stroller is fully opened and locked before placing your child',
        'Never exceed the maximum weight limit of 50 lbs',
      ],
    },
    {
      category: 'Baby Safety',
      icon: <Baby className="w-5 h-5" />,
      tips: [
        'Always use the 5-point safety harness',
        'Never leave your child unattended in the stroller',
        'Ensure your child is properly positioned in the seat',
        'Check that all safety features are working before each use',
      ],
    },
    {
      category: 'Maintenance',
      icon: <Wrench className="w-5 h-5" />,
      tips: [
        'Clean the frame with a damp cloth regularly',
        'Remove and wash fabric parts according to care instructions',
        'Check wheels and moving parts for wear monthly',
        'Lubricate wheel bearings every 6 months',
      ],
    },
  ];

  const troubleshooting = [
    {
      problem: "Stroller won't fold properly",
      solution:
        'Check if the safety lock is disengaged and ensure no items are blocking the folding mechanism. Clean any debris from the hinges.',
    },
    {
      problem: 'Wheels are squeaking',
      solution:
        'Apply a small amount of lubricant to the wheel bearings. If squeaking persists, contact customer support.',
    },
    {
      problem: 'Brake not engaging',
      solution:
        'Check for debris around the brake mechanism. Ensure the brake lever is fully depressed. Clean and adjust if necessary.',
    },
    {
      problem: 'Harness buckle stuck',
      solution:
        'Clean around the buckle mechanism with a damp cloth. Ensure no food or debris is blocking the release mechanism.',
    },
    {
      problem: "Canopy won't stay in position",
      solution:
        'Check the canopy joints for wear. Ensure the adjustment mechanism is properly engaged. Contact support if joints are damaged.',
    },
  ];

  return (
    <div className="container mx-auto px-4 box-border">
      {/* Hero Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-sm">
              User Guides
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Complete User Guides
            </h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about using your INPUSLIN stroller
              safely and effectively
            </p>
          </div>
        </div>
      </section>

      {/* Guide Categories */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <Card
                key={guide.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary">
                    {guide.icon}
                    <CardTitle className="text-lg">{guide.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {guide.description}
                  </p>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                    >
                      <Play className="w-4 h-4" />
                      Watch Video
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Quick Tips & Best Practices
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Essential tips to help you get the most out of your INPUSLIN
              stroller
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {quickTips.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {category.icon}
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.tips.map((tip, tipIndex) => (
                      <li
                        key={tipIndex}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Guides */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Detailed Guides</h2>
            <p className="text-muted-foreground">
              Step-by-step instructions for common tasks and procedures
            </p>
          </div>

          <Tabs defaultValue="assembly" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="assembly">Assembly</TabsTrigger>
              <TabsTrigger value="folding">Folding</TabsTrigger>
              <TabsTrigger value="cleaning">Cleaning</TabsTrigger>
              <TabsTrigger value="storage">Storage</TabsTrigger>
            </TabsList>

            <TabsContent value="assembly" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Stroller Assembly Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium">Unpack all components</h4>
                        <p className="text-sm text-muted-foreground">
                          Remove all packaging materials and check that all
                          parts are included according to the parts list.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium">Attach the wheels</h4>
                        <p className="text-sm text-muted-foreground">
                          Insert the rear wheels first, ensuring they click into
                          place. Then attach the front swivel wheels.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium">Install the seat unit</h4>
                        <p className="text-sm text-muted-foreground">
                          Position the seat unit on the frame and secure using
                          the locking mechanisms on both sides.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        4
                      </div>
                      <div>
                        <h4 className="font-medium">Attach the canopy</h4>
                        <p className="text-sm text-muted-foreground">
                          Connect the canopy to the seat unit by inserting the
                          mounting points and securing the clips.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        5
                      </div>
                      <div>
                        <h4 className="font-medium">Test all functions</h4>
                        <p className="text-sm text-muted-foreground">
                          Check folding mechanism, brakes, harness, and all
                          adjustment features before first use.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="folding" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>How to Fold Your Stroller</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium">Prepare the stroller</h4>
                        <p className="text-sm text-muted-foreground">
                          Remove your child and any items from the stroller.
                          Engage the brake.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium">Recline the seat</h4>
                        <p className="text-sm text-muted-foreground">
                          Fully recline the seat to the lowest position to make
                          folding easier.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium">Locate the fold trigger</h4>
                        <p className="text-sm text-muted-foreground">
                          Find the fold trigger located on the handlebar or
                          frame (varies by model).
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        4
                      </div>
                      <div>
                        <h4 className="font-medium">Activate the fold</h4>
                        <p className="text-sm text-muted-foreground">
                          Press the fold trigger while gently pulling the
                          handlebar forward until the stroller folds completely.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        5
                      </div>
                      <div>
                        <h4 className="font-medium">Secure the fold</h4>
                        <p className="text-sm text-muted-foreground">
                          Ensure the automatic fold lock engages to keep the
                          stroller securely folded for transport.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cleaning" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cleaning & Care Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-2">Frame & Hardware</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Wipe with a damp cloth and mild soap</li>
                        <li>• Dry thoroughly to prevent rust</li>
                        <li>• Use a soft brush for hard-to-reach areas</li>
                        <li>• Avoid harsh chemicals or abrasive cleaners</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Fabric Components</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Remove fabric parts according to instructions</li>
                        <li>• Machine wash on gentle cycle with cold water</li>
                        <li>
                          • Use mild detergent, no bleach or fabric softener
                        </li>
                        <li>• Air dry completely before reassembling</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">
                        Wheels & Moving Parts
                      </h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Remove wheels and clean separately</li>
                        <li>• Remove hair and debris from wheel axles</li>
                        <li>• Lubricate bearings every 6 months</li>
                        <li>• Check for wear and damage regularly</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="storage" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Storage Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Short-term Storage</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Fold the stroller and engage the fold lock</li>
                        <li>
                          • Store in a dry, cool place away from direct sunlight
                        </li>
                        <li>• Ensure all components are clean and dry</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Long-term Storage</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Clean thoroughly before storage</li>
                        <li>
                          • Remove batteries from any electronic components
                        </li>
                        <li>• Store in original packaging if available</li>
                        <li>
                          • Check and lubricate moving parts before next use
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Troubleshooting</h2>
            <p className="text-muted-foreground">
              Common issues and their solutions
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {troubleshooting.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-2">{item.problem}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">
              Still having issues? Our customer support team is here to help.
            </p>
            <Button>Contact Support</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
