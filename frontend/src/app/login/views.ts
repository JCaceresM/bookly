'use client';

import { Box, styled, Typography, Container, Paper } from '@mui/material';

const LoginLayout = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
}));

const LoginContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const LoginPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[10],
}));

const LoginTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: theme.palette.primary.main,
  marginBottom: theme.spacing(2),
  textAlign: 'center',
}));


export { LoginLayout, LoginContainer, LoginPaper, LoginTitle };
