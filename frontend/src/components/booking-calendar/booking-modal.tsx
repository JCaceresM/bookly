'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Divider,
  CircularProgress,
} from '@mui/material';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import EventIcon from '@mui/icons-material/Event';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import type { SlotState } from '@/types/booking';

interface BookingModalProps {
  open: boolean;
  slot: SlotState | null;
  timezone: string;
  onClose: () => void;
  onConfirm: (slot: SlotState, name: string) => Promise<void>;
}

export function BookingModal({
  open,
  slot,
  timezone,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!slot || !name.trim()) return;

    setIsLoading(true);
    try {
      await onConfirm(slot, name);
      setName('');
      onClose();
    }  finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setName('');
      onClose();
    }
  };

  if (!slot) return null;

  const startTime = parseISO(slot.startTime);
  const endTime = parseISO(slot.endTime);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <EventIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Confirm Booking
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={3} mt={1}>
          <Box>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <AccessTimeIcon fontSize="small" color="action" />
              <Typography variant="subtitle2" color="text.secondary">
                Time Slot
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight={600}>
              {format(startTime, "EEEE, MMMM d", { locale: enUS })}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {format(startTime, 'HH:mm', { locale: enUS })} -{' '}
              {format(endTime, 'HH:mm', { locale: enUS })}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Timezone: {timezone}
            </Typography>
          </Box>

          <Divider />

          <TextField
            label="Booking name or description"
            placeholder="e.g. Team meeting, Doctor appointment..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            disabled={isLoading}
            required
            helperText="This name will help you identify your booking"
          />

        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={!name.trim() || isLoading}
          startIcon={isLoading ? <CircularProgress size={16} /> : null}
        >
          {isLoading ? 'Creating...' : 'Confirm Booking'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

