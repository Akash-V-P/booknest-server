import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  BadRequestException,
} from '@nestjs/common';
import { UserService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { User } from './users.interface';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<{ id: string }> {
    const id = await this.userService.createUser(dto);
    return { id };
  }

  @Get(':id')
  async getUserById(@Param('id') id: string): Promise<User> {
    return this.userService.getUserById(id);
  }

  @Get('firebase/:firebaseUid')
  async getUserByFirebaseUid(
    @Param('firebaseUid') firebaseUid: string,
  ): Promise<User> {
    return this.userService.getUserByFirebaseUid(firebaseUid);
  }

  @Patch(':id')
  async updateUser(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<{ message: string }> {
    await this.userService.updateUser(id, dto);
    return { message: 'User updated successfully' };
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<{ message: string }> {
    await this.userService.deleteUser(id);
    return { message: 'User deleted successfully' };
  }

  @Get()
  async getAllUsers(): Promise<User[]> {
    return this.userService.getAllUsers();
  }

  @Post('add-book')
  async addBookToUser(
    @Body() body: { firebaseUid: string; bookId: string },
  ): Promise<{ message: string }> {
    const { firebaseUid, bookId } = body;

    if (!firebaseUid || !bookId) {
      throw new BadRequestException('firebaseUid and bookId are required');
    }

    await this.userService.addBookToUser(firebaseUid, bookId);

    return { message: 'Book successfully added to user' };
  }
}

// dto:
// import {
//   IsString,
//   IsNotEmpty,
//   IsNumber,
//   IsOptional,
//   IsUrl,
// } from 'class-validator';

// export class CreateUserDto {
//   @IsString()
//   @IsNotEmpty()
//   firebaseUid: string;

//   @IsString()
//   @IsNotEmpty()
//   email: string;

//   @IsString()
//   @IsNotEmpty()
//   username: string;

//   @IsString()
//   @IsOptional()
//   @IsUrl()
//   profilePicture?: string;

//   @IsString()
//   @IsOptional()
//   bio?: string;

//   @IsNumber()
//   @IsOptional()
//   booksCount?: number;

//   @IsNumber()
//   @IsOptional()
//   followerCount?: number;
// }

// export class UpdateUserDto {
//   @IsString()
//   @IsOptional()
//   username?: string;

//   @IsString()
//   @IsOptional()
//   @IsUrl()
//   profilePicture?: string;

//   @IsString()
//   @IsOptional()
//   bio?: string;

//   @IsNumber()
//   @IsOptional()
//   booksCount?: number;

//   @IsNumber()
//   @IsOptional()
//   followerCount?: number;
// }

// interface:
// export interface User {
//   id: string;
//   firebaseUid: string;
//   email: string;
//   username: string;
//   profilePicture?: string;
//   bio?: string;
//   booksCount: number;
//   followerCount: number;
//   createdAt: string;
//   updatedAt: string;
// }
