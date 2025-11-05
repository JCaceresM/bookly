'use client';

import { Typography, Box, Chip } from '@mui/material';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BlockIcon from '@mui/icons-material/Block';
import EventIcon from '@mui/icons-material/Event';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { SlotCard } from './views';
import type { SlotState } from '@/types/booking';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

interface TimeSlotCardProps {
  slot: SlotState;
  onClick: () => void;
}

export function TimeSlotCard({ slot, onClick }: TimeSlotCardProps) {
  const startTime = parseISO(slot.startTime);
  const endTime = parseISO(slot.endTime);

  const getStatusInfo = () => {
    switch (slot.status) {
      case 'available':
        return {
          icon: <CheckCircleIcon fontSize="small" />,
          label: 'Available',
          color: 'success' as const,
        };
      case 'occupied':
        return {
          icon: <BlockIcon fontSize="small" />,
          label: 'Occupied',
          color: 'default' as const,
        };
      case 'mine':
        return {
          icon: <EventIcon fontSize="small" />,
          label: 'My Booking',
          color: 'primary' as const,
        };
      case 'calendar_event':
        return {
          icon: <CalendarTodayIcon fontSize="small" />,
          label: 'Calendar Event',
          color: 'warning' as const,
        };
      case 'conflict':
        return {
          icon: <BlockIcon fontSize="small" />,
          label: '⚠️ Conflict',
          color: 'error' as const,
        };
    }
  };

  const statusInfo = getStatusInfo();
  const canInteract = slot.status === 'available' || slot.status === 'mine' || slot.status === 'conflict';

  return (
    <SlotCard
      status={slot.status}
      onClick={canInteract ? onClick : undefined}
      elevation={slot.status === 'available' || slot.status === 'mine' ? 2 : 1}
    >
      <Box display="flex" flexDirection="column" gap={1}>
        <Typography variant="h6" fontWeight={600}>
          {format(startTime, 'HH:mm', { locale: enUS })} - {format(endTime, 'HH:mm', { locale: enUS })}
        </Typography>

        <Chip
          icon={statusInfo.icon}
          label={statusInfo.label}
          color={statusInfo.color}
          size="small"
          sx={{ width: 'fit-content' }}
        />

        {slot.booking && (
          <Typography variant="body2" color="text.secondary" noWrap>
            <DescriptionOutlinedIcon fontSize="small" /> {slot.booking.name}
          </Typography>
        )}

        {slot.calendarEvents && slot.calendarEvents.length > 0 && (
          <Box>
            {slot.calendarEvents.length === 1 ? (
              <Typography variant="body2" color="text.secondary" noWrap>
                <DescriptionOutlinedIcon fontSize="small" /> {slot.calendarEvents[0].summary}
              </Typography>
            ) : (
              <>
                <Typography variant="body2" color="text.secondary" noWrap>
                  <DescriptionOutlinedIcon fontSize="small" /> {slot.calendarEvents[0].summary}
                </Typography>
                <Typography variant="caption" color="warning.main" fontWeight={600}>
                  +{slot.calendarEvents.length - 1} more event{slot.calendarEvents.length > 2 ? 's' : ''}
                </Typography>
              </>
            )}
          </Box>
        )}

        {slot.booking && slot.calendarEvents && slot.calendarEvents.length > 0 && (
          <Typography variant="caption" color="text.disabled" fontSize="0.7rem">
            ({1 + slot.calendarEvents.length} conflict{slot.calendarEvents.length > 0 ? 's' : ''})
          </Typography>
        )}
      </Box>
    </SlotCard>
  );
}

