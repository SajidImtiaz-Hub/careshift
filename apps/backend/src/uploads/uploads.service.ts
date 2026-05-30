import { Injectable } from '@nestjs/common';
import { ComplianceDocType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UploadsService {
  constructor(private prisma: PrismaService) {}

  async saveComplianceDoc(
    carerId: string,
    type: ComplianceDocType,
    fileName: string,
    filePath: string,
  ) {
    const existing = await this.prisma.complianceDocument.findFirst({
      where: { carerId, type },
    });

    if (existing) {
      return this.prisma.complianceDocument.update({
        where: { id: existing.id },
        data: { fileName, filePath, status: 'PENDING' },
      });
    }

    return this.prisma.complianceDocument.create({
      data: { carerId, type, fileName, filePath },
    });
  }
}
