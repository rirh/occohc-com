import { NextRequest, NextResponse } from 'next/server';

import { verifyToken } from './auth';
import { DatabaseService } from './database';

export async function getAuthenticatedUser(request: NextRequest) {
  try {
    // Get token from Authorization header or cookies
    const authHeader = request.headers.get('authorization');
    const token =
      authHeader?.replace('Bearer ', '') ||
      request.cookies.get('auth-token')?.value;

    if (!token) {
      return null;
    }

    // Verify token
    const payload = await verifyToken(token);

    // Get database from environment - in Edge Runtime, DB is available in the global context
    const database = (globalThis as any).DB || (process.env as any).DB;
    if (!database) {
      throw new Error('Database not available');
    }

    const db = new DatabaseService(database);
    const user = await db.getUserById(payload.userId);

    return user;
  } catch (error) {
    return null;
  }
}

export function requireAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>,
) {
  return async (request: NextRequest) => {
    const user = await getAuthenticatedUser(request);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 },
      );
    }

    return handler(request, user);
  };
}

export function createApiResponse<T>(data: T, status: number = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function createErrorResponse(error: string, status: number = 400) {
  return NextResponse.json({ success: false, error }, { status });
}
