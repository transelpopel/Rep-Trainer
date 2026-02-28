import { NextRequest, NextResponse } from 'next/server';
import { registerUser } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import type { ApiResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<any>>> {
  try {
    const { email, password, full_name, role } = await request.json();

    if (!email || !password || !full_name) {
      return NextResponse.json(
        { success: false, error: 'Email, password, and full name are required' },
        { status: 400 }
      );
    }

    const result = await registerUser({
      email,
      password,
      full_name,
      role: role || 'salesperson',
    });

    // Log the registration action
    await supabase.from('system_logs').insert({
      user_id: result.user.id,
      action: 'user_registered',
      metadata: { email, role: result.user.role },
    });

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Registration failed';
    return NextResponse.json(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
