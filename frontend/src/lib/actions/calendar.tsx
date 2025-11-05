"use server";
import { calendarAPI } from "../api/calendar";

export const connectCalendar = async () => {
  const data = await calendarAPI.getConnectUrl();
  return data;
};

export const disconnectCalendar = async () => {
  const data = await calendarAPI.disconnect();
  return data;
};

export const refreshCalendarStatus = async () => {
  const data = await calendarAPI.getConnectionStatus();
  return data;
};

export const getCalendarEvents = async (startTime: string, endTime: string) => {
  const events = await calendarAPI.getEvents(startTime, endTime);
  return events;
};

export const getCalendarConnectUrl = async () => {
  const data = await calendarAPI.getConnectUrl();
  return data;
};
