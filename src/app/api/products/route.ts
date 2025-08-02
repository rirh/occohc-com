import { unstable_cache } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

// Cache the products data for 1 hour
const getCachedProducts = unstable_cache(
  async () => {
    try {
      // In production, this would be from a database or external API
      // For now, we'll simulate the data structure
      const productsData = {
        brand: {
          name: 'INPUSLIN',
          description:
            'Premium baby strollers designed for modern families. Combining safety, comfort, and convenience in every product.',
          founded: '2018',
          headquarters: 'California, USA',
          certifications: ['JPMA', 'ASTM', 'CPSC', 'EN 1888'],
        },
        categories: [
          {
            id: 'convertible',
            name: 'Convertible Strollers',
            description: 'Versatile strollers that grow with your child',
          },
          {
            id: 'travel',
            name: 'Travel Strollers',
            description: 'Lightweight and compact strollers perfect for travel',
          },
          {
            id: 'umbrella',
            name: 'Umbrella Strollers',
            description: 'Ultra-portable strollers for quick trips',
          },
          {
            id: 'specialty',
            name: 'Specialty Items',
            description: 'Unique and specialized stroller products',
          },
        ],
        products: [
          {
            id: 1,
            name: 'INPUSLIN 2 in 1 Baby Stroller, Convertible Bassinet Pushchair for Infants and Newborns 0-36 Months',
            type: '2-in-1 Convertible Stroller',
            category: 'convertible',
            description:
              'Versatile 2-in-1 design that grows with your baby. Features a removable bassinet for newborns and converts to a regular stroller for toddlers. Suitable for babies 0-36 months.',
            price: 199.99,
            originalPrice: 239.99,
            colors: ['Gray'],
            features: [],
            ageRange: '0-36 months',
            images: [
              '/products/1/1.jpg',
              '/products/1/2.jpg',
              '/products/1/3.jpg',
              '/products/1/4.jpg',
            ],
            inStock: true,
            featured: true,
            rating: 4.6,
            reviewCount: 63,
            weight: '20-30 lbs',
            dimensions: {
              folded: '24" x 18" x 8"',
              unfolded: '45" x 24" x 42"',
            },
            material: 'High-grade aluminum alloy frame with premium fabric',
            safetyStandards: ['ASTM F833', 'CPSC', 'EN 1888'],
            warranty: '2 years manufacturer warranty',
          },
          // Add more products as needed
        ],
        meta: {
          total: 13,
          page: 1,
          limit: 10,
          lastUpdated: new Date().toISOString(),
        },
      };

      return productsData;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products');
    }
  },
  ['products'],
  {
    revalidate: 3600, // Cache for 1 hour
    tags: ['products'],
  },
);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit');
    const page = searchParams.get('page') || '1';

    const data = await getCachedProducts();

    let filteredProducts = data.products;

    // Filter by category
    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === category,
      );
    }

    // Filter by featured
    if (featured === 'true') {
      filteredProducts = filteredProducts.filter((product) => product.featured);
    }

    // Pagination
    const pageNumber = parseInt(page);
    const limitNumber = limit ? parseInt(limit) : 10;
    const startIndex = (pageNumber - 1) * limitNumber;
    const endIndex = startIndex + limitNumber;

    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const response = {
      ...data,
      products: paginatedProducts,
      meta: {
        ...data.meta,
        total: filteredProducts.length,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(filteredProducts.length / limitNumber),
      },
    };

    return NextResponse.json(response, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}

export async function HEAD(request: NextRequest) {
  return new Response(null, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
