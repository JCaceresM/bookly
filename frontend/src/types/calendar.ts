export interface CalendarConnectionStatus {
  isConnected: boolean;
  connectedAt?: string;
  tokenExpiry?: string;
  isExpired?: boolean;
  message: string;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  start: string;
  end: string;
  status: string;
}

export interface CalendarEventsResponse {
  events: CalendarEvent[];
  count: number;
  range: {
    start: string;
    end: string;
  };
}
