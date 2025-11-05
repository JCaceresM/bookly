'use client';

import { useState, useCallback, useEffect } from 'react';
import { startOfDay, startOfWeek, endOfWeek } from 'date-fns';
import { toast } from 'react-toastify';
import type { Booking, CreateBookingDto, SlotState, CalendarEvent } from '@/types/booking';
import { cancelBooking, checkConflicts, createBooking, getBookings } from '@/lib/actions/booking';
import { getCalendarEvents } from '@/lib/actions/calendar';
import { useSearchParams, useRouter } from 'next/navigation';
import useStats from '@/hooks/use-stats';
interface UseBookingCalendarOptions {
  currentUserId: string;
  isCalendarConnected: boolean;
  onRefresh?: () => void;
}

interface UseBookingCalendarReturn {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  bookings: Booking[];
  calendarEvents: CalendarEvent[];
  isLoading: boolean;
  isRefreshing: boolean;
  refreshBookings: () => Promise<void>;
  handleCreateBooking: (slot: SlotState, name: string) => Promise<void>;
  handleCancelBooking: (bookingId: string) => Promise<void>;
}


export function useBookingCalendar({
  isCalendarConnected,
  onRefresh,
}: UseBookingCalendarOptions): UseBookingCalendarReturn {
  const params = useSearchParams();
  const date = params.get('date') as string;
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date>(startOfDay(new Date(date || new Date().toISOString())));
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadBookings = useCallback(async (showRefreshing = false) => {
    try {
      if (showRefreshing) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const bookingsData = await getBookings(false);
      setBookings(bookingsData);

      if (isCalendarConnected) {
        try {
          const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
          const weekEnd = endOfWeek(selectedDate, { weekStartsOn: 1 });
          
          const eventsResponse = await getCalendarEvents(
            weekStart.toISOString(),
            weekEnd.toISOString()
          );
          
          setCalendarEvents(eventsResponse.events);
        } catch (error) {
          console.error('Error loading Calendar events:', error);
          setCalendarEvents([]);
        }
      } else {
        setCalendarEvents([]);
      }
    } catch  {
      toast.error('Error loading bookings');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [isCalendarConnected, selectedDate]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const refreshBookings = useCallback(async () => {
    await loadBookings(true);
    onRefresh?.();
  }, [loadBookings, onRefresh]);

  const handleCreateBooking = useCallback(
    async (slot: SlotState, name: string) => {
      try {
        const dto: CreateBookingDto = {
          name: name.trim(),
          startTime: slot.startTime,
          endTime: slot.endTime,
        };

        const conflictCheck = await checkConflicts(dto);
        if (conflictCheck.hasConflict) {
          toast.error(`Conflict: ${conflictCheck.message}`);
          return;
        }

        await createBooking(dto);
        toast.success('Booking created successfully');

        await refreshBookings();
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('Error creating booking');
        }
      }
    },
    [refreshBookings]
  );

  const handleCancelBooking = useCallback(
    async (bookingId: string) => {
      try {
        await cancelBooking(bookingId);
        toast.success('🗑️ Booking cancelled');

        // Refresh list
        await refreshBookings();
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('Error cancelling booking');
        }
      }
    },
    [refreshBookings]
  );
 const setSelectedDateCallback = (date: Date) => {
  setSelectedDate(date);
  router.push(`/bookings?date=${date.toISOString() || new Date().toISOString()}`);
 } 

  return {
    selectedDate,
    setSelectedDate: setSelectedDateCallback,
    bookings,
    calendarEvents,
    isLoading,
    isRefreshing,
    refreshBookings,
    handleCreateBooking,
    handleCancelBooking,
  };
}

