import { BookingStats } from "@/types/booking";
import { useEffect, useState } from "react";
import { getStats } from "@/lib/actions/booking";
const useStats = () => {
  const [stats, setStats] = useState<BookingStats | null>(null);
  useEffect(() => {
    const fetchStats = async () => {
      const stats = await getStats();
      setStats(stats);
    };
    fetchStats();
  }, []);
  const refreshStats = async () => {
    const stats = await getStats();
    setStats(stats);
  };
  return {
    stats,
    refreshStats
  };
};  

export default useStats;