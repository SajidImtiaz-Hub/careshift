import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { BillingService } from './billing.service';

@Controller('billing')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BillingController {
  constructor(private billingService: BillingService) {}

  @Get('shifts/:shiftId/preview')
  @Roles(UserRole.PROVIDER, UserRole.ADMIN)
  preview(@Param('shiftId') shiftId: string) {
    return this.billingService.preview(shiftId);
  }
}
