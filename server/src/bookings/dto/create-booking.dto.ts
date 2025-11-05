import { IsString, IsNotEmpty, IsDateString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateBookingDto {
  @ApiProperty({
    description: "Booking name or title",
    example: "Meeting with client",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: "Booking start date and time (ISO 8601)",
    example: "2025-11-05T10:00:00Z",
  })
  @IsDateString()
  @IsNotEmpty()
  startTime: string;

  @ApiProperty({
    description: "Booking end date and time (ISO 8601)",
    example: "2025-11-05T11:00:00Z",
  })
  @IsDateString()
  @IsNotEmpty()
  endTime: string;
}
