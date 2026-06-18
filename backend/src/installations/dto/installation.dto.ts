import { IsDateString, IsEnum, IsInt, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';
import { InstallationStatus, InstallationType } from '@prisma/client';

export class CreateInstallationDto {
  @IsUUID()
  orderId: string;

  @IsString()
  installationName: string;

  @IsOptional()
  @IsEnum(InstallationType)
  installationType?: InstallationType;

  @IsOptional()
  @IsString()
  workbenchName?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  siteDistanceKm?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  crewLoad?: number;

  @IsDateString()
  scheduledAt: string;

  @IsOptional()
  @IsEnum(InstallationStatus)
  status?: InstallationStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateInstallationDto {
  @IsOptional()
  @IsUUID()
  orderId?: string;

  @IsOptional()
  @IsString()
  installationName?: string;

  @IsOptional()
  @IsEnum(InstallationType)
  installationType?: InstallationType;

  @IsOptional()
  @IsString()
  workbenchName?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  siteDistanceKm?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  crewLoad?: number;

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @IsOptional()
  @IsEnum(InstallationStatus)
  status?: InstallationStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
