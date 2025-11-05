import { ApiProperty } from "@nestjs/swagger";
import { BookingStatus } from "@prisma/client";

export class BookingResponseDto {
  @ApiProperty({
    description: "Unique booking ID",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  id: string;

  @ApiProperty({
    description: "Owner user ID",
    example: "123e4567-e89b-12d3-a456-426614174001",
  })
  userId: string;

  @ApiProperty({
    description: "Booking name or title",
    example: "Meeting with client",
  })
  name: string;

  @ApiProperty({
    description: "Booking start date and time",
    example: "2025-11-05T10:00:00.000Z",
  })
  startTime: Date;

  @ApiProperty({
    description: "Booking end date and time",
    example: "2025-11-05T11:00:00.000Z",
  })
  endTime: Date;

  @ApiProperty({
    description: "Booking status",
    enum: BookingStatus,
    example: "ACTIVE",
  })
  status: BookingStatus;

  googleEventId?: string;

  @ApiProperty({
    description: "Creation date",
    example: "2025-11-04T10:00:00.000Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "Last update date",
    example: "2025-11-04T10:00:00.000Z",
  })
  updatedAt: Date;
}
