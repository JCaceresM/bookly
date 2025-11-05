'use client';

import { Box, Chip, IconButton, Tooltip, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import LinkOffIcon from '@mui/icons-material/LinkOff';
import RefreshIcon from '@mui/icons-material/Refresh';

interface GoogleCalendarStatusProps {
  isConnected: boolean;
  isExpired?: boolean;
  onDisconnect?: () => void;
  onRefresh?: () => void;
}

export function GoogleCalendarStatus({
  isConnected,
  isExpired = false,
  onDisconnect,
  onRefresh,
}: GoogleCalendarStatusProps) {
  if (!isConnected) {
    return null;
  }

  const getStatusInfo = () => {
    if (isExpired) {
      return {
        icon: <ErrorIcon />,
        label: 'Token expired',
        color: 'warning' as const,
      };
    }
    return {
      icon: <CheckCircleIcon />,
      label: 'Calendar connected',
      color: 'success' as const,
    };
  };

  const statusInfo = getStatusInfo();

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Chip
        icon={statusInfo.icon}
        label={statusInfo.label}
        color={statusInfo.color}
        size="small"
      />
      
      {onRefresh && (
        <Tooltip title="Refresh status">
          <IconButton size="small" onClick={onRefresh}>
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      
      {onDisconnect && (
        <Tooltip title="Disconnect Google Calendar">
          <IconButton size="small" onClick={onDisconnect} color="error">
            <LinkOffIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}

