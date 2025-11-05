
import {
  BookingsLayout,
  BookingsContainer,
  BookingsHeader,
  BookingsTitle,
} from './views';
import Stats from '@/components/stats';
import { bookingsAPI } from '@/lib/api/bookings';
import { getSession } from '@/lib/auth/get-session';
import { redirect } from 'next/navigation';
import { BookingCalendar } from '@/components/booking-calendar';

export default async function BookingsPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect('/login');
  }

  const stats = await bookingsAPI.getStats();
  const user = session.user as { id: string };

  return (
    <BookingsLayout>
      <BookingsContainer>
        <BookingsHeader>
          <BookingsTitle variant="h3">
            📅 My Bookings
          </BookingsTitle>
        </BookingsHeader>

        <Stats stats={stats} />
        <BookingCalendar currentUserId={user.id} />
      </BookingsContainer>
    </BookingsLayout>
  );
}

