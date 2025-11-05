export type BookingStatus = 'ACTIVE' | 'CANCELLED';

export interface Booking {
  id: string;
  userId: string;
  name: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingDto {
  name: string;
  startTime: string;
  endTime: string;
}

export interface BookingStats {
  total: number;
  active: number;
  cancelled: number;
  upcoming: number;
}

export interface ConflictType {
  type: 'BOOKING' | 'CALENDAR_EVENT';
  name: string;
  startTime: string;
  endTime: string;
}

export interface ConflictCheckResponse {
  hasConflict: boolean;
  conflicts: ConflictType[];
  message: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  available: boolean;
  reason?: string;
}

export interface BookingSettings {
  id: string;
  startHour: number;
  endHour: number;
  slotDuration: number;
  availableDays: number[];
  bufferMinutes: number;
}

// Additional types for calendar component
export type SlotStatus = 'available' | 'occupied' | 'mine' | 'calendar_event' | 'conflict';

export interface CalendarEvent {
  id: string;
  summary: string;
  start: string;
  end: string;
  status: string;
}

export interface SlotState {
  startTime: string;
  endTime: string;
  status: SlotStatus;
  booking?: Booking;
  calendarEvent?: CalendarEvent; // Google Calendar event if exists
  calendarEvents?: CalendarEvent[]; // Multiple events if overlapping
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface CalendarFilters {
  selectedDate: Date;
  dateRange: DateRange;
}

export interface CancellationPolicy {
  hoursBeforeStart: number;
  message: string;
}

