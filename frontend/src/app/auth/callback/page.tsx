'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { SESSION_TOKEN_COOKIE } from '@/constants/cookies';
import {
  CallbackLayout,
  CallbackContainer,
  CallbackBox,
  CallbackTitle,
  CallbackSubtitle,
  CallbackIconWrapper,
} from './views';

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Authenticating...');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const token = searchParams.get('token');
        const userParam = searchParams.get('user');

        if (!token) {
          throw new Error('No authentication token received');
        }

        document.cookie = `${SESSION_TOKEN_COOKIE}=${token}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;

        let user = null;
        if (userParam) {
          try {
            user = JSON.parse(decodeURIComponent(userParam));
          } catch (e) {
            console.error('Error parsing user data:', e);
          }
        }

        setStatus('success');
        setMessage(`Welcome to Bookly ${user?.name ? ' ' + user.name : ''}`);

        // Redirect to dashboard after a brief delay
        setTimeout(() => {
          router.push('/bookings');
        }, 1500);
      } catch (error) {
        console.error('Authentication error:', error);
        setStatus('error');

        toast.error('Error signing in with Google');

        // Redirect to login after a brief delay
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    };

    handleCallback();
  }, [searchParams, router]);

  return (
    <CallbackLayout>
      <CallbackContainer maxWidth="sm">
        <CallbackBox>
          {status === 'loading' && (
            <>
              <CallbackIconWrapper>
                <CircularProgress size={60} />
              </CallbackIconWrapper>
              <CallbackTitle variant="h5" gutterBottom>

                {message}
              </CallbackTitle>
              <CallbackSubtitle>
                This will only take a moment...
              </CallbackSubtitle>
            </>
          )}

          {status === 'success' && (
            <>
              <CallbackIconWrapper>
                <CheckCircleOutlineIcon color="success" />
              </CallbackIconWrapper>
              <CallbackTitle variant="h5" gutterBottom color="success.main">
                Authentication successful!
                <br />
                {message}
              </CallbackTitle>
              <CallbackSubtitle>
                Redirecting to dashboard...
              </CallbackSubtitle>
            </>
          )}

          {status === 'error' && (
            <>
              <CallbackIconWrapper>
                <ErrorOutlineIcon color="error" />
              </CallbackIconWrapper>
              <CallbackTitle variant="h5" gutterBottom color="error.main">
                {message}
              </CallbackTitle>
              <CallbackSubtitle>
                Redirecting to login...
              </CallbackSubtitle>
            </>
          )}
        </CallbackBox>
      </CallbackContainer>
    </CallbackLayout>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <CallbackLayout>
        <CallbackContainer maxWidth="sm">
          <CallbackBox>
            <CallbackIconWrapper>
              <CircularProgress size={60} />
            </CallbackIconWrapper>
            <CallbackTitle variant="h5" gutterBottom>
              Authenticating...
            </CallbackTitle>
            <CallbackSubtitle>
              This will only take a moment...
            </CallbackSubtitle>
          </CallbackBox>
        </CallbackContainer>
      </CallbackLayout>
    }>
      <AuthCallbackContent />
    </Suspense>
  );
}

