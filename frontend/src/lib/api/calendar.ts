import { getClient } from '../auth/get-session';
import { CalendarConnectionStatus, CalendarEventsResponse } from '@/types/calendar';

class CalendarAPI {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const client = await getClient();

    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string> || {}),
    };

    if (options.body) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await client.fetch(`calendar${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }


  async getConnectionStatus(): Promise<CalendarConnectionStatus> {
    return this.request<CalendarConnectionStatus>('/status');
  }


  async getConnectUrl(): Promise<{ authUrl: string; message: string }> {
    return this.request<{ authUrl: string; message: string }>('/connect');
  }

  async disconnect(): Promise<{ success: boolean; message: string }> {
    return this.request<{ success: boolean; message: string }>('/disconnect', {
      method: 'POST',
    });
  }


  async getEvents(startTime: string, endTime: string): Promise<CalendarEventsResponse> {
    const query = new URLSearchParams({
      startTime,
      endTime,
    });
    return this.request<CalendarEventsResponse>(`/events?${query.toString()}`);
  }
}

export const calendarAPI = new CalendarAPI();

