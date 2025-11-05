'use client';

import { Typography, CircularProgress, Box } from '@mui/material';
import { SlotsGrid, EmptyStateContainer, LoadingOverlay } from './views';
import { TimeSlotCard } from './time-slot-card';
import type { SlotState } from '@/types/booking';

interface TimeSlotGridProps {
  slots: SlotState[];
  isLoading: boolean;
  onSlotClick: (slot: SlotState) => void;
}

export function TimeSlotGrid({ slots, isLoading, onSlotClick }: TimeSlotGridProps) {
  if (isLoading) {
    return (
      <Box position="relative" minHeight={300}>
        <LoadingOverlay>
          <CircularProgress />
        </LoadingOverlay>
      </Box>
    );
  }

  if (slots.length === 0) {
    return (
      <EmptyStateContainer>
        <Typography variant="h6" gutterBottom>
          No hay slots disponibles para esta fecha
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Intenta seleccionar otro día
        </Typography>
      </EmptyStateContainer>
    );
  }

  return (
    <SlotsGrid>
      {slots.map((slot, index) => (
        <TimeSlotCard
          key={`${slot.startTime}-${index}`}
          slot={slot}
          onClick={() => onSlotClick(slot)}
        />
      ))}
    </SlotsGrid>
  );
}

