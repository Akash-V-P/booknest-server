import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentRepository } from './comment.repository';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';
import { Comment } from './comment.interface';

@Injectable()
export class CommentService {
  constructor(private readonly commentRepository: CommentRepository) {}

  async createComment(dto: CreateCommentDto): Promise<string> {
    const id = this.commentRepository.generateId();
    const comment: Comment = {
      id,
      bookId: dto.bookId,
      bookTitle: dto.bookTitle,
      comment: dto.comment,
      userId: dto.userId,
      userName: dto.userName,
      userProfilePicture: dto.userProfilePicture,
      createdAt: new Date().toISOString(),
    };

    return await this.commentRepository.createComment(comment);
  }

  async getCommentById(id: string): Promise<Comment> {
    const comment = await this.commentRepository.getCommentById(id);
    if (!comment)
      throw new NotFoundException(`Comment with ID ${id} not found`);
    return comment;
  }

  async updateComment(id: string, updateDto: UpdateCommentDto): Promise<void> {
    const existing = await this.commentRepository.getCommentById(id);
    if (!existing)
      throw new NotFoundException(`Comment with ID ${id} not found`);
    await this.commentRepository.updateComment(id, updateDto);
  }

  async deleteComment(id: string): Promise<void> {
    const existing = await this.commentRepository.getCommentById(id);
    if (!existing)
      throw new NotFoundException(`Comment with ID ${id} not found`);
    await this.commentRepository.deleteComment(id);
  }

  async getCommentsByBook(bookId: string): Promise<Comment[]> {
    return await this.commentRepository.getCommentsByBook(bookId);
  }

  async getAllComments(): Promise<Comment[]> {
    return await this.commentRepository.getAllComments();
  }
}
