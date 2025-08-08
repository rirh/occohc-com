export interface Product {
  id: number;
  name: string;
  type: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  colors: string[];
  features: string[];
  ageRange: string;
  images: string[];
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  weight: string;
  dimensions: {
    folded: string;
    unfolded: string;
  };
  material: string;
  safetyStandards: string[];
  warranty: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Brand {
  name: string;
  description: string;
  founded: string;
  headquarters: string;
  certifications: string[];
}

export interface ProductsResponse {
  brand: Brand;
  categories: Category[];
  products: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages?: number;
    lastUpdated: string;
  };
}

export interface ProductFilters {
  category?: string;
  featured?: boolean;
  priceRange?: [number, number];
  inStock?: boolean;
  rating?: number;
}
