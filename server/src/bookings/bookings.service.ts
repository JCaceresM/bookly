import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CalendarService } from "../calendar/calendar.service";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { BookingResponseDto } from "./dto/booking-response.dto";
import { ConflictCheckDto, ConflictType } from "./dto/conflict-check.dto";
import { BookingStatus } from "@prisma/client";

@Injectable()
export class BookingsService {
  constructor(
    private prisma: PrismaService,
    private calendarService: CalendarService,
  ) {}

  async create(
    userId: string,
    createBookingDto: CreateBookingDto,
  ): Promise<BookingResponseDto> {
    const { name, startTime, endTime } = createBookingDto;

    // Validate that end date is after start date
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (end <= start) {
      throw new BadRequestException("End date must be after start date");
    }

    // Validate that booking is not in the past
    if (start < new Date()) {
      throw new BadRequestException("Cannot create bookings in the past");
    }

    // Check for conflicts
    const conflictCheck = await this.checkConflicts(userId, start, end);

    if (conflictCheck.hasConflict) {
      throw new ConflictException({
        message: conflictCheck.message,
        conflicts: conflictCheck.conflicts,
      });
    }

    // Create booking
    const booking = await this.prisma.booking.create({
      data: {
        userId,
        name,
        startTime: start,
        endTime: end,
        status: BookingStatus.ACTIVE,
      },
    });

    return booking as BookingResponseDto;
  }

  async findAllByUser(
    userId: string,
    includecancelled = false,
  ): Promise<BookingResponseDto[]> {
    const whereClause: any = { userId };

    if (!includecancelled) {
      whereClause.status = BookingStatus.ACTIVE;
    }

    const bookings = await this.prisma.booking.findMany({
      where: whereClause,
      orderBy: {
        startTime: "asc",
      },
    });

    return bookings as BookingResponseDto[];
  }

  async findOne(id: string, userId: string): Promise<BookingResponseDto> {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!booking) {
      throw new NotFoundException("Booking not found");
    }

    return booking as BookingResponseDto;
  }

  async cancel(id: string, userId: string): Promise<BookingResponseDto> {
    const booking = await this.findOne(id, userId);

    if (booking.status === BookingStatus.CANCELLED) {
      throw new BadRequestException("This booking is already cancelled");
    }

    // Cancel the booking in the database
    const updatedBooking = await this.prisma.booking.update({
      where: { id },
      data: {
        status: BookingStatus.CANCELLED,
      },
    });

    return updatedBooking as BookingResponseDto;
  }

  /**
   * Check conflicts with existing bookings
   * Note: This method is extended to include conflicts with Google Calendar
   */
  async checkConflicts(
    userId: string,
    startTime: Date,
    endTime: Date,
    excludeBookingId?: string,
  ): Promise<ConflictCheckDto> {
    const conflictingBookings = await this.prisma.booking.findMany({
      where: {
        userId,
        status: BookingStatus.ACTIVE,
        id: excludeBookingId ? { not: excludeBookingId } : undefined,
        AND: [
          { startTime: { lt: endTime } }, // bookingStart < newEnd
          { endTime: { gt: startTime } }, // bookingEnd > newStart
        ],
      },
    });

    const conflicts = conflictingBookings.map((booking) => ({
      type: ConflictType.BOOKING,
      name: booking.name,
      startTime: booking.startTime,
      endTime: booking.endTime,
    }));

    // Check conflicts with Google Calendar
    try {
      const calendarConflicts =
        await this.calendarService.checkCalendarConflicts(
          userId,
          startTime,
          endTime,
        );
      conflicts.push(...(calendarConflicts as any));
    } catch (error) {
      console.error("Error checking Google Calendar:", error.message);
      // Continue without Google Calendar conflicts if there's an error
    }

    const hasConflict = conflicts.length > 0;
    const message = hasConflict
      ? `Found ${conflicts.length} conflict${conflicts.length === 1 ? "" : "s"} with your booking`
      : "No conflicts found";

    return {
      hasConflict,
      conflicts,
      message,
    };
  }

  async getStats(userId: string) {
    const [total, active, cancelled, upcoming] = await Promise.all([
      this.prisma.booking.count({
        where: { userId },
      }),
      this.prisma.booking.count({
        where: { userId, status: BookingStatus.ACTIVE },
      }),
      this.prisma.booking.count({
        where: { userId, status: BookingStatus.CANCELLED },
      }),
      this.prisma.booking.count({
        where: {
          userId,
          status: BookingStatus.ACTIVE,
          startTime: { gte: new Date() },
        },
      }),
    ]);

    return {
      total,
      active,
      cancelled,
      upcoming,
    };
  }
}
