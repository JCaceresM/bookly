'use client';

import { Box, Card, Button, styled, alpha } from '@mui/material';

export const CalendarContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
}));

export const DateSelectorContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  minHeight: '150px',
  alignItems: 'center',
  gap: theme.spacing(2),
  overflowX: 'auto',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  '&::-webkit-scrollbar': {
    height: 8,
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: alpha(theme.palette.primary.main, 0.3),
    borderRadius: 4,
  },
}));

export const DateCard = styled(Card)<{ selected?: boolean }>(({ theme, selected }) => ({
  minWidth: 100,
  padding: theme.spacing(2),
  textAlign: 'center',
  cursor: 'pointer',
  border: selected ? `2px solid ${theme.palette.primary.main}` : '1px solid transparent',
  backgroundColor: selected
    ? alpha(theme.palette.primary.main, 0.1)
    : theme.palette.background.paper,
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[4],
    borderColor: theme.palette.primary.main,
  },
}));

export const SlotsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  },
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

export const SlotCard = styled(Card)<{ status: 'available' | 'occupied' | 'mine' | 'calendar_event' | 'conflict' }>(
  ({ theme, status }) => {
    let backgroundColor = theme.palette.background.paper;
    let borderColor = theme.palette.divider;
    let hoverShadow = theme.shadows[2];
    let cursor = 'default';

    if (status === 'available') {
      backgroundColor = alpha(theme.palette.success.main, 0.1);
      borderColor = theme.palette.success.main;
      cursor = 'pointer';
      hoverShadow = theme.shadows[6];
    } else if (status === 'occupied') {
      backgroundColor = alpha(theme.palette.grey[500], 0.1);
      borderColor = theme.palette.grey[400];
    } else if (status === 'mine') {
      backgroundColor = alpha(theme.palette.primary.main, 0.15);
      borderColor = theme.palette.primary.main;
      cursor = 'pointer';
      hoverShadow = theme.shadows[6];
    } else if (status === 'calendar_event') {
      backgroundColor = alpha(theme.palette.warning.main, 0.1);
      borderColor = theme.palette.warning.main;
    } else if (status === 'conflict') {
      backgroundColor = alpha(theme.palette.error.main, 0.15);
      borderColor = theme.palette.error.main;
      cursor = 'pointer';
      hoverShadow = theme.shadows[6];
    }

    return {
      padding: theme.spacing(2),
      border: `2px solid ${borderColor}`,
      backgroundColor,
      cursor,
      transition: 'all 0.2s ease-in-out',
      position: 'relative',
      '&:hover': {
        ...(cursor === 'pointer' && {
          transform: 'translateY(-2px)',
          boxShadow: hoverShadow,
        }),
      },
    };
  }
);

export const LegendContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(3),
  flexWrap: 'wrap',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
}));

export const LegendItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

export const LegendDot = styled(Box)<{ color: string }>(({ color }) => ({
  width: 16,
  height: 16,
  borderRadius: '50%',
  backgroundColor: color,
  border: `2px solid ${color}`,
}));

export const CalendarHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

export const NavButton = styled(Button)(({ theme }) => ({
  minWidth: 40,
  height: 40,
  padding: theme.spacing(1),
}));

export const LoadingOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: alpha(theme.palette.background.default, 0.7),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
  borderRadius: theme.shape.borderRadius,
}));

export const EmptyStateContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(6),
  color: theme.palette.text.secondary,
}));

