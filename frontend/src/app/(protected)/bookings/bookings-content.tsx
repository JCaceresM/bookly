'use client';

import Stats from '@/components/stats';
import { BookingCalendar } from '@/components/booking-calendar';
import useStats from '@/hooks/use-stats';

interface BookingsContentProps {
  currentUserId: string;
}

export default function BookingsContent({ currentUserId }: BookingsContentProps) {
  const { stats, refreshStats } = useStats();

  return (
    <>
      <Stats stats={stats} />
      <BookingCalendar 
        currentUserId={currentUserId} 
        onStatsChange={refreshStats}
      />
    </>
  );
}

