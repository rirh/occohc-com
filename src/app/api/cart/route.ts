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
    // Get database from environment - in Edge Runtime, DB is available in the global context
    const database = (globalThis as any).DB || (process.env as any).DB;

    if (!database) {
      return createErrorResponse(
        'Database not configured. Please set up Cloudflare D1 database.',
        500,
      );
    }

    const db = new DatabaseService(database);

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
