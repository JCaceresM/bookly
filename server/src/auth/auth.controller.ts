import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Req,
  Res,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { SignInDto } from "./dto/sign-in.dto";
import { RegisterDto } from "./dto/register.dto";
import { Public } from "./decorators";
import { GoogleAuthGuard } from "./guards/google-auth.guard";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Sign in with email and password",
    description: "Authenticates an existing user and returns a JWT token",
  })
  @ApiBody({ type: SignInDto })
  @ApiResponse({
    status: 200,
    description: "Successful login",
    schema: {
      example: {
        access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email: "user@example.com",
          name: "John",
          lastName: "Doe",
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: "Invalid credentials",
  })
  async signIn(@Body() signInDto: SignInDto, @Res({ passthrough: true }) res) {
    const result = await this.authService.signIn(
      signInDto.email,
      signInDto.password,
    );

    const isProduction = process.env.NODE_ENV === "production";
    const cookieOptions = {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax" as const,
      maxAge: 1 * 24 * 60 * 60 * 1000, 
      path: "/",
    };

    res.cookie("api.session_token", result.access_token, cookieOptions);

    return {
      user: result.user,
    };
  }

  @Public()
  @Post("register")
  @ApiOperation({
    summary: "Register a new user",
    description:
      "Creates a new user account with email and password. Email must be unique.",
  })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: "User registered successfully",
    schema: {
      example: {
        access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email: "new@example.com",
          name: "Mary",
          lastName: "Smith",
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: "Invalid data or email already registered",
  })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Public()
  @Get("google")
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({
    summary: "Start Google authentication",
    description:
      "Redirects the user to the Google OAuth 2.0 authentication page. " +
      "After authentication, Google will redirect to the callback.",
  })
  @ApiResponse({
    status: 302,
    description: "Redirect to Google OAuth",
  })
  async googleAuth() {
    // Guard redirects to Google
  }

  @Public()
  @Get("google/callback")
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({
    summary: "Google OAuth callback",
    description:
      "Endpoint where Google redirects after authentication. " +
      "Processes the Google token and creates/authenticates the user.",
  })
  @ApiResponse({
    status: 200,
    description: "Successful authentication with Google",
    schema: {
      example: {
        access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email: "user@gmail.com",
          name: "Charles",
          lastName: "Rodriguez",
          picture: "https://lh3.googleusercontent.com/a/...",
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: "Error in Google authentication",
  })
  async googleAuthRedirect(@Req() req, @Res() res) {
    const result = await this.authService.googleLogin(req);

    // Configurar cookie segura con el token
    const isProduction = process.env.NODE_ENV === "production";
    const cookieOptions = {
      httpOnly: true, // Previene acceso desde JavaScript (XSS)
      secure: isProduction, // Solo HTTPS en producción
      sameSite: "lax" as const, // Permite OAuth redirects (Google Calendar, etc)
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días en milisegundos
      path: "/",
    };

    res.cookie("api.session_token", result.access_token, cookieOptions);

    // Redirect to frontend SIN el token en la URL
    const frontendUrl = process.env.FRONTEND_URL;
    const redirectUrl = `${frontendUrl}/auth/callback?user=${encodeURIComponent(JSON.stringify(result.user))}`;
    return res.redirect(redirectUrl);
  }

}
