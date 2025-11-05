import { Box, styled, Button, Typography } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';

const LayoutBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '80vh',
  textAlign: 'center',
  gap: theme.spacing(3),
}));

const StyledSearchOffIcon = styled(SearchOffIcon)(({ theme }) => ({
  fontSize: 120,
  color: theme.palette.text.secondary,
  opacity: 0.5,
}));

const TitleTypography = styled(Typography)(({ theme }) => ({
  fontSize: '10rem',
  fontWeight: 700,
  color: theme.palette.primary.main,
  lineHeight: 1,
  [theme.breakpoints.down('md')]: {
    fontSize: '8rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '6rem',
  },
}));

const SubtitleTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(1),
}));

const BodyTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  maxWidth: '500px',
  marginBottom: theme.spacing(2),
}));

const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontSize: '1.1rem',
  paddingLeft: theme.spacing(4),
  paddingRight: theme.spacing(4),
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
}));

const Layout = Object.assign(LayoutBox, {
  SearchOffIcon: StyledSearchOffIcon,
  Typography: {
    Title: TitleTypography,
    Subtitle: SubtitleTypography,
    Body: BodyTypography,
  },
  Button: StyledButton,
});

export default Layout;
