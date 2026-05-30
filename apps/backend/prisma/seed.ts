import { PrismaClient, UserRole, VerificationStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@caremarketplace.local' },
    update: {},
    create: {
      email: 'admin@caremarketplace.local',
      passwordHash,
      role: UserRole.ADMIN,
    },
  });

  const providerUser = await prisma.user.upsert({
    where: { email: 'provider@caremarketplace.local' },
    update: {},
    create: {
      email: 'provider@caremarketplace.local',
      passwordHash,
      role: UserRole.PROVIDER,
      providerProfile: {
        create: {
          organizationName: 'Sunrise Care Home',
          contactName: 'Jane Provider',
          city: 'Manchester',
          postcode: 'M1 1AA',
          verificationStatus: VerificationStatus.VERIFIED,
          profileComplete: true,
        },
      },
    },
    include: { providerProfile: true },
  });

  const carerUser = await prisma.user.upsert({
    where: { email: 'carer@caremarketplace.local' },
    update: {},
    create: {
      email: 'carer@caremarketplace.local',
      passwordHash,
      role: UserRole.CARER,
      carerProfile: {
        create: {
          firstName: 'Alex',
          lastName: 'Carer',
          city: 'Manchester',
          postcode: 'M2 2BB',
          skills: ['Personal Care', 'Medication Support'],
          verificationStatus: VerificationStatus.VERIFIED,
          profileComplete: true,
        },
      },
    },
    include: { carerProfile: true },
  });

  const provider = providerUser.providerProfile;
  if (provider) {
    await prisma.shift.upsert({
      where: { id: 'seed-shift-1' },
      update: {},
      create: {
        id: 'seed-shift-1',
        providerId: provider.id,
        title: 'Night Care Assistant',
        careType: 'Care Assistant',
        shiftDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        startTime: '20:00',
        endTime: '08:00',
        hourlyRate: 14,
        hoursEstimated: 12,
        location: 'Sunrise Care Home, Manchester',
        urgency: 'PLANNED',
        notes: 'Experience with dementia care preferred.',
        status: 'OPEN',
      },
    });
  }

  console.log('Seed complete:', {
    admin: admin.email,
    provider: providerUser.email,
    carer: carerUser.email,
    password: 'Password123!',
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
