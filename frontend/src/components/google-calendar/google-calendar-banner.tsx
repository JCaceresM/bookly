'use client';

import { Alert, Button, Box } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

interface GoogleCalendarBannerProps {
  onConnect: () => void;
}

export function GoogleCalendarBanner({ onConnect }: GoogleCalendarBannerProps) {
  return (
    <Alert
      severity="info"
      icon={<GoogleIcon />}
      action={
        <Button
          color="inherit"
          size="small"
          variant="outlined"
          onClick={onConnect}
          startIcon={<GoogleIcon />}
        >
          Connect
        </Button>
      }
      sx={{ mb: 2 }}
    >
      <Box>
        <strong>Connect your Google Calendar</strong> to automatically avoid conflicts
        and sync your bookings.
      </Box>
    </Alert>
  );
}

