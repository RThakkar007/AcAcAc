import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'arctic-ac-web',
    timestamp: new Date().toISOString(),
  });
}
