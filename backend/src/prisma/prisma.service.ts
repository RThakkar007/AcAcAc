import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

function createMockDelegate() {
  return {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (args?: { data?: Record<string, unknown> }) => args?.data ?? {},
    update: async (args?: { data?: Record<string, unknown> }) => args?.data ?? {},
    delete: async () => ({}),
  };
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private useMock = false;

  constructor() {
    super();
    if (!process.env.DATABASE_URL) {
      this.useMock = true;
      console.warn('[AI Studio] DATABASE_URL not configured — using in-memory Prisma mock');
      const noOp = createMockDelegate();
      return new Proxy(this, {
        get(target, prop, receiver) {
          if (prop === 'onModuleInit' || prop === '$connect' || prop === '$disconnect') {
            return async () => undefined;
          }
          if (prop in target) {
            return Reflect.get(target, prop, receiver);
          }
          return noOp;
        },
      });
    }
  }

  async onModuleInit() {
    if (this.useMock) return;
    try {
      await this.$connect();
    } catch {
      this.useMock = true;
      console.warn('[AI Studio] Database not connected — some features may not work');
    }
  }
}
