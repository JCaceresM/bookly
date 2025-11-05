'use client';

import { useMemo } from 'react';
import { generateTimeSlots, DEFAULT_BOOKING_SETTINGS } from '../utils/time-slot-generator';
import { createSlotStates } from '../utils/slot-helpers';
import type { Booking, BookingSettings, SlotState, CalendarEvent } from '@/types/booking';

interface UseTimeSlotsOptions {
  selectedDate: Date;
  bookings: Booking[];
  calendarEvents: CalendarEvent[];
  currentUserId: string;
  settings?: BookingSettings;
}

interface UseTimeSlotsReturn {
  slots: SlotState[];
  availableCount: number;
  occupiedCount: number;
  myCount: number;
  calendarEventCount: number;
  conflictCount: number;
}

/**
 * Hook para generar y gestionar los slots de tiempo
 */
export function useTimeSlots({
  selectedDate,
  bookings,
  calendarEvents,
  currentUserId,
  settings = DEFAULT_BOOKING_SETTINGS,
}: UseTimeSlotsOptions): UseTimeSlotsReturn {
  // Generar slots de tiempo para la fecha seleccionada
  const timeSlots = useMemo(() => {
    return generateTimeSlots(selectedDate, settings);
  }, [selectedDate, settings]);

  // Crear estados de slots basados en las reservas y eventos de Calendar
  const slots = useMemo(() => {
    return createSlotStates(timeSlots, bookings, calendarEvents, currentUserId);
  }, [timeSlots, bookings, calendarEvents, currentUserId]);

  // Calcular contadores
  const { availableCount, occupiedCount, myCount, calendarEventCount, conflictCount } = useMemo(() => {
    return slots.reduce(
      (acc, slot) => {
        if (slot.status === 'available') acc.availableCount++;
        else if (slot.status === 'occupied') acc.occupiedCount++;
        else if (slot.status === 'mine') acc.myCount++;
        else if (slot.status === 'calendar_event') acc.calendarEventCount++;
        else if (slot.status === 'conflict') acc.conflictCount++;
        return acc;
      },
      { availableCount: 0, occupiedCount: 0, myCount: 0, calendarEventCount: 0, conflictCount: 0 }
    );
  }, [slots]);

  return {
    slots,
    availableCount,
    occupiedCount,
    myCount,
    calendarEventCount,
    conflictCount,
  };
}

