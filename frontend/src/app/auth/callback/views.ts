'use client';

import { Box, styled, Typography, Container } from '@mui/material';

export const CallbackLayout = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
}));

export const CallbackContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(3),
}));

export const CallbackBox = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  borderRadius: theme.spacing(3),
  padding: theme.spacing(5),
  textAlign: 'center',
  boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
}));

export const CallbackTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  marginBottom: theme.spacing(1),
}));

export const CallbackSubtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: theme.typography.body2.fontSize,
}));

export const CallbackIconWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '& .MuiSvgIcon-root': {
    fontSize: 80,
  },
}));

