import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // create(data: { email: string; name?: string }) {
  //   return this.prisma.user.create({ data });
  // }

  async findAll() {
    return this.prisma.user.findMany({
      include: { profile: true, posts: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findUserEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async update(id: number, data: { email?: string; name?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // async remove(id: number) {
  //   return this.prisma.user.delete({
  //     where: { id },
  //   });
  // }
}
