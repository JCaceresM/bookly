'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import CancelIcon from '@mui/icons-material/Cancel';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { SlotState } from '@/types/booking';
import { canCancelSlot } from './utils/slot-helpers';

interface CancelModalProps {
  open: boolean;
  slot: SlotState | null;
  onClose: () => void;
  onConfirm: (bookingId: string) => Promise<void>;
}

export function CancelModal({ open, slot, onClose, onConfirm }: CancelModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!slot?.booking?.id) return;

    setIsLoading(true);
    try {
      await onConfirm(slot.booking.id);
      onClose();
    }  finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  if (!slot || !slot.booking) return null;

  const startTime = parseISO(slot.startTime);
  const endTime = parseISO(slot.endTime);
  const cancelCheck = canCancelSlot(slot);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <CancelIcon color="error" />
          <Typography variant="h6" fontWeight={600}>
            Cancel Booking
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <Alert severity="warning" icon={<WarningAmberIcon />}>
            <Typography variant="body2" fontWeight={600}>
              Are you sure you want to cancel this booking?
            </Typography>
          </Alert>

          <Box
            sx={{
              p: 2,
              bgcolor: 'background.default',
              borderRadius: 1,
            }}
          >
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Booking details:
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {slot.booking.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {format(startTime, "EEEE, MMMM d", { locale: enUS })}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {format(startTime, 'HH:mm', { locale: enUS })} -{' '}
              {format(endTime, 'HH:mm', { locale: enUS })}
            </Typography>
          </Box>

          {!cancelCheck.canCancel ? (
            <Alert severity="error">
              <Typography variant="body2">{cancelCheck.reason}</Typography>
            </Alert>
          ) : (
            <Alert severity="info">
              <Typography variant="body2">
                This action cannot be undone. 
              </Typography>
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} disabled={isLoading}>
          Go Back
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          disabled={!cancelCheck.canCancel || isLoading}
          startIcon={isLoading ? <CircularProgress size={16} /> : null}
        >
          {isLoading ? 'Cancelling...' : 'Yes, cancel booking'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

