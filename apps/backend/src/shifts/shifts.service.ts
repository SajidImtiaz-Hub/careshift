import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ShiftStatus, UserRole } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { PrismaService } from '../prisma/prisma.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';

@Injectable()
export class ShiftsService {
  constructor(private prisma: PrismaService) {}

  async create(user: JwtPayload, dto: CreateShiftDto) {
    const provider = await this.requireProvider(user);
    const status = dto.publish ? ShiftStatus.OPEN : ShiftStatus.DRAFT;

    return this.prisma.shift.create({
      data: {
        providerId: provider.id,
        title: dto.title,
        careType: dto.careType,
        shiftDate: new Date(dto.shiftDate),
        startTime: dto.startTime,
        endTime: dto.endTime,
        hourlyRate: new Prisma.Decimal(dto.hourlyRate),
        location: dto.location,
        urgency: dto.urgency,
        notes: dto.notes,
        requirements: dto.requirements,
        hoursEstimated: dto.hoursEstimated
          ? new Prisma.Decimal(dto.hoursEstimated)
          : undefined,
        status,
      },
    });
  }

  findOpenShifts() {
    return this.prisma.shift.findMany({
      where: { status: ShiftStatus.OPEN },
      include: {
        provider: { select: { organizationName: true, city: true, careSettingType: true } },
        _count: { select: { applications: true } },
      },
      orderBy: [{ urgency: 'desc' }, { shiftDate: 'asc' }],
    });
  }

  async findOne(id: string, user?: JwtPayload) {
    const shift = await this.prisma.shift.findUnique({
      where: { id },
      include: {
        provider: true,
        applications: {
          include: {
            carer: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                skills: true,
                verificationStatus: true,
              },
            },
          },
        },
        booking: { include: { carer: true } },
        payment: true,
      },
    });
    if (!shift) throw new NotFoundException('Shift not found');

    if (user?.role === UserRole.PROVIDER) {
      const provider = await this.prisma.providerProfile.findUnique({
        where: { userId: user.sub },
      });
      if (provider?.id !== shift.providerId) {
        throw new ForbiddenException('Not your shift');
      }
    }

    return shift;
  }

  async listProviderShifts(user: JwtPayload) {
    const provider = await this.requireProvider(user);
    return this.prisma.shift.findMany({
      where: { providerId: provider.id },
      include: {
        _count: { select: { applications: true } },
        booking: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(user: JwtPayload, id: string, dto: UpdateShiftDto) {
    const shift = await this.findOwnedShift(user, id);
    return this.prisma.shift.update({
      where: { id: shift.id },
      data: {
        ...dto,
        shiftDate: dto.shiftDate ? new Date(dto.shiftDate) : undefined,
        hourlyRate: dto.hourlyRate !== undefined ? new Prisma.Decimal(dto.hourlyRate) : undefined,
        hoursEstimated:
          dto.hoursEstimated !== undefined
            ? new Prisma.Decimal(dto.hoursEstimated)
            : undefined,
      },
    });
  }

  async publish(user: JwtPayload, id: string) {
    const shift = await this.findOwnedShift(user, id);
    return this.prisma.shift.update({
      where: { id: shift.id },
      data: { status: ShiftStatus.OPEN },
    });
  }

  private async requireProvider(user: JwtPayload) {
    if (user.role !== UserRole.PROVIDER) {
      throw new ForbiddenException('Providers only');
    }
    const provider = await this.prisma.providerProfile.findUnique({
      where: { userId: user.sub },
    });
    if (!provider) throw new NotFoundException('Provider profile not found');
    return provider;
  }

  private async findOwnedShift(user: JwtPayload, shiftId: string) {
    const provider = await this.requireProvider(user);
    const shift = await this.prisma.shift.findFirst({
      where: { id: shiftId, providerId: provider.id },
    });
    if (!shift) throw new NotFoundException('Shift not found');
    return shift;
  }
}
