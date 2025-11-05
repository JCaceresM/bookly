import { Injectable } from "@nestjs/common";
import { UpdateUserDto } from "./dto/update-user.dto";
import { PrismaService } from "../prisma/prisma.service";
import { RegisterDto } from "../auth/dto/register.dto";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: RegisterDto) {
    return this.prisma.user.create({
      data: {
        email: createUserDto.email,
        password: createUserDto.password,
        name: createUserDto.name,
        lastName: createUserDto.lastName,
        authId: createUserDto.email,
      },
    });
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async findByGoogleId(googleId: string) {
    return this.prisma.user.findUnique({
      where: { googleId },
    });
  }

  async createGoogleUser(data: {
    email: string;
    googleId: string;
    name: string;
    lastName: string;
    picture?: string;
  }) {
    return this.prisma.user.create({
      data: {
        email: data.email,
        googleId: data.googleId,
        name: data.name,
        lastName: data.lastName,
        picture: data.picture,
        authId: data.googleId,
        provider: "google",
        password: null, // Google users don't have local password
      },
    });
  }

  async linkGoogleAccount(userId: string, googleId: string, picture?: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        googleId,
        picture,
        provider: "google",
      },
    });
  }
}
