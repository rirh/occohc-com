import { DatabaseService } from '@/lib/database';
import {
  createApiResponse,
  createErrorResponse,
  requireAuth,
} from '@/lib/middleware';
import { NextRequest, NextResponse } from 'next/server';

async function cartHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  try {
    const db = new DatabaseService();

    // Get cart items
    const cartItems = await db.getCartItems(user.id);
    const itemCount = await db.getCartItemCount(user.id);

    return createApiResponse({
      items: cartItems,
      itemCount,
    });
  } catch (error) {
    console.error('Get cart error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const GET = requireAuth(cartHandler);
