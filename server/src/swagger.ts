import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { INestApplication } from "@nestjs/common";
export const swaggerConfig = (app: INestApplication, port: number) => {
  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle("Bookly API")
    .setDescription(
      "Booking system with Google Calendar integration. " +
        "Allows users to create, manage and validate bookings avoiding conflicts " +
        "with existing events in their Google calendar.",
    )
    .setVersion("1.0")
    .addTag("Auth", "Authentication and registration endpoints")
    .addTag("Users", "User management")
    .addTag("Bookings", "Booking system and time slots management")
    .addTag("Google Calendar", "Google Calendar integration")
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter your JWT token",
        in: "header",
      },
      "JWT-auth",
    )
    .setLicense("MIT", "https://opensource.org/licenses/MIT")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document, {
    customSiteTitle: "Bookly API Documentation",
    customfavIcon: "https://nestjs.com/img/logo-small.svg",
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { color: #5c6bc0; }
    `,
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: "none",
      filter: true,
      showRequestDuration: true,
      syntaxHighlight: {
        activate: true,
        theme: "monokai",
      },
      tryItOutEnabled: true,
    },
  });

  return document;
};
