import { Injectable, NotFoundException } from '@nestjs/common';
import { HighlightRepository } from './highlight.repository';
import { CreateHighlightDto, UpdateHighlightDto } from './dto/highlight.dto';
import { Highlight } from './highlight.interface';

@Injectable()
export class HighlightService {
  constructor(private readonly highlightRepository: HighlightRepository) {}

  create(dto: CreateHighlightDto): Promise<Highlight> {
    return this.highlightRepository.create(dto);
  }

  findAll(): Promise<Highlight[]> {
    return this.highlightRepository.findAll();
  }

  async findById(id: string): Promise<Highlight> {
    const highlight = await this.highlightRepository.findById(id);
    if (!highlight) throw new NotFoundException('Highlight not found');
    return highlight;
  }

  async update(id: string, dto: UpdateHighlightDto): Promise<Highlight> {
    const updated = await this.highlightRepository.update(id, dto);
    if (!updated) throw new NotFoundException('Highlight not found');
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.highlightRepository.delete(id);
  }
}
