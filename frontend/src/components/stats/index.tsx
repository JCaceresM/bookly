import { StatsContainer, StatCard, StatValue, StatLabel } from './views';
import { BookingStats } from '@/types/booking';
const Stats = ( { stats }: { stats: BookingStats | null } ) => {

  return (
    <StatsContainer>
    <StatCard elevation={3}>
      <StatValue>{stats?.total || 0}</StatValue>
      <StatLabel>Total</StatLabel>
    </StatCard>
    <StatCard elevation={3}>
      <StatValue>{stats?.active || 0}</StatValue>
      <StatLabel>Active</StatLabel>
    </StatCard>
    <StatCard elevation={3}>
      <StatValue>{stats?.upcoming || 0}</StatValue>
      <StatLabel>Upcoming</StatLabel>
    </StatCard>
    <StatCard elevation={3}>
      <StatValue>{stats?.cancelled || 0}</StatValue>
      <StatLabel>Cancelled</StatLabel>
    </StatCard>
  </StatsContainer>
  )
}

export default Stats;