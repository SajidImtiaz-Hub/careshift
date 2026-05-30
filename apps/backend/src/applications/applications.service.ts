import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  ApplicationStatus,
  NotificationType,
  ShiftStatus,
  UserRole,
} from '@prisma/client';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { BillingService } from '../billing/billing.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
    private billing: BillingService,
  ) {}

  async apply(user: JwtPayload, shiftId: string, dto: CreateApplicationDto) {
    if (user.role !== UserRole.CARER) throw new ForbiddenException('Carers only');

    const carer = await this.prisma.carerProfile.findUnique({ where: { userId: user.sub } });
    if (!carer) throw new NotFoundException('Carer profile not found');

    const shift = await this.prisma.shift.findUnique({
      where: { id: shiftId },
      include: { provider: { include: { user: true } } },
    });
    if (!shift || shift.status !== ShiftStatus.OPEN) {
      throw new BadRequestException('Shift is not open for applications');
    }

    const application = await this.prisma.shiftApplication.create({
      data: { shiftId, carerId: carer.id, message: dto.message },
    });

    await this.notifications.create(shift.provider.userId, {
      type: NotificationType.SHIFT_APPLICATION,
      title: 'New shift application',
      body: `A carer applied to "${shift.title}"`,
      metadata: { shiftId, applicationId: application.id },
    });

    return application;
  }

  async listMine(user: JwtPayload) {
    if (user.role !== UserRole.CARER) throw new ForbiddenException('Carers only');
    const carer = await this.prisma.carerProfile.findUnique({ where: { userId: user.sub } });
    if (!carer) throw new NotFoundException('Carer profile not found');

    return this.prisma.shiftApplication.findMany({
      where: { carerId: carer.id },
      include: { shift: { include: { provider: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async listForShift(user: JwtPayload, shiftId: string) {
    await this.assertShiftOwner(user, shiftId);
    return this.prisma.shiftApplication.findMany({
      where: { shiftId },
      include: { carer: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(
    user: JwtPayload,
    applicationId: string,
    dto: UpdateApplicationStatusDto,
  ) {
    const application = await this.prisma.shiftApplication.findUnique({
      where: { id: applicationId },
      include: {
        shift: { include: { provider: { include: { user: true } } } },
        carer: { include: { user: true } },
      },
    });
    if (!application) throw new NotFoundException('Application not found');
    await this.assertShiftOwner(user, application.shiftId);

    const updated = await this.prisma.shiftApplication.update({
      where: { id: applicationId },
      data: { status: dto.status },
    });

    await this.notifications.create(application.carer.userId, {
      type: NotificationType.APPLICATION_STATUS,
      title: 'Application update',
      body: `Your application status is now ${dto.status}`,
      metadata: { shiftId: application.shiftId, applicationId },
    });

    if (dto.status === ApplicationStatus.ACCEPTED) {
      await this.confirmBooking(user, application.shiftId, application.carerId, applicationId);
    }

    return updated;
  }

  async confirmBooking(
    user: JwtPayload,
    shiftId: string,
    carerId: string,
    applicationId?: string,
  ) {
    await this.assertShiftOwner(user, shiftId);

    const shift = await this.prisma.shift.findUnique({
      where: { id: shiftId },
      include: { provider: { include: { user: true } }, booking: true },
    });
    if (!shift) throw new NotFoundException('Shift not found');
    if (shift.booking) throw new BadRequestException('Shift already booked');

    const [booking] = await this.prisma.$transaction([
      this.prisma.booking.create({
        data: { shiftId, carerId, applicationId },
      }),
      this.prisma.shift.update({
        where: { id: shiftId },
        data: { status: ShiftStatus.CONFIRMED },
      }),
      this.prisma.shiftApplication.updateMany({
        where: { shiftId, carerId: { not: carerId }, status: { not: ApplicationStatus.WITHDRAWN } },
        data: { status: ApplicationStatus.REJECTED },
      }),
      this.prisma.shiftApplication.updateMany({
        where: { shiftId, carerId },
        data: { status: ApplicationStatus.ACCEPTED },
      }),
    ]);

    const payment = await this.billing.createPaymentRecordForShift(shiftId);

    const carer = await this.prisma.carerProfile.findUnique({
      where: { id: carerId },
      include: { user: true },
    });
    if (carer) {
      await this.notifications.create(carer.userId, {
        type: NotificationType.BOOKING_CONFIRMED,
        title: 'Booking confirmed',
        body: `You are confirmed for "${shift.title}"`,
        metadata: { shiftId, bookingId: booking.id },
      });
    }

    return { booking, payment };
  }

  async completeShift(user: JwtPayload, shiftId: string) {
    await this.assertShiftOwner(user, shiftId);
    const shift = await this.prisma.shift.update({
      where: { id: shiftId },
      data: { status: ShiftStatus.COMPLETED },
      include: { booking: true },
    });
    if (shift.booking) {
      await this.prisma.booking.update({
        where: { id: shift.booking.id },
        data: { completedAt: new Date() },
      });
      await this.billing.markPaymentReady(shiftId);
    }
    return shift;
  }

  private async assertShiftOwner(user: JwtPayload, shiftId: string) {
    if (user.role !== UserRole.PROVIDER) throw new ForbiddenException('Providers only');
    const provider = await this.prisma.providerProfile.findUnique({
      where: { userId: user.sub },
    });
    const shift = await this.prisma.shift.findFirst({
      where: { id: shiftId, providerId: provider?.id },
    });
    if (!shift) throw new ForbiddenException('Not your shift');
  }
}
