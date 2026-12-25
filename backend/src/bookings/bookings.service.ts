import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async listBookings() {
    return this.prisma.booking.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createBooking(data: {
    customerId: string;
    serviceId: string;
    subServiceId?: string;
    addressId?: string;
    scheduledAt: Date;
    price: number;
    notes?: string;
  }) {
    return this.prisma.booking.create({ data });
  }
}
