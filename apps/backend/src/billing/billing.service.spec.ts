import { ConfigService } from '@nestjs/config';
import { BillingService } from './billing.service';

describe('BillingService', () => {
  const config = { get: () => '5' } as unknown as ConfigService;
  const prisma = {} as never;
  const service = new BillingService(prisma, config);

  it('calculates 5% platform fee on shift total', () => {
    const result = service.calculateBreakdown(14, 12);
    expect(result.shiftTotal).toBe(168);
    expect(result.platformFeeAmount).toBe(8.4);
    expect(result.providerPayable).toBe(176.4);
  });
});
