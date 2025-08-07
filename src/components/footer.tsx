'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { siteConfig } from '@/config/site';
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
};

export function Footer() {
  const [email, setEmail] = useState('');
  const { footer } = siteConfig;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto py-12 md:py-16 px-4 md:px-0">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <img src={siteConfig.footer.companyInfo.logo} alt="" />
              </div>
              <span className="font-bold">{siteConfig.brand.name}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              {footer.companyInfo.description}
            </p>
            <p className="mt-2 text-sm font-medium text-primary">
              {footer.companyInfo.slogan}
            </p>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold">{footer.social.title}</h4>
              <div className="mt-3 flex space-x-3">
                {footer.social.platforms.map((platform) => {
                  const Icon =
                    socialIcons[platform.icon as keyof typeof socialIcons];
                  return (
                    <Link
                      key={platform.name}
                      href={platform.url}
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-muted transition-colors hover:bg-accent"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="sr-only">{platform.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-semibold">
              {footer.links.products.title}
            </h4>
            <ul className="mt-3 space-y-2">
              {footer.links.products.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-sm font-semibold">
              {footer.links.support.title}
            </h4>
            <ul className="mt-3 space-y-2">
              {footer.links.support.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold">
              {footer.links.company.title}
            </h4>
            <ul className="mt-3 space-y-2">
              {footer.links.company.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            {/* Newsletter */}
            <h4 className="text-sm font-semibold">{footer.newsletter.title}</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              {footer.newsletter.description}
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-3 flex space-x-2"
            >
              <Input
                type="email"
                placeholder={footer.newsletter.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                required
              />
              <Button type="submit" size="sm">
                {footer.newsletter.buttonText}
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold">{footer.contact.title}</h4>
              <div className="mt-3 space-y-2">
                <div className="text-sm font-medium text-foreground">
                  {footer.contact.company}
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <div>
                    <div>Order: {footer.contact.email}</div>
                    <div>Support: {footer.contact.supportEmail}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{footer.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{footer.contact.address}</span>
                </div>
                {footer.contact.amazonStore && (
                  <div className="mt-2">
                    <Link
                      href={footer.contact.amazonStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      Visit our Amazon Store →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          {/* Legal Links */}
          <div className="flex flex-wrap items-center space-x-4 text-sm text-muted-foreground">
            {footer.links.legal.items.map((item, index) => (
              <span key={item.href} className="flex items-center">
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
                {index < footer.links.legal.items.length - 1 && (
                  <Separator orientation="vertical" className="mx-2 h-4" />
                )}
              </span>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">{footer.copyright}</p>
        </div>

        {/* Certifications */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t pt-8">
          {footer.certifications.map((cert) => (
            <div key={cert.name} className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                <span className="text-xs font-semibold">
                  {cert.name.charAt(0)}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{cert.name}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
