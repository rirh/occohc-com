import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { products } from '@/config/products';
import { siteConfig } from '@/config/site';
import {
  ArrowRight,
  Award,
  ChevronRight,
  Shield,
  Star,
  Truck,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured);
  const { hero, features, testimonials } = siteConfig;

  return (
    <div className="flex flex-col px-4 md:px-0">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-12  md:py-24 lg:py-32">
        <div className="container relative">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  Since 2018 • Premium Quality
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  {hero.title}
                </h1>
                <p className="text-lg text-muted-foreground md:text-xl">
                  {hero.subtitle}
                </p>
                <p className="text-muted-foreground">{hero.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-3">
                {hero.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="group">
                  <Link href={hero.ctaLink}>
                    {hero.ctaText}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl bg-muted lg:aspect-[4/4] border shadow-lg">
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  {/* Placeholder for hero image */}
                  <img src={hero.image} alt="" className="h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Discover our most popular baby strollers trusted by thousands of
              families
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden pt-0 ">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{product.type}</Badge>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-3 w-3 fill-current text-yellow-500" />
                      <span>{product.rating}</span>
                      <span className="text-muted-foreground">
                        ({product.reviewCount})
                      </span>
                    </div>
                  </div>
                  <CardTitle className="line-clamp-2 text-base leading-tight">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold">
                          ${product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {product.ageRange} •{' '}
                        {product.salesCount.toLocaleString()} sold
                      </p>
                    </div>
                    <Button size="sm" asChild className="group">
                      <Link href={`/products/${product.id}`}>
                        View
                        <ChevronRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-12 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Why Choose INPUSLIN
            </h2>
            <p className="text-muted-foreground">
              Experience the perfect combination of safety, comfort, and
              convenience
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{features.safety.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  {features.safety.description}
                </CardDescription>
                <div className="mt-4 space-y-2">
                  {features.safety.standards?.map((standard, index) => (
                    <div key={index} className="text-sm">
                      <span className="font-medium">{standard.name}:</span>{' '}
                      <span className="text-muted-foreground">
                        {standard.description}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{features.convenience.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {features.convenience.items?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-sm"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{features.comfort.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {features.comfort.items?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-sm"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12  md:px-0 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              What Parents Say
            </h2>
            <p className="text-muted-foreground">
              Trusted by thousands of families worldwide
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        {testimonial.name}
                      </CardTitle>
                      <CardDescription>{testimonial.location}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? 'fill-current text-yellow-500'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <blockquote className="text-sm italic">
                    &ldquo;{testimonial.comment}&rdquo;
                  </blockquote>
                  <div className="mt-4 flex items-center justify-between">
                    <Badge variant="outline">{testimonial.product}</Badge>
                    {testimonial.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Verified Purchase
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-12 md:py-24 px-4 md:px-0">
        <div className="container text-center text-primary-foreground">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Ready to Find Your Perfect Stroller?
            </h2>
            <p className="text-primary-foreground/80 md:text-lg">
              Join thousands of happy families who trust INPUSLIN for their
              baby&apos;s safety and comfort
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/products">Shop Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact" className="text-black">
                  Get Expert Advice
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
