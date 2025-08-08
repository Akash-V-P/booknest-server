import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { HighlightService } from './highlight.service';
import { CreateHighlightDto, UpdateHighlightDto } from './dto/highlight.dto';
import { Highlight } from './highlight.interface';

@Controller('highlights')
export class HighlightController {
  constructor(private readonly highlightService: HighlightService) {}

  @Post()
  create(@Body() dto: CreateHighlightDto): Promise<Highlight> {
    return this.highlightService.create(dto);
  }

  @Get()
  findAll(): Promise<Highlight[]> {
    return this.highlightService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string): Promise<Highlight> {
    return this.highlightService.findById(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateHighlightDto,
  ): Promise<Highlight> {
    return this.highlightService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.highlightService.delete(id);
  }
}

// // Highlight.dto.ts
// import {
//   IsArray,
//   IsEnum,
//   IsNotEmpty,
//   IsOptional,
//   IsString,
//   ArrayNotEmpty,
//   ArrayUnique,
// } from 'class-validator';

// export enum HighlightType {
//   FEATURED = 'featured',
//   SALES = 'sales',
//   MONTHLY = 'monthly',
// }

// export class CreateHighlightDto {
//   @IsString()
//   @IsNotEmpty()
//   id: string;

//   @IsString()
//   @IsNotEmpty()
//   title: string;

//   @IsArray()
//   @ArrayNotEmpty()
//   @ArrayUnique()
//   @IsString({ each: true })
//   bookIds: string[];

//   @IsEnum(HighlightType)
//   type: HighlightType;
// }

// export class UpdateHighlightDto {
//   @IsString()
//   @IsOptional()
//   title?: string;

//   @IsArray()
//   @IsOptional()
//   @ArrayUnique()
//   @IsString({ each: true })
//   bookIds?: string[];

//   @IsEnum(HighlightType)
//   @IsOptional()
//   type?: HighlightType;
// }

// // ighlight.interface.ts
// export interface Highlight {
//   id: string; // Firestore document ID or custom section ID
//   title: string;
//   bookIds: string[];
//   updatedAt: string; // ISO string format
//   type: 'featured' | 'sales' | 'monthly'; // Limited to these values
// }
