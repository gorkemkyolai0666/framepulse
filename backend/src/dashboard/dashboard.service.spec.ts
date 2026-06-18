import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../prisma/prisma.service';

describe('DashboardService', () => {
  let service: DashboardService;

  const mockPrisma = {
    firm: { findUnique: jest.fn() },
    framingOrder: { count: jest.fn(), groupBy: jest.fn() },
    artworkPiece: { count: jest.fn(), aggregate: jest.fn() },
    installationJob: {
      count: jest.fn(),
      findMany: jest.fn().mockResolvedValue([]),
    },
    frameAssembly: { count: jest.fn() },
    mouldingProfile: { count: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    jest.clearAllMocks();
  });

  it('should return dashboard stats', async () => {
    mockPrisma.firm.findUnique.mockResolvedValue({ totalWorkbenches: 3 });
    mockPrisma.framingOrder.count.mockResolvedValue(10);
    mockPrisma.artworkPiece.count.mockResolvedValue(24);
    mockPrisma.installationJob.count.mockResolvedValue(5);
    mockPrisma.artworkPiece.aggregate.mockResolvedValue({ _sum: { linearMeter: 48.5 } });
    mockPrisma.installationJob.findMany.mockResolvedValue([]);
    mockPrisma.frameAssembly.count.mockResolvedValue(2);
    mockPrisma.mouldingProfile.count.mockResolvedValue(1);
    mockPrisma.framingOrder.groupBy.mockResolvedValue([
      { workbenchName: 'Soğuk-Oda-A', _count: { id: 5 } },
    ]);

    const stats = await service.getStats('firm-1');

    expect(stats).toHaveProperty('orderFulfillmentRate');
    expect(stats).toHaveProperty('totalLinearMeters', 48.5);
    expect(stats).toHaveProperty('workbenches');
    expect(stats).toHaveProperty('pendingInstallations');
    expect(stats).toHaveProperty('upcomingAssemblies');
    expect(stats).toHaveProperty('seasonalMouldings');
  });
});
