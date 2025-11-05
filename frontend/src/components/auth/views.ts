import { styled, Button } from '@mui/material';

export const ButtonGoogle = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(0.2),
  borderColor: theme.palette.divider,
  color: theme.palette.text.primary,
  textTransform: 'none',
  fontSize: theme.typography.body1.fontSize,
  fontWeight: theme.typography.fontWeightMedium,
  padding: theme.spacing(1.5, 2),
  '&:hover': {
    backgroundColor: theme.palette.primary.light,
    borderColor: theme.palette.divider,
  },
}));
