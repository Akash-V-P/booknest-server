// Highlight.dto.ts
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';

export enum HighlightType {
  FEATURED = 'featured',
  SALES = 'sales',
  MONTHLY = 'monthly',
}

export class CreateHighlightDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  bookIds: string[];

  @IsEnum(HighlightType)
  type: HighlightType;
}

export class UpdateHighlightDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsArray()
  @IsOptional()
  @ArrayUnique()
  @IsString({ each: true })
  bookIds?: string[];

  @IsEnum(HighlightType)
  @IsOptional()
  type?: HighlightType;
}
