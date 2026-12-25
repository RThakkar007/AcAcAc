import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';

class CreateBookingDto {
  customerId: string;
  serviceId: string;
  subServiceId?: string;
  addressId?: string;
  scheduledAt: Date;
  price: number;
  notes?: string;
}

@ApiTags('bookings')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  @ApiOperation({ summary: 'List bookings' })
  async list() {
    return this.bookingsService.listBookings();
  }

  @Post()
  @ApiOperation({ summary: 'Create booking' })
  @ApiBody({ type: CreateBookingDto })
  async create(@Body() body: CreateBookingDto) {
    return this.bookingsService.createBooking(body);
  }
}
