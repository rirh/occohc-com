'use client';

import { Badge } from '@/components/ui/badge';
import { Award, Globe, Heart, Users } from 'lucide-react';
import React from 'react';

export function BrandStory() {
  const milestones = [
    {
      year: '1924',
      title: 'Founded',
      description: 'Started with a vision to create the safest baby products',
    },
    {
      year: '1950',
      title: 'Innovation',
      description: 'Introduced first lightweight aluminum frame stroller',
    },
    {
      year: '1995',
      title: 'Global Expansion',
      description: 'Expanded to serve families worldwide',
    },
    {
      year: '2024',
      title: '100 Years',
      description: 'Celebrating a century of safety and innovation',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Family First',
      description: 'Every product is designed with families in mind',
    },
    {
      icon: Award,
      title: 'Safety Excellence',
      description: 'Meeting and exceeding all international safety standards',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Listening to parents and improving continuously',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Serving families in over 50 countries worldwide',
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Our Story
          </Badge>
          <h2 className="text-3xl font-bold mb-4">
            Focus on Baby Strollers for 100 Years
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Since 1924, INPUSLIN has been dedicated to creating premium baby
            strollers that combine safety, comfort, and convenience. Our
            century-long commitment to excellence has made us a trusted choice
            for families worldwide.
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Our Journey
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="text-center relative">
                {index < milestones.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary/20 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">
                      {milestone.year.slice(-2)}
                    </span>
                  </div>
                  <h4 className="font-semibold text-lg mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8">
            Our Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
