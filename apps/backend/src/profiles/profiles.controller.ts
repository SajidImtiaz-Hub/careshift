import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { UpdateCarerProfileDto } from './dto/update-carer-profile.dto';
import { UpdateProviderProfileDto } from './dto/update-provider-profile.dto';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
@UseGuards(JwtAuthGuard)
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @Get('carer/me')
  getCarer(@CurrentUser() user: JwtPayload) {
    return this.profilesService.getCarerProfile(user);
  }

  @Patch('carer/me')
  updateCarer(@CurrentUser() user: JwtPayload, @Body() dto: UpdateCarerProfileDto) {
    return this.profilesService.updateCarerProfile(user, dto);
  }

  @Get('carer/compliance')
  compliance(@CurrentUser() user: JwtPayload) {
    return this.profilesService.listCompliancePlaceholders(user);
  }

  @Get('provider/me')
  getProvider(@CurrentUser() user: JwtPayload) {
    return this.profilesService.getProviderProfile(user);
  }

  @Patch('provider/me')
  updateProvider(@CurrentUser() user: JwtPayload, @Body() dto: UpdateProviderProfileDto) {
    return this.profilesService.updateProviderProfile(user, dto);
  }
}
