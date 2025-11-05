'use client';

import GoogleIcon from '@mui/icons-material/Google';
import { ButtonGoogle } from './views';
export default function GoogleButton() {
  const handleGoogleLogin = () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    window.location.href = `${apiUrl}/api/auth/google`;
  };

  return (
    <ButtonGoogle
      variant="outlined"
      fullWidth
      size="large"
      startIcon={<GoogleIcon />}
      onClick={handleGoogleLogin}
    >
      Login with Google
    </ButtonGoogle>
  );
}

