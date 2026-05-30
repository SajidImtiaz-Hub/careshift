import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { UserRole, VerificationStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { AdminService } from './admin.service';

class VerifyDto {
  @IsEnum(VerificationStatus)
  status!: VerificationStatus;
}

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('dashboard')
  dashboard() {
    return this.adminService.dashboard();
  }

  @Get('carers/pending')
  pendingCarers() {
    return this.adminService.listPendingCarers();
  }

  @Get('providers/pending')
  pendingProviders() {
    return this.adminService.listPendingProviders();
  }

  @Patch('carers/:id/verification')
  verifyCarer(@Param('id') id: string, @Body() dto: VerifyDto) {
    return this.adminService.verifyCarer(id, dto.status);
  }

  @Patch('providers/:id/verification')
  verifyProvider(@Param('id') id: string, @Body() dto: VerifyDto) {
    return this.adminService.verifyProvider(id, dto.status);
  }

  @Get('shifts')
  shifts() {
    return this.adminService.listShifts();
  }
}
