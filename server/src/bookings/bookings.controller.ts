import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";
import { BookingsService } from "./bookings.service";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { BookingResponseDto } from "./dto/booking-response.dto";
import { ConflictCheckDto } from "./dto/conflict-check.dto";
import { AuthGuard } from "../auth/guards/auth.guard";
import { CurrentUser } from "../auth/decorators";

@ApiTags("Bookings")
@ApiBearerAuth("JWT-auth")
@UseGuards(AuthGuard)
@Controller("bookings")
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new booking" })
  @ApiResponse({
    status: 201,
    description: "Booking created successfully",
    type: BookingResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: "Invalid data",
  })
  @ApiResponse({
    status: 409,
    description: "Conflict: the booking overlaps with another existing one",
  })
  async create(
    @CurrentUser() user: any,
    @Body() createBookingDto: CreateBookingDto,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.create(user.sub, createBookingDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all user bookings" })
  @ApiQuery({
    name: "includeCancelled",
    required: false,
    type: Boolean,
    description: "Include cancelled bookings",
  })
  @ApiResponse({
    status: 200,
    description: "List of bookings",
    type: [BookingResponseDto],
  })
  async findAll(
    @CurrentUser() user: any,
    @Query("includeCancelled") includeCancelled?: string,
  ): Promise<BookingResponseDto[]> {
    const includeCanc = includeCancelled === "true";
    return this.bookingsService.findAllByUser(user.sub, includeCanc);
  }

  @Get("stats")
  @ApiOperation({ summary: "Get user booking statistics" })
  @ApiResponse({
    status: 200,
    description: "Booking statistics",
  })
  async getStats(@CurrentUser() user: any) {
    return this.bookingsService.getStats(user.sub);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a specific booking" })
  @ApiResponse({
    status: 200,
    description: "Booking found",
    type: BookingResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Booking not found",
  })
  async findOne(
    @Param("id") id: string,
    @CurrentUser() user: any,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.findOne(id, user.sub);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Cancel a booking" })
  @ApiResponse({
    status: 200,
    description: "Booking cancelled successfully",
    type: BookingResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: "Booking not found",
  })
  @ApiResponse({
    status: 400,
    description: "Booking is already cancelled",
  })
  async cancel(
    @Param("id") id: string,
    @CurrentUser() user: any,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.cancel(id, user.sub);
  }

  @Post("check-conflicts")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Check conflicts before creating a booking",
  })
  @ApiResponse({
    status: 200,
    description: "Conflict check result",
    type: ConflictCheckDto,
  })
  async checkConflicts(
    @CurrentUser() user: any,
    @Body() createBookingDto: CreateBookingDto,
  ): Promise<ConflictCheckDto> {
    const startTime = new Date(createBookingDto.startTime);
    const endTime = new Date(createBookingDto.endTime);

    return this.bookingsService.checkConflicts(user.sub, startTime, endTime);
  }
}
