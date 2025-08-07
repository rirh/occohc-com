import { createToken, verifyPassword } from '@/lib/auth';
import { DatabaseService } from '@/lib/database';
import { createApiResponse, createErrorResponse } from '@/lib/middleware';
import { LoginCredentials } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

async function loginHandler(request: NextRequest): Promise<NextResponse> {
  try {
    const body: LoginCredentials = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return createErrorResponse('Email and password are required');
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

    // Get user with password
    const userWithPassword = await db.getUserWithPassword(email);
    if (!userWithPassword) {
      return createErrorResponse('Invalid email or password', 401);
    }

    // Verify password
    const isValidPassword = await verifyPassword(
      password,
      userWithPassword.password_hash,
    );
    if (!isValidPassword) {
      return createErrorResponse('Invalid email or password', 401);
    }

    // Remove password from user object
    const { password_hash, ...user } = userWithPassword;

    // Create JWT token
    const token = await createToken(user);

    // Set cookie
    const response = createApiResponse({
      user,
      token,
      message: 'Login successful',
    });

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const POST = loginHandler;
