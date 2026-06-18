import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArtworkDto, UpdateArtworkDto } from './dto/artwork.dto';

@Injectable()
export class ArtworksService {
  constructor(private prisma: PrismaService) {}

  async list(firmId: string, params: { page?: number; condition?: string }) {
    const page = params.page || 1;
    const limit = 20;
    const where: Record<string, unknown> = { firmId };
    if (params.condition) where.condition = params.condition;

    const [data, total] = await Promise.all([
      this.prisma.artworkPiece.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: { order: { select: { orderNumber: true, clientName: true } } },
      }),
      this.prisma.artworkPiece.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async get(firmId: string, id: string) {
    const item = await this.prisma.artworkPiece.findFirst({
      where: { id, firmId },
      include: { order: true },
    });
    if (!item) throw new NotFoundException('Stem lot not found');
    return item;
  }

  async create(firmId: string, dto: CreateArtworkDto) {
    return this.prisma.artworkPiece.create({ data: { ...dto, firmId } });
  }

  async update(firmId: string, id: string, dto: UpdateArtworkDto) {
    await this.get(firmId, id);
    return this.prisma.artworkPiece.update({ where: { id }, data: dto });
  }

  async remove(firmId: string, id: string) {
    await this.get(firmId, id);
    return this.prisma.artworkPiece.delete({ where: { id } });
  }
}
