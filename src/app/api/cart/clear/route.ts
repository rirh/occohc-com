import { DatabaseService } from '@/lib/database';
import {
  createApiResponse,
  createErrorResponse,
  requireAuth,
} from '@/lib/middleware';
import { NextRequest, NextResponse } from 'next/server';

async function clearCartHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  try {
    const db = new DatabaseService();

    // Clear cart
    await db.clearCart(user.id);

    return createApiResponse({
      message: 'Cart cleared successfully',
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const DELETE = requireAuth(clearCartHandler);
