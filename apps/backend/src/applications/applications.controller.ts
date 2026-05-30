import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { ApplicationsService } from './applications.service';

@Controller('applications')
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
  constructor(private applicationsService: ApplicationsService) {}

  @Get('mine')
  @Roles(UserRole.CARER)
  @UseGuards(RolesGuard)
  mine(@CurrentUser() user: JwtPayload) {
    return this.applicationsService.listMine(user);
  }

  @Post('shifts/:shiftId')
  @Roles(UserRole.CARER)
  @UseGuards(RolesGuard)
  apply(
    @CurrentUser() user: JwtPayload,
    @Param('shiftId') shiftId: string,
    @Body() dto: CreateApplicationDto,
  ) {
    return this.applicationsService.apply(user, shiftId, dto);
  }

  @Get('shifts/:shiftId')
  @Roles(UserRole.PROVIDER)
  @UseGuards(RolesGuard)
  forShift(@CurrentUser() user: JwtPayload, @Param('shiftId') shiftId: string) {
    return this.applicationsService.listForShift(user, shiftId);
  }

  @Patch(':id/status')
  @Roles(UserRole.PROVIDER)
  @UseGuards(RolesGuard)
  updateStatus(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateStatus(user, id, dto);
  }

  @Post('shifts/:shiftId/confirm/:carerId')
  @Roles(UserRole.PROVIDER)
  @UseGuards(RolesGuard)
  confirm(
    @CurrentUser() user: JwtPayload,
    @Param('shiftId') shiftId: string,
    @Param('carerId') carerId: string,
  ) {
    return this.applicationsService.confirmBooking(user, shiftId, carerId);
  }

  @Post('shifts/:shiftId/complete')
  @Roles(UserRole.PROVIDER)
  @UseGuards(RolesGuard)
  complete(@CurrentUser() user: JwtPayload, @Param('shiftId') shiftId: string) {
    return this.applicationsService.completeShift(user, shiftId);
  }
}
