import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ComplianceDocType, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { UpdateCarerProfileDto } from './dto/update-carer-profile.dto';
import { UpdateProviderProfileDto } from './dto/update-provider-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async getCarerProfile(user: JwtPayload) {
    const profile = await this.prisma.carerProfile.findUnique({
      where: { userId: user.sub },
      include: { complianceDocuments: true },
    });
    if (!profile) throw new NotFoundException('Carer profile not found');
    return profile;
  }

  async updateCarerProfile(user: JwtPayload, dto: UpdateCarerProfileDto) {
    this.assertRole(user, UserRole.CARER);
    const profileComplete = Boolean(
      dto.firstName && dto.lastName && dto.city && dto.postcode && dto.skills?.length,
    );
    return this.prisma.carerProfile.update({
      where: { userId: user.sub },
      data: { ...dto, profileComplete },
    });
  }

  async getProviderProfile(user: JwtPayload) {
    const profile = await this.prisma.providerProfile.findUnique({
      where: { userId: user.sub },
    });
    if (!profile) throw new NotFoundException('Provider profile not found');
    return profile;
  }

  async updateProviderProfile(user: JwtPayload, dto: UpdateProviderProfileDto) {
    this.assertRole(user, UserRole.PROVIDER);
    const profileComplete = Boolean(
      dto.organizationName && dto.contactName && dto.city && dto.postcode,
    );
    return this.prisma.providerProfile.update({
      where: { userId: user.sub },
      data: { ...dto, profileComplete },
    });
  }

  async listCompliancePlaceholders(user: JwtPayload) {
    this.assertRole(user, UserRole.CARER);
    const profile = await this.prisma.carerProfile.findUnique({
      where: { userId: user.sub },
    });
    if (!profile) throw new NotFoundException('Carer profile not found');

    const existing = await this.prisma.complianceDocument.findMany({
      where: { carerId: profile.id },
    });
    const types = Object.values(ComplianceDocType);
    const missing = types.filter((t) => !existing.some((d) => d.type === t));

    if (missing.length) {
      await this.prisma.complianceDocument.createMany({
        data: missing.map((type) => ({ carerId: profile.id, type })),
        skipDuplicates: true,
      });
    }

    return this.prisma.complianceDocument.findMany({
      where: { carerId: profile.id },
      orderBy: { type: 'asc' },
    });
  }

  private assertRole(user: JwtPayload, role: UserRole) {
    if (user.role !== role) throw new ForbiddenException('Insufficient permissions');
  }
}
