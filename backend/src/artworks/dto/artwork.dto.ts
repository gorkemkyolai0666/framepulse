import { IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { ArtworkCondition, ArtworkStatus } from '@prisma/client';

export class CreateArtworkDto {
  @IsString()
  pieceTitle: string;

  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  mediumType?: string;

  @IsOptional()
  @IsEnum(ArtworkCondition)
  condition?: ArtworkCondition;

  @IsOptional()
  @IsEnum(ArtworkStatus)
  status?: ArtworkStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  linearMeter?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateArtworkDto {
  @IsOptional()
  @IsString()
  pieceTitle?: string;

  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  mediumType?: string;

  @IsOptional()
  @IsEnum(ArtworkCondition)
  condition?: ArtworkCondition;

  @IsOptional()
  @IsEnum(ArtworkStatus)
  status?: ArtworkStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  linearMeter?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
