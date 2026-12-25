import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  async listServices() {
    return this.prisma.service.findMany({
      where: { isDeleted: false, isActive: true },
      include: { subServices: true },
    });
  }

  async getService(id: string) {
    return this.prisma.service.findUnique({ where: { id }, include: { subServices: true } });
  }
}
