import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const FIRM_ID = '00000000-0000-0000-0000-000000000001';

async function main() {
  const passwordHash = await bcrypt.hash('demo123456', 12);

  await prisma.firm.upsert({
    where: { id: FIRM_ID },
    update: {},
    create: {
      id: FIRM_ID,
      name: 'İstanbul Çerçeve Atölyesi',
      phone: '+905551234567',
      address: 'Nişantaşı Teşvikiye Caddesi No: 18',
      city: 'İstanbul',
      state: 'Marmara',
      zipCode: '34365',
      totalWorkbenches: 3,
      timezone: 'Europe/Istanbul',
      users: {
        create: {
          email: 'demo@istanbulcerceveatolyesi.com',
          passwordHash,
          firstName: 'Selin',
          lastName: 'Arslan',
          role: 'owner',
        },
      },
    },
  });

  const orderData = [
    { id: '00000000-0000-0000-0000-000000000101', orderNumber: 'BL-2401', clientName: 'Ayşe & Mehmet Düğünü', orderType: 'wedding' as const, artworkCount: 480, status: 'arranging' as const, workbenchName: 'Soğuk-Oda-A' },
    { id: '00000000-0000-0000-0000-000000000102', orderNumber: 'BL-2402', clientName: 'Grand Hyatt Etkinlik', orderType: 'corporate' as const, artworkCount: 220, status: 'preparing' as const, workbenchName: 'Soğuk-Oda-B' },
    { id: '00000000-0000-0000-0000-000000000103', orderNumber: 'BL-2403', clientName: 'Cenaze Çelenk Paketi', orderType: 'funeral' as const, artworkCount: 60, status: 'ready' as const, workbenchName: 'Soğuk-Oda-A' },
    { id: '00000000-0000-0000-0000-000000000104', orderNumber: 'BL-2404', clientName: 'Mağaza Haftalık Abonelik', orderType: 'subscription' as const, artworkCount: 90, status: 'delivered' as const, workbenchName: 'Soğuk-Oda-C' },
    { id: '00000000-0000-0000-0000-000000000105', orderNumber: 'BL-2405', clientName: 'Bahar Koleksiyonu', orderType: 'seasonal' as const, artworkCount: 150, status: 'quoted' as const },
    { id: '00000000-0000-0000-0000-000000000106', orderNumber: 'BL-2406', clientName: 'Perakende Buket Siparişi', orderType: 'retail' as const, artworkCount: 24, status: 'sourcing' as const, workbenchName: 'Soğuk-Oda-B' },
  ];

  const orders = [];
  for (const o of orderData) {
    const order = await prisma.framingOrder.upsert({
      where: { id: o.id },
      update: {},
      create: { ...o, firmId: FIRM_ID, dueDate: new Date() },
    });
    orders.push(order);
  }

  const stemData = [
    { id: '00000000-0000-0000-0000-000000000201', pieceTitle: 'Beyaz Ortanca Demeti', mediumType: 'Ortanca', condition: 'arranged' as const, status: 'reserved' as const, linearMeter: 12, orderId: orders[0].id },
    { id: '00000000-0000-0000-0000-000000000202', pieceTitle: 'Kırmızı Gül Partisi', mediumType: 'Gül', condition: 'conditioning' as const, status: 'in_stock' as const, linearMeter: 48, orderId: orders[0].id },
    { id: '00000000-0000-0000-0000-000000000203', pieceTitle: 'Yeşil Eucalyptus', mediumType: 'Eucalyptus', condition: 'fresh' as const, status: 'in_stock' as const, linearMeter: 20, orderId: orders[1].id },
  ];

  for (const stem of stemData) {
    await prisma.artworkPiece.upsert({
      where: { id: stem.id },
      update: {},
      create: { ...stem, firmId: FIRM_ID },
    });
  }

  const scheduledAt = new Date();
  scheduledAt.setDate(scheduledAt.getDate() + 2);

  await prisma.installationJob.upsert({
    where: { id: '00000000-0000-0000-0000-000000000301' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000301',
      firmId: FIRM_ID,
      orderId: orders[0].id,
      installationName: 'Düğün Teslimat #12',
      installationType: 'wedding',
      workbenchName: 'Soğuk-Oda-A',
      siteDistanceKm: 18,
      crewLoad: 75,
      scheduledAt,
      status: 'scheduled',
      notes: 'Sabah 09:00 — soğuk zincir zorunlu',
    },
  });

  await prisma.installationJob.upsert({
    where: { id: '00000000-0000-0000-0000-000000000302' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000302',
      firmId: FIRM_ID,
      orderId: orders[1].id,
      installationName: 'Otel Etkinlik Teslimatı',
      installationType: 'event',
      workbenchName: 'Soğuk-Oda-B',
      siteDistanceKm: 9,
      crewLoad: 55,
      scheduledAt: new Date(),
      status: 'en_route',
      notes: 'Lobi dekorasyonu — 14:00',
    },
  });

  const workshopDate = new Date();
  workshopDate.setDate(workshopDate.getDate() + 7);

  await prisma.frameAssembly.upsert({
    where: { id: '00000000-0000-0000-0000-000000000401' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000401',
      firmId: FIRM_ID,
      title: 'Düğün Buketi Atölyesi',
      description: 'Mevsimsel çiçeklerle el buketi tasarımı',
      instructor: 'Selin Arslan',
      scheduledAt: workshopDate,
      maxStudents: 10,
      enrolled: 7,
      status: 'scheduled',
    },
  });

  const varietyData = [
    { id: '00000000-0000-0000-0000-000000000501', title: 'Premium Kırmızı Gül', mouldingCategory: 'rose' as const, status: 'active' as const, shelfLifeDays: 7, pricePerMeter: 185, leadDays: 1 },
    { id: '00000000-0000-0000-0000-000000000502', title: 'Beyaz Ortanca', mouldingCategory: 'seasonal' as const, status: 'seasonal' as const, shelfLifeDays: 5, pricePerMeter: 120, leadDays: 2 },
    { id: '00000000-0000-0000-0000-000000000503', title: 'Tropik Antoryum', mouldingCategory: 'tropical' as const, status: 'active' as const, shelfLifeDays: 10, pricePerMeter: 95, leadDays: 3 },
    { id: '00000000-0000-0000-0000-000000000504', title: 'Kurutulmuş Lavanta', mouldingCategory: 'dried' as const, status: 'active' as const, shelfLifeDays: 90, pricePerMeter: 45, leadDays: 1 },
  ];

  for (const variety of varietyData) {
    await prisma.mouldingProfile.upsert({
      where: { id: variety.id },
      update: {},
      create: { ...variety, firmId: FIRM_ID },
    });
  }

  console.log('FramePulse seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
