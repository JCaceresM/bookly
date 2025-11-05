'use client';

import { Box, styled, Typography, Button } from '@mui/material';

export const BookingsLayout = styled(Box)(({ theme }) => ({
  minHeight: 'calc(100vh - 80px)',
  padding: theme.spacing(3),
}));

export const BookingsContainer = styled(Box)({
  maxWidth: 1200,
  margin: '0 auto',
});

export const BookingsHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(4),
  flexWrap: 'wrap',
  gap: theme.spacing(2),
}));

export const BookingsTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '2rem',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
  },
}));

export const NewBookingButton = styled(Button)({
  fontWeight: 600,
});


export const BookingHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: theme.spacing(1),
}));





