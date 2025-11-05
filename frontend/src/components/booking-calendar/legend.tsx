'use client';

import { Typography } from '@mui/material';
import { LegendContainer, LegendItem, LegendDot } from './views';

interface LegendProps {
  availableCount: number;
  occupiedCount: number;
  myCount: number;
  calendarEventCount: number;
  conflictCount?: number;
}

export function Legend({ availableCount, occupiedCount, myCount, calendarEventCount, conflictCount = 0 }: LegendProps) {
  return (
    <>
    <LegendContainer>
      <LegendItem>
        <LegendDot color="#4caf50" />
        <Typography variant="body2">
          Available ({availableCount})
        </Typography>
      </LegendItem>
      <LegendItem>
        <LegendDot color="#9e9e9e" />
        <Typography variant="body2">
          Occupied ({occupiedCount})
        </Typography>
      </LegendItem>
      <LegendItem>
        <LegendDot color="#2196f3" />
        <Typography variant="body2">
          My Booking ({myCount})
        </Typography>
      </LegendItem>
      {calendarEventCount > 0 && (
        <LegendItem>
          <LegendDot color="#ff9800" />
          <Typography variant="body2">
            Calendar Event ({calendarEventCount})
          </Typography>
        </LegendItem>
      )}
      {conflictCount > 0 && (
        <LegendItem>
          <LegendDot color="#f44336" />
          <Typography variant="body2">
            ⚠️ Conflict ({conflictCount})
          </Typography>
        </LegendItem>
      )}
    </LegendContainer>
    
 </>
  );
}