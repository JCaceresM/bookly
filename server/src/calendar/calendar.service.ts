import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../prisma/prisma.service";
import { google } from "googleapis";
import { OAuth2Client } from "google-auth-library";

@Injectable()
export class CalendarService {
  private oauth2Client: OAuth2Client;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.oauth2Client = new google.auth.OAuth2(
      this.configService.get("GOOGLE_CLIENT_ID"),
      this.configService.get("GOOGLE_CLIENT_SECRET"),
      this.configService.get("GOOGLE_CALLBACK_URL"),
    );
  }

  getAuthorizationUrl(userId: string): string {
    const scopes = [
      "https://www.googleapis.com/auth/calendar.readonly",
      "https://www.googleapis.com/auth/calendar.events",
    ];

    const callbackUrl = this.configService.get("GOOGLE_CALENDAR_CALLBACK_URL");

    // Create a new OAuth client with the correct callback URL
    const oauth2ClientForAuth = new google.auth.OAuth2(
      this.configService.get("GOOGLE_CLIENT_ID"),
      this.configService.get("GOOGLE_CLIENT_SECRET"),
      callbackUrl,
    );

    const authUrl = oauth2ClientForAuth.generateAuthUrl({
      access_type: "offline",
      scope: scopes,
      state: userId, // Use state to identify the user
      prompt: "consent", // Force consent prompt to get refresh token
    });

    return authUrl;
  }

  async connectCalendar(userId: string, code: string) {
    try {
      // Use the same OAuth client used to generate the authorization URL
      const callbackUrl = this.configService.get(
        "GOOGLE_CALENDAR_CALLBACK_URL",
      );

      const oauth2ClientForCallback = new google.auth.OAuth2(
        this.configService.get("GOOGLE_CLIENT_ID"),
        this.configService.get("GOOGLE_CLIENT_SECRET"),
        callbackUrl,
      );

      // Exchange code for tokens
      const { tokens } = await oauth2ClientForCallback.getToken(code);

      if (!tokens.access_token || !tokens.refresh_token) {
        throw new BadRequestException("Could not obtain access tokens");
      }

      const tokenExpiry = tokens.expiry_date
        ? new Date(tokens.expiry_date)
        : new Date(Date.now() + 3600 * 1000); // 1 hour default

      // Save or update connection in database
      const connection = await this.prisma.googleCalendarConnection.upsert({
        where: { userId },
        update: {
          accessToken: tokens.access_token,
          refreshToken: tokens.refresh_token,
          tokenExpiry,
          isConnected: true,
          scope: tokens.scope || "",
        },
        create: {
          userId,
          accessToken: tokens.access_token,
          refreshToken: tokens.refresh_token,
          tokenExpiry,
          isConnected: true,
          scope: tokens.scope || "",
        },
      });

      return {
        success: true,
        message: "Google Calendar connected successfully",
        connection: {
          id: connection.id,
          isConnected: connection.isConnected,
          createdAt: connection.createdAt,
        },
      };
    } catch (error) {
      throw new InternalServerErrorException(
        "Error connecting to Google Calendar: " + error.message,
      );
    }
  }

  async disconnectCalendar(userId: string) {
    const connection = await this.prisma.googleCalendarConnection.findUnique({
      where: { userId },
    });

    if (!connection) {
      throw new BadRequestException("No active Calendar connection");
    }

    // Revoke token in Google
    try {
      this.oauth2Client.setCredentials({
        access_token: connection.accessToken,
        refresh_token: connection.refreshToken,
      });
      await this.oauth2Client.revokeCredentials();
    } catch (error) {
      console.error("Error revoking credentials:", error.message);
    }

    // Delete connection from database
    await this.prisma.googleCalendarConnection.delete({
      where: { userId },
    });

    return {
      success: true,
      message: "Google Calendar disconnected successfully",
    };
  }

  async getConnectionStatus(userId: string) {
    const connection = await this.prisma.googleCalendarConnection.findUnique({
      where: { userId },
    });

    if (!connection) {
      return {
        isConnected: false,
        message: "Google Calendar is not connected",
      };
    }

    // Check if token is expired
    const isExpired = connection.tokenExpiry < new Date();

    return {
      isConnected: connection.isConnected && !isExpired,
      connectedAt: connection.createdAt,
      tokenExpiry: connection.tokenExpiry,
      isExpired,
      message: connection.isConnected
        ? "Google Calendar is connected"
        : "Google Calendar is disconnected",
    };
  }

  async refreshAccessToken(userId: string): Promise<string> {
    const connection = await this.prisma.googleCalendarConnection.findUnique({
      where: { userId },
    });

    if (!connection) {
      throw new BadRequestException("No active Calendar connection");
    }

    // If token is not expired, return it
    if (connection.tokenExpiry > new Date()) {
      return connection.accessToken;
    }

    try {
      // Configure OAuth client with refresh token
      this.oauth2Client.setCredentials({
        refresh_token: connection.refreshToken,
      });

      // Refresh token
      const { credentials } = await this.oauth2Client.refreshAccessToken();

      if (!credentials.access_token) {
        throw new Error("Could not obtain new access token");
      }

      const newTokenExpiry = credentials.expiry_date
        ? new Date(credentials.expiry_date)
        : new Date(Date.now() + 3600 * 1000);

      // Update in database
      await this.prisma.googleCalendarConnection.update({
        where: { userId },
        data: {
          accessToken: credentials.access_token,
          tokenExpiry: newTokenExpiry,
        },
      });

      return credentials.access_token;
    } catch (error) {
      // If refresh fails, mark as disconnected
      await this.prisma.googleCalendarConnection.update({
        where: { userId },
        data: { isConnected: false },
      });

      throw new InternalServerErrorException(
        "Error refreshing token. Please reconnect your Google Calendar.",
      );
    }
  }

  async getCalendarEvents(userId: string, startTime: Date, endTime: Date) {
    try {
      const accessToken = await this.refreshAccessToken(userId);

      // Configure OAuth client
      this.oauth2Client.setCredentials({
        access_token: accessToken,
      });

      // Create Calendar API client
      const calendar = google.calendar({
        version: "v3",
        auth: this.oauth2Client,
      });

      // Get events
      const response = await calendar.events.list({
        calendarId: "primary",
        timeMin: startTime.toISOString(),
        timeMax: endTime.toISOString(),
        singleEvents: true,
        orderBy: "startTime",
      });

      const events = response.data.items || [];

      return events.map((event) => ({
        id: event.id,
        summary: event.summary || "Untitled",
        start: event.start?.dateTime || event.start?.date,
        end: event.end?.dateTime || event.end?.date,
        status: event.status,
      }));
    } catch (error) {
      console.error("Error getting calendar events:", error.message);
      throw new InternalServerErrorException("Error getting calendar events");
    }
  }

  async checkCalendarConflicts(
    userId: string,
    startTime: Date,
    endTime: Date,
  ): Promise<
    Array<{
      type: "calendar";
      name: string;
      startTime: Date;
      endTime: Date;
    }>
  > {
    try {
      // Check if user has Calendar connected
      const connection = await this.prisma.googleCalendarConnection.findUnique({
        where: { userId },
      });

      if (!connection || !connection.isConnected) {
        return []; // No connection, no conflicts
      }

      // Get events in time range
      const events = await this.getCalendarEvents(userId, startTime, endTime);

      // Filter events that overlap with the given range
      const conflicts = events
        .filter((event) => {
          if (!event.start || !event.end) return false;

          const eventStart = new Date(event.start);
          const eventEnd = new Date(event.end);

          // Check if there's actual overlap (not including edges that only touch)
          // Standard formula: eventStart < newEnd AND eventEnd > newStart
          return eventStart < endTime && eventEnd > startTime;
        })
        .map((event) => ({
          type: "calendar" as const,
          name: event.summary,
          startTime: new Date(event.start!),
          endTime: new Date(event.end!),
        }));

      return conflicts;
    } catch (error) {
      console.error("Error checking calendar conflicts:", error.message);
      // In case of error, return empty array to not block the booking
      return [];
    }
  }
}
