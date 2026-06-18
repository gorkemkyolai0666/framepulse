import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { MouldingCategory, MouldingStatus } from '@prisma/client';

export class CreateMouldingDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsEnum(MouldingCategory)
  mouldingCategory?: MouldingCategory;

  @IsOptional()
  @IsEnum(MouldingStatus)
  status?: MouldingStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  shelfLifeDays?: number;

  @IsNumber()
  @Min(0)
  pricePerMeter: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  leadDays?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateMouldingDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsEnum(MouldingCategory)
  mouldingCategory?: MouldingCategory;

  @IsOptional()
  @IsEnum(MouldingStatus)
  status?: MouldingStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  shelfLifeDays?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  pricePerMeter?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  leadDays?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
