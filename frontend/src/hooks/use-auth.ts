'use client';
import { SESSION_TOKEN_COOKIE } from '@/constants/cookies';

export function logout() {
  document.cookie = `${SESSION_TOKEN_COOKIE}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
  window.location.href = '/login';
}

