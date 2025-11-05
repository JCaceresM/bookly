'use server';

import { CreateBookingDto } from "@/types/booking";
import { bookingsAPI } from "../api/bookings";

export async function getBookings(includeCancelled = false) {
    const data = await bookingsAPI.getBookings(includeCancelled);
    return data;
}

export async function checkConflicts(booking: CreateBookingDto) {
    const data = await bookingsAPI.checkConflicts(booking);
    return data;
}

export async function createBooking(booking: CreateBookingDto) {
    const data = await bookingsAPI.createBooking(booking);
    return data;
}

export async function cancelBooking(bookingId: string) {
    const data = await bookingsAPI.cancelBooking(bookingId);
    return data;
}

export async function getStats() {
    const data = await bookingsAPI.getStats();
    return data;
}