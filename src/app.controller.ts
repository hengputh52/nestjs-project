import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getHello() {
    try {
      const users = await this.prisma.user.findMany();
      return { status: 'Connected', users };
    } catch (error) {
      return { status: 'Error', error };
    }
  }

  @Get('health')
  async health() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { database: 'Connected' };
    } catch (error) {
      return {
        database: 'Disconnected',
        error: error.message,
        code: error.code,
      };
    }
  }
}
