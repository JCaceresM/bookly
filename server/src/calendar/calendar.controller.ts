import {
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
  Redirect,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";
import { CalendarService } from "./calendar.service";
import { AuthGuard } from "../auth/guards/auth.guard";
import { CurrentUser } from "../auth/decorators";
import { Public } from "src/auth/decorators";

@ApiTags("Google Calendar")
@ApiBearerAuth("JWT-auth")
@UseGuards(AuthGuard)
@Controller("calendar")
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Get("connect")
  @ApiOperation({ summary: "Get URL to connect Google Calendar" })
  @ApiResponse({
    status: 200,
    description: "Google authorization URL",
  })
  async getConnectUrl(@CurrentUser() user: any) {
    const authUrl = this.calendarService.getAuthorizationUrl(user.sub);
    return {
      authUrl,
      message: "Visit this URL to authorize access to your Google Calendar",
    };
  }
  @Public()
  @Get("callback")
  @Redirect()
  @ApiOperation({ summary: "Google Calendar authorization callback" })
  @ApiQuery({ name: "code", required: true, description: "Authorization code" })
  @ApiQuery({ name: "state", required: true, description: "User ID" })
  @ApiResponse({
    status: 302,
    description: "Redirects to frontend after connecting",
  })
  async handleCallback(
    @Query("code") code: string,
    @Query("state") userId: string,
  ) {
    const frontendUrl = process.env.FRONTEND_URL;

    if (!code || !userId) {
      return {
        url: `${frontendUrl}/calendar/callback?calendar_error=invalid_params`,
      };
    }

    try {
      await this.calendarService.connectCalendar(userId, code);
      return {
        url: `${frontendUrl}/calendar/callback?calendar_connected=true`,
      };
    } catch (error) {
      return {
        url: `${frontendUrl}/calendar/callback?calendar_error=${encodeURIComponent(error.message)}`,
      };
    }
  }

  @Post("disconnect")
  @ApiOperation({ summary: "Disconnect Google Calendar" })
  @ApiResponse({
    status: 200,
    description: "Calendar disconnected successfully",
  })
  async disconnect(@CurrentUser() user: any) {
    return this.calendarService.disconnectCalendar(user.sub);
  }

  @Get("status")
  @ApiOperation({ summary: "Get Google Calendar connection status" })
  @ApiResponse({
    status: 200,
    description: "Connection status",
  })
  async getStatus(@CurrentUser() user: any) {
    return this.calendarService.getConnectionStatus(user.sub);
  }

  @Get("events")
  @ApiOperation({
    summary: "Get calendar events in a time range",
  })
  @ApiQuery({
    name: "startTime",
    required: true,
    description: "Start date (ISO 8601)",
  })
  @ApiQuery({
    name: "endTime",
    required: true,
    description: "End date (ISO 8601)",
  })
  @ApiResponse({
    status: 200,
    description: "List of calendar events",
  })
  async getEvents(
    @CurrentUser() user: any,
    @Query("startTime") startTime: string,
    @Query("endTime") endTime: string,
  ) {
    const start = new Date(startTime);
    const end = new Date(endTime);

    const events = await this.calendarService.getCalendarEvents(
      user.sub,
      start,
      end,
    );

    return {
      events,
      count: events.length,
      range: {
        start: startTime,
        end: endTime,
      },
    };
  }
}
