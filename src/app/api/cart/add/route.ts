import { generateId } from '@/lib/auth';
import { DatabaseService } from '@/lib/database';
import {
  createApiResponse,
  createErrorResponse,
  requireAuth,
} from '@/lib/middleware';
import { AddToCartData } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

async function addToCartHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  try {
    const body: AddToCartData = await request.json();
    const { product_id, quantity } = body;

    // Validate input
    if (!product_id || !quantity || quantity <= 0) {
      return createErrorResponse('Valid product_id and quantity are required');
    }

    // Get database from environment - in Edge Runtime, DB is available in the global context
    const database = (globalThis as any).DB || (process.env as any).DB;

    if (!database) {
      return createErrorResponse(
        'Database not configured. Please set up Cloudflare D1 database.',
        500,
      );
    }

    const db = new DatabaseService(database);

    // Add item to cart
    const cartItem = await db.addToCart({
      id: generateId(),
      user_id: user.id,
      product_id,
      quantity,
    });

    return createApiResponse({
      item: cartItem,
      message: 'Item added to cart successfully',
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const POST = requireAuth(addToCartHandler);
