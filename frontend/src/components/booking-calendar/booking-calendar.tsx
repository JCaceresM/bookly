'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Box, Typography, IconButton, Tooltip } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { toast } from 'react-toastify';
import { CalendarContainer, CalendarHeader } from './views';
import { DateSelector } from './date-selector';
import { TimeSlotGrid } from './time-slot-grid';
import { Legend } from './legend';
import { BookingModal } from './booking-modal';
import { CancelModal } from './cancel-modal';
import { GoogleCalendarBanner, GoogleCalendarStatus } from '@/components/google-calendar';
import { useBookingCalendar } from './hooks/use-booking-calendar';
import { useTimeSlots } from './hooks/use-time-slots';
import { useTimezone } from './hooks/use-timezone';
import { useGoogleCalendar } from '@/hooks/use-google-calendar';
import type { SlotState, BookingSettings } from '@/types/booking';
import { DEFAULT_BOOKING_SETTINGS } from './utils/time-slot-generator';

interface BookingCalendarProps {
  currentUserId: string;
  settings?: BookingSettings;
  onStatsChange?: () => void;
}

export function BookingCalendar({
  currentUserId,
  settings = DEFAULT_BOOKING_SETTINGS,
  onStatsChange,
}: BookingCalendarProps) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SlotState | null>(null);
  
  const searchParams = useSearchParams();

  const {
    isConnected: calendarConnected,
    connectionStatus,
    connect: connectCalendar,
    disconnect: disconnectCalendar,
    refreshStatus: refreshCalendarStatus,
  } = useGoogleCalendar();

  useEffect(() => {
    const calendarConnected = searchParams.get('calendar_connected');
    const calendarError = searchParams.get('calendar_error');

    if (calendarConnected === 'true') {
      toast.success('Google Calendar connected successfully');
      refreshCalendarStatus();
      window.history.replaceState({}, '', window.location.pathname);
    } else if (calendarError) {
      toast.error(`Error: ${decodeURIComponent(calendarError)}`);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [searchParams, refreshCalendarStatus]);

  // Hooks
  const { timezone } = useTimezone();
  const {
    selectedDate,
    setSelectedDate,
    bookings,
    calendarEvents,
    isLoading,
    isRefreshing,
    refreshBookings,
    handleCreateBooking,
    handleCancelBooking,
  } = useBookingCalendar({ 
    currentUserId,
    isCalendarConnected: calendarConnected,
    onRefresh: onStatsChange,
  });

  const { slots, availableCount, occupiedCount, myCount, calendarEventCount, conflictCount } = useTimeSlots({
    selectedDate,
    bookings,
    calendarEvents,
    currentUserId,
    settings,
  });

  const handleSlotClick = (slot: SlotState) => {
    if (slot.status === 'available') {
      setSelectedSlot(slot);
      setBookingModalOpen(true);
    } else if (slot.status === 'mine') {
      setSelectedSlot(slot);
      setCancelModalOpen(true);
    }
  };

  const handleRefresh = async () => {
    await refreshBookings();
    await refreshCalendarStatus();
  };

  return (
    <CalendarContainer>
      <CalendarHeader>
        <Box>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Booking Calendar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select an available time slot to create a booking
          </Typography>
        </Box>
        
        <Box display="flex" alignItems="center" gap={1}>
          <GoogleCalendarStatus
            isConnected={calendarConnected}
            isExpired={connectionStatus?.isExpired}
            onDisconnect={disconnectCalendar}
            onRefresh={refreshCalendarStatus}
          />
          
          <Tooltip title="Refresh availability">
            <IconButton
              onClick={handleRefresh}
              disabled={isRefreshing}
              color="primary"
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CalendarHeader>

      {!calendarConnected && (
        <GoogleCalendarBanner onConnect={connectCalendar} />
      )}

      <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />

      <Legend
        availableCount={availableCount}
        occupiedCount={occupiedCount}
        myCount={myCount}
        calendarEventCount={calendarEventCount}
        conflictCount={conflictCount}
      />

      <TimeSlotGrid
        slots={slots}
        isLoading={isLoading}
        onSlotClick={handleSlotClick}
      />

      <BookingModal
        open={bookingModalOpen}
        slot={selectedSlot}
        timezone={timezone}
        onClose={() => {
          setBookingModalOpen(false);
          setSelectedSlot(null);
        }}
        onConfirm={handleCreateBooking}
      />

      <CancelModal
        open={cancelModalOpen}
        slot={selectedSlot}
        onClose={() => {
          setCancelModalOpen(false);
          setSelectedSlot(null);
        }}
        onConfirm={handleCancelBooking}
      />
    </CalendarContainer>
  );
}

