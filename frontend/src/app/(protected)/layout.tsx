// 'use client';
'use server';
import { ReactNode } from 'react';
import { Box } from '@mui/material';
import AppBar from '@/components/app-bar';
import { getSession } from '@/lib/auth/get-session';
import { redirect } from 'next/navigation';
import { User } from '@/types/user';
interface ProtectedLayoutProps {
  children: ReactNode;
}

export default  async function  ProtectedLayout({ children }: ProtectedLayoutProps) {
  const session = await getSession();
  const user = session?.user as User;
  if (!session) {
    redirect('/login');
  }
  return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar user={user} />
        <Box component="main" sx={{ flexGrow: 1, py: 2, mt: 6 }}>
          {children}
        </Box>
      </Box>
  );
}

