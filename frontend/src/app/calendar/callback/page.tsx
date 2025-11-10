'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CircularProgress, Box, Typography } from '@mui/material';

export default function CalendarCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      const calendarConnected = searchParams.get('calendar_connected');
      const calendarError = searchParams.get('calendar_error');

      if (calendarConnected === 'true') {
        router.push('/bookings?calendar_connected=true');
      } else if (calendarError) {
        router.push(`/bookings?calendar_error=${calendarError}`);
      } else {
        router.push('/bookings');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [searchParams, router]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 2,
      }}
    >
      <CircularProgress size={60} />
      <Typography variant="h6" color="text.secondary">
        Conectando Google Calendar...
      </Typography>
    </Box>
  );
}

