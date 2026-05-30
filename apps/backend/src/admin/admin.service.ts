import { Injectable } from '@nestjs/common';
import { VerificationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  dashboard() {
    return this.prisma.$transaction([
      this.prisma.user.count(),
      this.prisma.carerProfile.count({ where: { verificationStatus: VerificationStatus.PENDING } }),
      this.prisma.providerProfile.count({
        where: { verificationStatus: VerificationStatus.PENDING },
      }),
      this.prisma.shift.count(),
      this.prisma.complianceDocument.count({
        where: { status: 'PENDING' },
      }),
    ]).then(([users, pendingCarers, pendingProviders, shifts, pendingDocs]) => ({
      users,
      pendingCarers,
      pendingProviders,
      shifts,
      pendingComplianceDocs: pendingDocs,
    }));
  }

  listPendingCarers() {
    return this.prisma.carerProfile.findMany({
      where: { verificationStatus: VerificationStatus.PENDING },
      include: { user: { select: { email: true } }, complianceDocuments: true },
    });
  }

  listPendingProviders() {
    return this.prisma.providerProfile.findMany({
      where: { verificationStatus: VerificationStatus.PENDING },
      include: { user: { select: { email: true } } },
    });
  }

  verifyCarer(id: string, status: VerificationStatus) {
    return this.prisma.carerProfile.update({
      where: { id },
      data: { verificationStatus: status },
    });
  }

  verifyProvider(id: string, status: VerificationStatus) {
    return this.prisma.providerProfile.update({
      where: { id },
      data: { verificationStatus: status },
    });
  }

  listShifts() {
    return this.prisma.shift.findMany({
      include: { provider: true, _count: { select: { applications: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }
}
