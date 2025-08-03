'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { products } from '@/config/products';
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use, useState } from 'react';

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.type === product.type)
    .slice(0, 4);

  const handleAddToCart = () => {
    // Handle add to cart logic
    console.log('Added to cart:', {
      product: product.id,
      quantity,
      color: selectedColor,
    });
  };

  const handleBuyNow = () => {
    // Handle buy now logic
    console.log('Buy now:', {
      product: product.id,
      quantity,
      color: selectedColor,
    });
  };

  return (
    <div className="container py-8 px-4 md:px-0">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{product.name}</span>
        </div>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg border">
            <img
              src={product.images[selectedImage]}
              alt={`${product.name} - Image ${selectedImage + 1}`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-muted'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary">{product.type}</Badge>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-current text-red-500' : ''}`}
                  />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-current text-yellow-500'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm font-medium text-green-600">
                {product.salesCount.toLocaleString()} sold
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
              {product.originalPrice > product.price && (
                <Badge variant="destructive">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Age Range: {product.ageRange} • Weight: {product.weight}
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">
                  {product.salesCount.toLocaleString()}
                </span>
                <span className="text-muted-foreground">sold</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Stock Status */}
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-green-600">In Stock</span>
          </div>

          {/* Color Selection */}
          {product.colors.length > 0 && (
            <div className="space-y-3">
              <Label className="text-sm font-medium">Color</Label>
              <div className="flex space-x-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-md border px-3 py-2 text-sm ${
                      selectedColor === color
                        ? 'border-primary bg-primary/10'
                        : 'border-muted hover:border-primary/50'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Quantity</Label>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button onClick={handleAddToCart} className="w-full" size="lg">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
            <Button
              onClick={handleBuyNow}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Buy Now
            </Button>
          </div>

          {/* Features */}
          {product.features.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold">Key Features</h3>
              <div className="flex flex-wrap gap-2">
                {product.features.map((feature, index) => (
                  <Badge key={index} variant="outline">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Trust Signals */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center">
              <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Free Shipping</p>
              <p className="text-xs text-muted-foreground">Orders over $100</p>
            </div>
            <div className="text-center">
              <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">2-Year Warranty</p>
              <p className="text-xs text-muted-foreground">Full coverage</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Easy Returns</p>
              <p className="text-xs text-muted-foreground">30-day policy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="mt-12">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specifications">Specifications</TabsTrigger>
          <TabsTrigger value="safety">Safety</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <p>{product.description}</p>
              <p className="mt-4">
                Our {product.type} is designed with modern parents in mind,
                combining safety, comfort, and convenience in one premium
                package. Every component has been carefully engineered to meet
                the highest standards while providing exceptional value for your
                family.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-2">Dimensions</h4>
                  <div className="text-sm space-y-1">
                    <p>
                      <span className="text-muted-foreground">Folded:</span>{' '}
                      {product.dimensions.folded}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Unfolded:</span>{' '}
                      {product.dimensions.unfolded}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Details</h4>
                  <div className="text-sm space-y-1">
                    <p>
                      <span className="text-muted-foreground">Weight:</span>{' '}
                      {product.weight}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Age Range:</span>{' '}
                      {product.ageRange}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Material:</span>{' '}
                      {product.material}
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <h4 className="font-medium mb-2">Available Colors</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <Badge key={color} variant="outline">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Safety Standards & Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  This product meets or exceeds all applicable safety standards:
                </p>
                <div className="grid gap-3">
                  {product.safetyStandards.map((standard) => (
                    <div key={standard} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium">{standard}</span>
                    </div>
                  ))}
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium mb-2">Warranty</h4>
                  <p className="text-sm text-muted-foreground">
                    {product.warranty}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Reviews</CardTitle>
              <CardDescription>
                Based on {product.reviewCount} verified purchases
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Review Summary */}
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold">{product.rating}</div>
                    <div className="flex items-center justify-center mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-current text-yellow-500'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {product.reviewCount} reviews
                    </div>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      // More realistic distribution based on product rating
                      let count;
                      const totalReviews = product.reviewCount;

                      if (product.rating >= 4.5) {
                        // High-rated product distribution
                        const distribution = [0.6, 0.25, 0.1, 0.03, 0.02];
                        count = Math.floor(
                          totalReviews * distribution[5 - rating],
                        );
                      } else if (product.rating >= 4.0) {
                        // Good-rated product distribution
                        const distribution = [0.45, 0.35, 0.15, 0.03, 0.02];
                        count = Math.floor(
                          totalReviews * distribution[5 - rating],
                        );
                      } else {
                        // Average-rated product distribution
                        const distribution = [0.3, 0.3, 0.25, 0.1, 0.05];
                        count = Math.floor(
                          totalReviews * distribution[5 - rating],
                        );
                      }

                      const percentage = (count / totalReviews) * 100;
                      return (
                        <div
                          key={rating}
                          className="flex items-center space-x-2 text-sm"
                        >
                          <span className="w-3">{rating}</span>
                          <Star className="h-3 w-3 fill-current text-yellow-500" />
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-yellow-500 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="w-8 text-muted-foreground">
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Separator />

                {/* Sample Reviews */}
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="font-medium">Sarah M.</div>
                        <Badge variant="outline" className="text-xs">
                          Verified Purchase
                        </Badge>
                      </div>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-current text-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Absolutely love this stroller! Easy to fold, lightweight
                      yet sturdy. My baby seems very comfortable in it. The
                      storage basket is spacious and the maneuverability is
                      excellent. Highly recommend!
                    </p>
                    <div className="text-xs text-muted-foreground">
                      Purchased 2 months ago • Color: Gray
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="font-medium">Mike R.</div>
                        <Badge variant="outline" className="text-xs">
                          Verified Purchase
                        </Badge>
                      </div>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < 4
                                ? 'fill-current text-yellow-500'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Great build quality and the safety features give me peace
                      of mind. The only minor issue is that it&apos;s a bit
                      heavy when fully loaded, but overall very satisfied with
                      this purchase.
                    </p>
                    <div className="text-xs text-muted-foreground">
                      Purchased 1 month ago • Color: Black
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="font-medium">Jennifer L.</div>
                        <Badge variant="outline" className="text-xs">
                          Verified Purchase
                        </Badge>
                      </div>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-current text-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Perfect for our daily walks and travels. The compact fold
                      makes it easy to fit in our car trunk. The adjustable
                      features grow with our baby. Excellent value for money!
                    </p>
                    <div className="text-xs text-muted-foreground">
                      Purchased 3 weeks ago • Color: Navy
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight mb-6">
            Related Products
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="group overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={relatedProduct.images[0]}
                    alt={relatedProduct.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader className="space-y-2">
                  <CardTitle className="line-clamp-2 text-sm leading-tight">
                    {relatedProduct.name}
                  </CardTitle>
                  <div className="flex items-center justify-between">
                    <span className="font-bold">${relatedProduct.price}</span>
                    <Button size="sm" asChild>
                      <Link href={`/products/${relatedProduct.id}`}>View</Link>
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
