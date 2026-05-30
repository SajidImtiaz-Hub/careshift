import { ShiftUrgency } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateShiftDto {
  @IsString() title!: string;
  @IsString() careType!: string;
  @IsDateString() shiftDate!: string;
  @IsString() startTime!: string;
  @IsString() endTime!: string;
  @IsNumber() @Min(0) hourlyRate!: number;
  @IsString() location!: string;
  @IsOptional() @IsEnum(ShiftUrgency) urgency?: ShiftUrgency;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() requirements?: string;
  @IsOptional() @IsNumber() @Min(0) hoursEstimated?: number;
  @IsOptional() publish?: boolean;
}
