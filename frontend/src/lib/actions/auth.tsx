'use server'
import { SESSION_TOKEN_COOKIE } from '@/constants/cookies';
import { cookies } from 'next/headers';

export async function signOut() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_TOKEN_COOKIE);
  }