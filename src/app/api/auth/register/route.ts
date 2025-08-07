import { createToken, generateId, hashPassword } from '@/lib/auth';
import { DatabaseService } from '@/lib/database';
import { createApiResponse, createErrorResponse } from '@/lib/middleware';
import { RegisterData } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

async function registerHandler(request: NextRequest): Promise<NextResponse> {
  try {
    const body: RegisterData = await request.json();
    const { email, password, name, phone } = body;

    // Validate input
    if (!email || !password || !name) {
      return createErrorResponse('Email, password, and name are required');
    }

    if (password.length < 6) {
      return createErrorResponse('Password must be at least 6 characters long');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return createErrorResponse('Invalid email format');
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

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email);
    if (existingUser) {
      return createErrorResponse('User with this email already exists', 409);
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    const userId = generateId();

    const user = await db.createUser({
      id: userId,
      email,
      password,
      password_hash: hashedPassword,
      name,
      phone,
    });

    // Create JWT token
    const token = await createToken(user);

    // Set cookie
    const response = createApiResponse(
      {
        user,
        token,
        message: 'User registered successfully',
      },
      201,
    );

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export const POST = registerHandler;
