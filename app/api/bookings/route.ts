import { NextRequest, NextResponse } from 'next/server';

interface BookingRecord {
  id: string;
  customerId: string;
  serviceId: string;
  scheduledAt: string;
  price: number;
  status: string;
  notes?: string;
  createdAt: string;
}

const bookings: BookingRecord[] = [
  {
    id: 'booking-1',
    customerId: '22222222-2222-2222-2222-222222222222',
    serviceId: '33333333-3333-3333-3333-333333333333',
    scheduledAt: new Date().toISOString(),
    price: 599,
    status: 'assigned',
    notes: 'Split AC Service • Today • Premium slot',
    createdAt: new Date().toISOString(),
  },
];

export function GET() {
  return NextResponse.json(bookings);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<BookingRecord>;
    if (!body.serviceId || typeof body.price !== 'number') {
      return NextResponse.json(
        { error: 'serviceId and numeric price are required' },
        { status: 400 },
      );
    }

    const record: BookingRecord = {
      id: crypto.randomUUID(),
      customerId: typeof body.customerId === 'string' && body.customerId ? body.customerId : 'guest',
      serviceId: body.serviceId,
      scheduledAt: typeof body.scheduledAt === 'string' ? body.scheduledAt : new Date().toISOString(),
      price: body.price,
      status: 'pending',
      notes: typeof body.notes === 'string' ? body.notes : undefined,
      createdAt: new Date().toISOString(),
    };

    bookings.unshift(record);
    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
}
