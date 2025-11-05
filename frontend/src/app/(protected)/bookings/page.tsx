
import {
  BookingsLayout,
  BookingsContainer,
  BookingsHeader,
  BookingsTitle,
} from './views';
import { getSession } from '@/lib/auth/get-session';
import { redirect } from 'next/navigation';
import BookingsContent from './bookings-content';
export default async function BookingsPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect('/login');
  }

  const user = session.user as { id: string };

  return (
    <BookingsLayout>
      <BookingsContainer>
        <BookingsHeader>
          <BookingsTitle variant="h3">
            📅 My Bookings
          </BookingsTitle>
        </BookingsHeader>

        <BookingsContent currentUserId={user.id} />
      </BookingsContainer>
    </BookingsLayout>
  );
}

