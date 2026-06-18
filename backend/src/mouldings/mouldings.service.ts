import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMouldingDto, UpdateMouldingDto } from './dto/moulding.dto';

@Injectable()
export class MouldingsService {
  constructor(private prisma: PrismaService) {}

  async list(firmId: string, params: { page?: number; status?: string }) {
    const page = params.page || 1;
    const limit = 20;
    const where: Record<string, unknown> = { firmId };
    if (params.status) where.status = params.status;

    const [data, total] = await Promise.all([
      this.prisma.mouldingProfile.findMany({
        where,
        orderBy: { title: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.mouldingProfile.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async get(firmId: string, id: string) {
    const glaze = await this.prisma.mouldingProfile.findFirst({
      where: { id, firmId },
    });
    if (!glaze) throw new NotFoundException('Flower variety not found');
    return glaze;
  }

  async create(firmId: string, dto: CreateMouldingDto) {
    return this.prisma.mouldingProfile.create({ data: { ...dto, firmId } });
  }

  async update(firmId: string, id: string, dto: UpdateMouldingDto) {
    await this.get(firmId, id);
    return this.prisma.mouldingProfile.update({ where: { id }, data: dto });
  }

  async remove(firmId: string, id: string) {
    await this.get(firmId, id);
    return this.prisma.mouldingProfile.delete({ where: { id } });
  }
}
