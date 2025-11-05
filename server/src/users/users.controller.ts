import { Controller, Get, Body, Patch, Param } from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from "@nestjs/swagger";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CurrentUser } from "../auth/decorators";

@ApiTags("Users")
@ApiBearerAuth("JWT-auth")
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get("me")
  @ApiOperation({
    summary: "Get authenticated user profile",
    description: "Returns current user information based on JWT token",
  })
  @ApiResponse({
    status: 200,
    description: "User profile",
    schema: {
      example: {
        id: "123e4567-e89b-12d3-a456-426614174000",
        email: "user@example.com",
        name: "John",
        lastName: "Doe",
        picture: "https://lh3.googleusercontent.com/a/...",
        provider: "google",
        createdAt: "2025-11-04T10:00:00.000Z",
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: "No autorizado - Token inválido o expirado",
  })
  getProfile(@CurrentUser() user: any) {
    return this.usersService.findOne(user.sub);
  }

  @Patch(":id")
  @ApiOperation({
    summary: "Update user information",
    description: "Partially updates user data",
  })
  @ApiParam({
    name: "id",
    description: "Unique user ID (UUID)",
    example: "123e4567-e89b-12d3-a456-426614174000",
  })
  @ApiResponse({
    status: 200,
    description: "User updated successfully",
  })
  @ApiResponse({
    status: 404,
    description: "User not found",
  })
  update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }
}
