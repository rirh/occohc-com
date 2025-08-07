import { DatabaseService } from '@/lib/database';
import {
  createApiResponse,
  createErrorResponse,
  requireAuth,
} from '@/lib/middleware';
import { UpdateCartItemData } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

async function updateCartHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  try {
    const url = new URL(request.url);
    const product_id = url.searchParams.get('product_id');
    const body: UpdateCartItemData = await request.json();
    const { quantity } = body;

    // Validate input
    if (!product_id || quantity === undefined || quantity < 0) {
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

    if (quantity === 0) {
      // Remove item from cart
      await db.removeFromCart(user.id, product_id);
      return createApiResponse({
        message: 'Item removed from cart',
      });
    } else {
      // Update item quantity
      const cartItem = await db.updateCartItem(user.id, product_id, quantity);
      return createApiResponse({
        item: cartItem,
        message: 'Cart item updated successfully',
      });
    }
  } catch (error) {
    console.error('Update cart error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

async function deleteCartItemHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  try {
    const url = new URL(request.url);
    const product_id = url.searchParams.get('product_id');

    if (!product_id) {
      return createErrorResponse('Product ID is required');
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

    // Remove item from cart
    await db.removeFromCart(user.id, product_id);

    return createApiResponse({
      message: 'Item removed from cart successfully',
    });
  } catch (error) {
    console.error('Delete cart item error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const PUT = requireAuth(updateCartHandler);
export const DELETE = requireAuth(deleteCartItemHandler);
