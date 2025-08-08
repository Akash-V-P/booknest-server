import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './users.repository';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { User } from './users.interface';
import { BroadcastService } from 'src/broadcast/broadcast.service';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly broadcastService: BroadcastService,
  ) {}

  async createUser(dto: CreateUserDto): Promise<string> {
    const user: User = {
      id: this.userRepository.generateId(),
      ...dto,
      booksCount: dto.booksCount ?? 0,
      followerCount: dto.followerCount ?? 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const userId = await this.userRepository.createUser(user);

    await this.broadcastService.createBroadcast(userId, {
      authorName: user.username,
      authorProfilePicture: user.profilePicture || '',
      title: `${user.username}'s Announcement Channel`,
      description: `Welcome to ${user.username}'s official announcement channel!`,
      isMessagingEnabled: false,
      authorId: userId,
    });

    return userId;
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepository.getUserById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User> {
    const user = await this.userRepository.getUserByFirebaseUid(firebaseUid);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<void> {
    const user = await this.getUserById(id);
    const updates = {
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    await this.userRepository.updateUser(user.id, updates);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.getUserById(id);
    if (!user) throw new NotFoundException('User not found');
    await this.userRepository.deleteUser(id);
  }

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.getAllUsers();
  }

  async addBookToUser(firebaseUid: string, bookId: string): Promise<void> {
    return this.userRepository.addBookToUser(firebaseUid, bookId);
  }
}
