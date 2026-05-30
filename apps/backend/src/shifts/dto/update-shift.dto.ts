import { ShiftStatus, ShiftUrgency } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateShiftDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() careType?: string;
  @IsOptional() @IsDateString() shiftDate?: string;
  @IsOptional() @IsString() startTime?: string;
  @IsOptional() @IsString() endTime?: string;
  @IsOptional() @IsNumber() @Min(0) hourlyRate?: number;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsEnum(ShiftUrgency) urgency?: ShiftUrgency;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() requirements?: string;
  @IsOptional() @IsNumber() @Min(0) hoursEstimated?: number;
  @IsOptional() @IsEnum(ShiftStatus) status?: ShiftStatus;
}
