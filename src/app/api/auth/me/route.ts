import { createApiResponse, requireAuth } from '@/lib/middleware';
import { NextRequest, NextResponse } from 'next/server';

async function meHandler(
  request: NextRequest,
  user: any,
): Promise<NextResponse> {
  return createApiResponse(user);
}

export const GET = requireAuth(meHandler);
