import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Admin Arctic',
        email: 'admin@arcticac.com',
        phone: '+919999999999',
        passwordHash: '$2a$10$X8L8K5y5fMSfRpvQ3kQYyO2fJw4Y9AJz0aV6hWj2Hq1y2d0f2t0eK',
        role: 'admin',
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: 'Customer One',
        email: 'customer@arcticac.com',
        phone: '+918888888888',
        passwordHash: '$2a$10$X8L8K5y5fMSfRpvQ3kQYyO2fJw4Y9AJz0aV6hWj2Hq1y2d0f2t0eK',
        role: 'customer',
      },
    ],
    skipDuplicates: true,
  });

  await prisma.service.createMany({
    data: [
      { id: '33333333-3333-3333-3333-333333333333', name: 'AC Repair', slug: 'ac-repair', description: 'Fast AC repair and diagnosis', basePrice: 499, icon: '❄️' },
      { id: '44444444-4444-4444-4444-444444444444', name: 'AC Installation', slug: 'ac-installation', description: 'Premium split and window AC installation', basePrice: 1499, icon: '🛠️' },
      { id: '55555555-5555-5555-5555-555555555555', name: 'Gas Refill', slug: 'gas-refill', description: 'Safe refrigerant refill with leak check', basePrice: 2499, icon: '💨' },
      { id: '66666666-6666-6666-6666-666666666666', name: 'AMC', slug: 'amc', description: 'Annual maintenance plan', basePrice: 799, icon: '🧾' },
    ],
    skipDuplicates: true,
  });

  await prisma.subService.createMany({
    data: [
      { id: '77777777-7777-7777-7777-777777777777', name: 'Split AC Service', serviceId: '33333333-3333-3333-3333-333333333333', price: 599, durationMin: 60 },
      { id: '88888888-8888-8888-8888-888888888888', name: 'Window AC Service', serviceId: '33333333-3333-3333-3333-333333333333', price: 499, durationMin: 45 },
      { id: '99999999-9999-9999-9999-999999999999', name: 'Premium Installation', serviceId: '44444444-4444-4444-4444-444444444444', price: 1999, durationMin: 90 },
    ],
    skipDuplicates: true,
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
