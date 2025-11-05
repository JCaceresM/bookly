'use client';

import { Typography, IconButton, Box } from '@mui/material';
import { format, addDays, isSameDay, startOfDay, startOfWeek } from 'date-fns';
import { enUS } from 'date-fns/locale';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';
import { DateSelectorContainer, DateCard, NavButton } from './views';
import { useState } from 'react';

interface DateSelectorProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const [currentDate, setCurrentDate] = useState(selectedDate);
  const generateDays = () => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };


  const days = generateDays();
  const today = startOfDay(new Date());

  const handlePrevWeek = () => {
    setCurrentDate(addDays(currentDate, -7));
  };

  const handleNextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };

  const handleToday = () => {
    setCurrentDate(today);
  };

  return (
    <Box >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight={600}>
          {format(currentDate, "MMMM yyyy", { locale: enUS })}
        </Typography>
        <Box display="flex" gap={1}>
          <NavButton
            variant="outlined"
            size="small"
            onClick={handleToday}
            startIcon={<TodayIcon />}
          >
            Today
          </NavButton>
          <IconButton onClick={handlePrevWeek} size="small">
            <ChevronLeftIcon />
          </IconButton>
          <IconButton onClick={handleNextWeek} size="small">
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>

      <DateSelectorContainer>
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const isToday = isSameDay(day, today);

          return (
            <DateCard
              key={day.toISOString()}
              selected={isSelected}
              onClick={() => onDateChange(day)}
              elevation={isSelected ? 4 : 1}
            >
              <Typography
                variant="caption"
                color={isSelected ? 'primary' : 'text.secondary'}
                fontWeight={isSelected ? 600 : 400}
              >
                {format(day, 'EEE', { locale: enUS }).toUpperCase()}
              </Typography>
              <Typography
                variant="h5"
                fontWeight={700}
                color={isSelected ? 'primary' : 'text.primary'}
              >
                {format(day, 'd')}
              </Typography>
              {isToday && (
                <Typography variant="caption" color="primary" fontWeight={600}>
                  TODAY
                </Typography>
              )}
            </DateCard>
          );
        })}
      </DateSelectorContainer>
    </Box>
  );
}

