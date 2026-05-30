import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PaymentStatus, Prisma } from '@prisma/client';
import { DEFAULT_PLATFORM_FEE_PERCENT } from '@care/shared';
import { PrismaService } from '../prisma/prisma.service';

export interface ShiftPaymentBreakdown {
  shiftTotal: number;
  platformFeePercent: number;
  platformFeeAmount: number;
  providerPayable: number;
}

@Injectable()
export class BillingService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  calculateBreakdown(hourlyRate: number, hours: number): ShiftPaymentBreakdown {
    const platformFeePercent = Number(
      this.config.get('PLATFORM_FEE_PERCENT', DEFAULT_PLATFORM_FEE_PERCENT),
    );
    const shiftTotal = this.round(hourlyRate * hours);
    const platformFeeAmount = this.round(shiftTotal * (platformFeePercent / 100));
    const providerPayable = this.round(shiftTotal + platformFeeAmount);

    return { shiftTotal, platformFeePercent, platformFeeAmount, providerPayable };
  }

  async createPaymentRecordForShift(shiftId: string) {
    const shift = await this.prisma.shift.findUnique({ where: { id: shiftId } });
    if (!shift) throw new NotFoundException('Shift not found');

    const hours = shift.hoursEstimated
      ? Number(shift.hoursEstimated)
      : this.estimateHours(shift.startTime, shift.endTime);

    const breakdown = this.calculateBreakdown(Number(shift.hourlyRate), hours);

    return this.prisma.paymentTransaction.upsert({
      where: { shiftId },
      create: {
        shiftId,
        shiftTotal: new Prisma.Decimal(breakdown.shiftTotal),
        platformFeePercent: new Prisma.Decimal(breakdown.platformFeePercent),
        platformFeeAmount: new Prisma.Decimal(breakdown.platformFeeAmount),
        providerPayable: new Prisma.Decimal(breakdown.providerPayable),
        status: PaymentStatus.PENDING,
      },
      update: {
        shiftTotal: new Prisma.Decimal(breakdown.shiftTotal),
        platformFeeAmount: new Prisma.Decimal(breakdown.platformFeeAmount),
        providerPayable: new Prisma.Decimal(breakdown.providerPayable),
      },
    });
  }

  async markPaymentReady(shiftId: string) {
    return this.prisma.paymentTransaction.update({
      where: { shiftId },
      data: { status: PaymentStatus.READY },
    });
  }

  preview(shiftId: string) {
    return this.createPaymentRecordForShift(shiftId);
  }

  private estimateHours(start: string, end: string): number {
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    const startMins = sh * 60 + (sm || 0);
    const endMins = eh * 60 + (em || 0);
    const diff = endMins >= startMins ? endMins - startMins : 24 * 60 - startMins + endMins;
    return Math.max(diff / 60, 1);
  }

  private round(value: number) {
    return Math.round(value * 100) / 100;
  }
}
