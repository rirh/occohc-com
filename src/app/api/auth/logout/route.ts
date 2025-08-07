import { createApiResponse } from '@/lib/middleware';
import { NextRequest, NextResponse } from 'next/server';

async function logoutHandler(request: NextRequest): Promise<NextResponse> {
  try {
    const response = createApiResponse({
      message: 'Logout successful',
    });

    // Clear the auth token cookie
    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0, // Expire immediately
    });

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 },
    );
  }
}

export const POST = logoutHandler;
