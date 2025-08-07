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
    // Get database from environment - in Edge Runtime, DB is available in the global context
    const database = (globalThis as any).DB || (process.env as any).DB;

    if (!database) {
      return createErrorResponse(
        'Database not configured. Please set up Cloudflare D1 database.',
        500,
      );
    }

    const db = new DatabaseService(database);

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
