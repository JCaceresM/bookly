'use client';

import { useState, useEffect, useCallback } from 'react';
import { CalendarConnectionStatus } from '@/types/calendar';
import { toast } from 'react-toastify';
import { disconnectCalendar, getCalendarConnectUrl, refreshCalendarStatus } from '@/lib/actions/calendar';

interface UseGoogleCalendarReturn {
  isConnected: boolean;
  isLoading: boolean;
  connectionStatus: CalendarConnectionStatus | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  refreshStatus: () => Promise<void>;
}

export function useGoogleCalendar(): UseGoogleCalendarReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<CalendarConnectionStatus | null>(null);

  const loadConnectionStatus = useCallback(async () => {
    try {
      setIsLoading(true);
      const status = await refreshCalendarStatus();
      setConnectionStatus(status);
      setIsConnected(status.isConnected);
    } catch  {
      setIsConnected(false);
      setConnectionStatus(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConnectionStatus();
  }, [loadConnectionStatus]);

  const connect = useCallback(async () => {
    try {
      const { authUrl } = await getCalendarConnectUrl();
      
      window.location.href = authUrl;
    } catch (error: unknown) {
      toast.error('Error connecting to Google Calendar');
    }
  }, []);

  const disconnect = useCallback(async () => {
    try {
      await disconnectCalendar();
      toast.success('Google Calendar disconnected');
      setIsConnected(false);
      setConnectionStatus(null);
      await loadConnectionStatus();
    } catch (error: unknown) {
      toast.error('Error disconnecting Google Calendar');
    }
  }, [loadConnectionStatus]);

  const refreshStatus = useCallback(async () => {
    await loadConnectionStatus();
  }, [loadConnectionStatus]);

  return {
    isConnected,
    isLoading,
    connectionStatus,
    connect,
    disconnect,
    refreshStatus,
  };
}

