import { supabase } from './supabase';
import type { LoginCredentials, RegisterData, AuthResponse } from '@/types';

export async function loginUser(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user || !data.session) {
    throw new Error('Login failed: No user or session returned');
  }

  // Fetch user data from our users table
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('*')
    .eq('id', data.user.id)
    .single();

  if (userError) {
    throw new Error('Failed to fetch user data');
  }

  return {
    user: userData,
    session: {
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token || '',
    },
  };
}

export async function registerUser(data: RegisterData): Promise<AuthResponse> {
  // Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
  });

  if (authError) {
    throw new Error(authError.message);
  }

  if (!authData.user || !authData.session) {
    throw new Error('Registration failed: No user or session returned');
  }

  // Create user record in our users table
  const { data: userData, error: userError } = await supabase
    .from('users')
    .insert({
      id: authData.user.id,
      email: data.email,
      full_name: data.full_name,
      role: data.role || 'salesperson',
    })
    .select()
    .single();

  if (userError) {
    // Clean up auth user if user record creation fails
    await supabase.auth.admin.deleteUser(authData.user.id);
    throw new Error('Failed to create user record');
  }

  return {
    user: userData,
    session: {
      access_token: authData.session.access_token,
      refresh_token: authData.session.refresh_token || '',
    },
  };
}

export async function logoutUser(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  // Fetch full user data from users table
  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('id', data.user.id)
    .single();

  return userData;
}

export async function refreshSession() {
  const { data, error } = await supabase.auth.refreshSession();

  if (error || !data.session) {
    throw new Error('Session refresh failed');
  }

  return {
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token || '',
  };
}

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  // Update password through Supabase auth
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function resetPassword(email: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email);

  if (error) {
    throw new Error(error.message);
  }
}
