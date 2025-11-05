import { ApiProperty } from "@nestjs/swagger";

export const ConflictType = {
  BOOKING: "booking",
  CALENDAR: "calendar",
} as const;
export class ConflictCheckDto {
  @ApiProperty({
    description: "Indicates if there are conflicts with the booking",
    example: true,
  })
  hasConflict: boolean;

  @ApiProperty({
    description: "List of found conflicts",
    type: [Object],
    example: [
      {
        type: "booking",
        name: "Team meeting",
        startTime: "2025-11-05T10:30:00.000Z",
        endTime: "2025-11-05T11:30:00.000Z",
      },
    ],
  })
  conflicts: Array<{
    type: (typeof ConflictType)[keyof typeof ConflictType];
    name: string;
    startTime: Date;
    endTime: Date;
  }>;

  @ApiProperty({
    description: "Descriptive message",
    example: "2 conflicts found with your booking",
  })
  message: string;
}
