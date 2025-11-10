'use client';

import { signOut } from '@/lib/actions/auth';

export async function logout() {
  try {
    await signOut();
  } catch (error) {
    console.error('Error during logout:', error);
  } finally {
    window.location.href = '/login';
  }
}

