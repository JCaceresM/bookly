import { Typography, Box } from '@mui/material';
import GoogleButton from '@/components/auth/google-button';
import { LoginLayout, LoginContainer, LoginPaper, LoginTitle } from './views';
import { getSession } from '@/lib/auth/get-session';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect('/bookings');
  }

  return (
    <LoginLayout>
      <LoginContainer maxWidth="sm">
        <LoginPaper elevation={10}>
          <LoginTitle variant="h3" gutterBottom>
            Bookly
          </LoginTitle>

          <Typography
            variant="h6"
            color="text.secondary"
            gutterBottom
            sx={{ marginBottom: 4, textAlign: 'center' }}
          >
            Welcome back
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ marginBottom: 4 }}
          >
            Sign in to manage your bookings and calendar
          </Typography>

          <GoogleButton />


          <Box sx={{ marginTop: 4 }}>
            <Typography variant="caption" color="text.secondary">
              By continuing, you agree to our Terms of Service and Privacy
              Policy
            </Typography>
          </Box>
        </LoginPaper>
      </LoginContainer>
    </LoginLayout>
  );
}
