import { addMinutes, setHours, setMinutes, format, startOfDay } from 'date-fns';
import type { BookingSettings } from '@/types/booking';

export interface TimeSlotInfo {
  startTime: string;
  endTime: string;   
  label: string;    
}


export function generateTimeSlots(
  date: Date,
  settings: BookingSettings
): TimeSlotInfo[] {
  const slots: TimeSlotInfo[] = [];
  const dayOfWeek = date.getDay(); 

  if (!settings.availableDays.includes(dayOfWeek)) {
    return [];
  }

  let currentTime = setMinutes(
    setHours(startOfDay(date), settings.startHour),
    0
  );

  const endTime = setMinutes(
    setHours(startOfDay(date), settings.endHour),
    0
  );

  while (currentTime < endTime) {
    const slotEnd = addMinutes(currentTime, settings.slotDuration);

    if (slotEnd <= endTime) {
      slots.push({
        startTime: currentTime.toISOString(),
        endTime: slotEnd.toISOString(),
        label: `${format(currentTime, 'HH:mm')} - ${format(slotEnd, 'HH:mm')}`,
      });
    }

    currentTime = addMinutes(slotEnd, settings.bufferMinutes);
  }

  return slots;
}

export const DEFAULT_BOOKING_SETTINGS: BookingSettings = {
  id: 'default',
  startHour: 8,
  endHour: 18,
  slotDuration: 60,
  availableDays: [1, 2, 3, 4, 5], // Lunes a Viernes
  bufferMinutes: 0,
};

