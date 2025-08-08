import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';
import { Comment } from './comment.interface';

@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  async createComment(@Body() dto: CreateCommentDto): Promise<{ id: string }> {
    const id = await this.commentService.createComment(dto);
    return { id };
  }

  @Get(':id')
  async getCommentById(@Param('id') id: string): Promise<Comment> {
    return await this.commentService.getCommentById(id);
  }

  @Patch(':id')
  async updateComment(
    @Param('id') id: string,
    @Body() dto: UpdateCommentDto,
  ): Promise<{ message: string }> {
    await this.commentService.updateComment(id, dto);
    return { message: 'Comment updated successfully' };
  }

  @Delete(':id')
  async deleteComment(@Param('id') id: string): Promise<{ message: string }> {
    await this.commentService.deleteComment(id);
    return { message: 'Comment deleted successfully' };
  }

  @Get('/book/:bookId')
  async getCommentsByBook(@Param('bookId') bookId: string): Promise<Comment[]> {
    return await this.commentService.getCommentsByBook(bookId);
  }

  @Get()
  async getAllComments(): Promise<Comment[]> {
    return await this.commentService.getAllComments();
  }
}
