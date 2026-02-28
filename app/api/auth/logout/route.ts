import { NextRequest, NextResponse } from 'next/server';
import { logoutUser } from '@/lib/auth';
import type { ApiResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<any>>> {
  try {
    await logoutUser();

    return NextResponse.json(
      { success: true, message: 'Logged out successfully' },
      {
        status: 200,
        headers: {
          'Set-Cookie': 'auth_token=; Path=/; HttpOnly; Expires=Thu, 01 Jan 1970 00:00:00 UTC;',
        },
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Logout failed';
    return NextResponse.json(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
