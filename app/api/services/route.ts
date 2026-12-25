import { NextResponse } from 'next/server';

const seededServices = [
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'AC Repair',
    slug: 'ac-repair',
    description: 'Fast AC repair and diagnosis',
    basePrice: 499,
    subServices: [
      { id: '77777777-7777-7777-7777-777777777777', name: 'Split AC Service', price: 599, durationMin: 60 },
      { id: '88888888-8888-8888-8888-888888888888', name: 'Window AC Service', price: 499, durationMin: 45 },
    ],
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: 'AC Installation',
    slug: 'ac-installation',
    description: 'Premium split and window AC installation',
    basePrice: 1499,
    subServices: [
      { id: '99999999-9999-9999-9999-999999999999', name: 'Premium Installation', price: 1999, durationMin: 90 },
    ],
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    name: 'Gas Refill',
    slug: 'gas-refill',
    description: 'Safe refrigerant refill with leak check',
    basePrice: 2499,
    subServices: [],
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    name: 'AMC',
    slug: 'amc',
    description: 'Annual maintenance plan',
    basePrice: 799,
    subServices: [],
  },
];

export function GET() {
  return NextResponse.json(seededServices);
}
