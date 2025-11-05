import { parseISO, isBefore } from 'date-fns';
import type { Booking, SlotState, SlotStatus, CalendarEvent } from '@/types/booking';

/**
 * Determines slot status based on bookings and Calendar events
 */
export function determineSlotStatus(
  slotStart: string,
  slotEnd: string,
  bookings: Booking[],
  calendarEvents: CalendarEvent[],
  currentUserId: string
): { status: SlotStatus; booking?: Booking; calendarEvent?: CalendarEvent; calendarEvents?: CalendarEvent[] } {
  const slotStartDate = parseISO(slotStart);
  const slotEndDate = parseISO(slotEnd);
  const now = new Date();

  // Check if slot has already passed
  if (isBefore(slotEndDate, now)) {
    return { status: 'occupied' };
  }

  let foundBooking: Booking | undefined;
  let bookingStatus: SlotStatus | undefined;

  // 1. Check bookings
  for (const booking of bookings) {
    if (booking.status !== 'ACTIVE') continue;

    const bookingStart = parseISO(booking.startTime);
    const bookingEnd = parseISO(booking.endTime);

    // Detect real overlap (not including edges that only touch)
    // Overlap exists if: bookingStart < slotEnd AND bookingEnd > slotStart
    const hasOverlap = bookingStart < slotEndDate && bookingEnd > slotStartDate;

    if (hasOverlap) {
      foundBooking = booking;
      bookingStatus = booking.userId === currentUserId ? 'mine' : 'occupied';
      break; // Only one booking per slot
    }
  }

  // 2. Check Google Calendar events (can have multiple)
  const overlappingEvents: CalendarEvent[] = [];
  
  for (const event of calendarEvents) {
    if (!event.start || !event.end) continue;

    const eventStart = parseISO(event.start);
    const eventEnd = parseISO(event.end);

    // Detect real overlap (not including edges that only touch)
    const hasOverlap = eventStart < slotEndDate && eventEnd > slotStartDate;

    if (hasOverlap) {
      overlappingEvents.push(event);
    }
  }

  // 3. Determine final status considering both
  // If there's both booking AND Calendar events → CONFLICT (RED)
  if (foundBooking && overlappingEvents.length > 0) {
    return {
      status: 'conflict', // Special state for conflicts
      booking: foundBooking,
      calendarEvent: overlappingEvents[0],
      calendarEvents: overlappingEvents,
    };
  }
  
  // If only booking, no Calendar events
  if (foundBooking) {
    return {
      status: bookingStatus!,
      booking: foundBooking,
    };
  }

  // If only Calendar events
  if (overlappingEvents.length > 0) {
    return { 
      status: 'calendar_event', 
      calendarEvent: overlappingEvents[0],
      calendarEvents: overlappingEvents
    };
  }

  // Available slot
  return { status: 'available' };
}

/**
 * Converts time slots into SlotStates with their calculated status
 */
export function createSlotStates(
  slots: { startTime: string; endTime: string }[],
  bookings: Booking[],
  calendarEvents: CalendarEvent[],
  currentUserId: string
): SlotState[] {
  return slots.map(slot => {
    const { status, booking, calendarEvent, calendarEvents: overlappingEvents } = determineSlotStatus(
      slot.startTime,
      slot.endTime,
      bookings,
      calendarEvents,
      currentUserId
    );

    return {
      startTime: slot.startTime,
      endTime: slot.endTime,
      status,
      booking,
      calendarEvent,
      calendarEvents: overlappingEvents,
    };
  });
}

/**
 * Checks if a slot can be booked
 */
export function canBookSlot(slot: SlotState): boolean {
  return slot.status === 'available';
}

/**
 * Checks if a slot can be cancelled
 */
export function canCancelSlot(
  slot: SlotState,
  hoursBeforeCancellation: number = 2
): { canCancel: boolean; reason?: string } {
  if (slot.status !== 'mine') {
    return { canCancel: false, reason: 'Not your booking' };
  }

  const now = new Date();
  const slotStart = parseISO(slot.startTime);
  const hoursDifference = (slotStart.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (hoursDifference < hoursBeforeCancellation) {
    return {
      canCancel: false,
      reason: `You can only cancel at least ${hoursBeforeCancellation}h in advance`,
    };
  }

  return { canCancel: true };
}

