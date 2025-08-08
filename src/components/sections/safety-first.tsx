'use client';

import { Badge } from '@/components/ui/badge';
import { Award, CheckCircle, FileCheck, Shield } from 'lucide-react';
import React from 'react';

export function SafetyFirst() {
  const certifications = [
    {
      name: 'JPMA',
      description: 'Juvenile Products Manufacturers Association Certified',
      icon: Award,
    },
    {
      name: 'ASTM F833',
      description:
        'Standard Consumer Safety Specification for Carriages and Strollers',
      icon: Shield,
    },
    {
      name: 'CPSC',
      description: 'Consumer Product Safety Commission Approved',
      icon: CheckCircle,
    },
    {
      name: 'EN 1888',
      description: 'European Standard for Child Use and Care Articles',
      icon: FileCheck,
    },
  ];

  const safetyFeatures = [
    {
      title: '5-Point Safety Harness',
      description: 'Secure harness system keeps your child safely in place',
    },
    {
      title: 'Reliable Brake System',
      description: 'Easy-to-use brakes for secure parking on any surface',
    },
    {
      title: 'Stability Testing',
      description: 'Rigorous testing ensures stability in all conditions',
    },
    {
      title: 'Non-Toxic Materials',
      description:
        'All materials are tested for safety and free from harmful chemicals',
    },
    {
      title: 'Smooth Maneuverability',
      description: 'Precision-engineered wheels for safe and smooth rides',
    },
    {
      title: 'Impact Protection',
      description: 'Reinforced frame design protects against impacts',
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Safety First
          </Badge>
          <h2 className="text-3xl font-bold mb-4">
            Uncompromising Safety Standards
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Your child's safety is our top priority. Every INPUSLIN stroller
            meets and exceeds international safety standards, giving you peace
            of mind with every journey.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Safety Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-background rounded-lg p-6 text-center border hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <cert.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">{cert.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Features */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8">
            Safety Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="flex gap-4 p-4 rounded-lg bg-background border"
              >
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Statement */}
        <div className="text-center mt-16 p-8 bg-primary/5 rounded-2xl border border-primary/10">
          <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-4">100 Years of Trust</h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            With a century of experience in baby product safety, INPUSLIN has
            earned the trust of millions of families worldwide. Our commitment
            to safety innovation continues with every product we create.
          </p>
        </div>
      </div>
    </section>
  );
}
