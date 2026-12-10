import { IsBoolean, IsDateString, IsEnum, IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';
import { EnglishLevel, LearningGoal } from '@ai-platform/types';

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  firstName?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  lastName?: string | null;

  @ValidateIf((_, value) => value !== null && value !== undefined && value !== '')
  @IsString()
  @IsOptional()
  avatarUrl?: string | null;

  @ValidateIf((_, value) => value !== null && value !== undefined && value !== '')
  @IsDateString()
  @IsOptional()
  birthDate?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  country?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  nativeLanguage?: string | null;

  @IsEnum(EnglishLevel)
  @IsOptional()
  englishLevel?: EnglishLevel;

  @IsEnum(LearningGoal)
  @IsOptional()
  learningGoal?: LearningGoal;
}

export class UpdateSettingsDto {
  @IsString()
  @IsOptional()
  @MaxLength(10)
  preferredLanguage?: string;

  @IsBoolean()
  @IsOptional()
  notificationEnabled?: boolean;

  @IsBoolean()
  @IsOptional()
  darkMode?: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  timezone?: string;
}
