'use client';

import { Container } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import Link from 'next/link';

import Layout from './views';

export const NotFoundPage = () => {
  return (
    <Container maxWidth="md">
      <Layout>
        <Layout.SearchOffIcon />
        
        <Layout.Typography.Title variant="h1">
          404
        </Layout.Typography.Title>
        
        <Layout.Typography.Subtitle variant="h4">
          Page not found
        </Layout.Typography.Subtitle>
        
        <Layout.Typography.Body variant="body1">  
          Sorry, the page you are looking for does not exist or has been moved.
        </Layout.Typography.Body>
        
        <Layout.Button
          LinkComponent={Link}
          href="/"
          variant="contained"
          startIcon={<HomeIcon />}
        >
          Back to home
        </Layout.Button>
      </Layout>
    </Container>
  );
};
