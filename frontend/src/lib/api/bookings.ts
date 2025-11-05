import type {
  Booking,
  CreateBookingDto,
  BookingStats,
  ConflictCheckResponse,
} from '@/types/booking';
import { getClient } from '../auth/get-session';

class BookingsAPI {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const client = await getClient();   
    
    // Add Content-Type for requests with body
    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string> || {}),
    };
    
    if (options.body) {
      headers['Content-Type'] = 'application/json';
    }
    
    // BaseClient uses /api/ as base, and we need /bookings
    // So we pass 'bookings/...' as path
    const response = await client.fetch(`bookings${endpoint}`, {
      ...options,
      headers,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }


  async getBookings(includeCancelled = false): Promise<Booking[]> {
    const query = includeCancelled ? '?includeCancelled=true' : '';
    return this.request<Booking[]>(`${query}`);
  }

 
  async getBooking(id: string): Promise<Booking> {
    return this.request<Booking>(`/${id}`);
  }

  async createBooking(data: CreateBookingDto): Promise<Booking> {
    return this.request<Booking>('', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }


  async cancelBooking(id: string): Promise<Booking> {
    return this.request<Booking>(`/${id}`, {
      method: 'DELETE',
    });
  }

 
  async checkConflicts(data: CreateBookingDto): Promise<ConflictCheckResponse> {
    return this.request<ConflictCheckResponse>('/check-conflicts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }


  async getStats(): Promise<BookingStats> {
    return this.request<BookingStats>('/stats');
  }
}

export const bookingsAPI = new BookingsAPI();
