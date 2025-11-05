'use client';

import { Button, CircularProgress } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

interface GoogleCalendarConnectProps {
  onConnect: () => void;
  isLoading?: boolean;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
}

export function GoogleCalendarConnect({
  onConnect,
  isLoading = false,
  variant = 'contained',
  size = 'medium',
}: GoogleCalendarConnectProps) {
  return (
    <Button
      variant={variant}
      color="primary"
      size={size}
      onClick={onConnect}
      disabled={isLoading}
      startIcon={isLoading ? <CircularProgress size={16} /> : <GoogleIcon />}
    >
      {isLoading ? 'Connecting...' : 'Connect Google Calendar'}
    </Button>
  );
}

